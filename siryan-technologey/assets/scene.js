import * as THREE from 'three';

const canvas = document.getElementById('bg-canvas');
if (canvas) {
  const isMobile  = innerWidth < 768;
  const lowCPU    = navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4;
  const reduced   = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lightMode = isMobile || lowCPU || reduced;

  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: !lightMode, alpha: true,
    powerPreference: lightMode ? 'low-power' : 'high-performance'
  });
  renderer.setPixelRatio(lightMode ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(innerWidth, innerHeight);
  renderer.setClearColor(0xffffff, 0);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 200);
  camera.position.set(0, 0, 15);

  scene.add(new THREE.AmbientLight(0xffffff, 1.4));
  const l1 = new THREE.DirectionalLight(0x38bdf8, 2);
  l1.position.set(5, 10, 7); scene.add(l1);
  const l2 = new THREE.DirectionalLight(0xbae6fd, 1.2);
  l2.position.set(-6, -4, 5); scene.add(l2);

  const COUNT = lightMode ? 120 : (innerWidth < 1024 ? 400 : 900);
  const pos = new Float32Array(COUNT * 3);
  const col = new Float32Array(COUNT * 3);
  const cA = new THREE.Color(0x38bdf8);
  const cB = new THREE.Color(0x7dd3fc);
  const cC = new THREE.Color(0x0284c7);
  for (let i = 0; i < COUNT; i++) {
    pos[i*3]   = (Math.random() - 0.5) * 60;
    pos[i*3+1] = (Math.random() - 0.5) * 60;
    pos[i*3+2] = (Math.random() - 0.5) * 40 - 10;
    const t = Math.random();
    const c = t < 0.5 ? cA.clone().lerp(cB, Math.random()) : cB.clone().lerp(cC, Math.random());
    col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const particles = new THREE.Points(pGeo, new THREE.PointsMaterial({
    size: 0.2, vertexColors: true, transparent: true,
    opacity: lightMode ? 0.4 : 0.6,
    depthWrite: false, sizeAttenuation: true
  }));
  scene.add(particles);

  const ico = new THREE.Mesh(
    new THREE.IcosahedronGeometry(4.5, lightMode ? 0 : 1),
    new THREE.MeshBasicMaterial({
      color: 0x38bdf8, wireframe: true,
      transparent: true, opacity: lightMode ? 0.07 : 0.1
    })
  );
  scene.add(ico);

  const spheres = [];
  const sphereColors = [0x38bdf8, 0x7dd3fc, 0xbae6fd, 0x0ea5e9];
  const sphereCount = lightMode ? 3 : (innerWidth < 1024 ? 7 : 12);
  for (let i = 0; i < sphereCount; i++) {
    const geo = new THREE.SphereGeometry(0.4 + Math.random() * 0.7, 16, 16);
    const mat = new THREE.MeshStandardMaterial({
      color: sphereColors[i % 4], roughness: 0.4, metalness: 0.05,
      transparent: true, opacity: 0.55
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(
      (Math.random() - 0.5) * 30,
      (Math.random() - 0.5) * 25,
      (Math.random() - 0.5) * 15 - 8
    );
    mesh.userData = {
      speed: 0.2 + Math.random() * 0.4,
      offset: Math.random() * Math.PI * 2,
      baseY: mesh.position.y,
      baseX: mesh.position.x
    };
    scene.add(mesh);
    spheres.push(mesh);
  }

  let mx = 0, my = 0, tx = 0, ty = 0, sy = 0;
  if (!lightMode){
    window.addEventListener('mousemove', e => {
      tx = (e.clientX / innerWidth) * 2 - 1;
      ty = -(e.clientY / innerHeight) * 2 + 1;
    });
  }
  window.addEventListener('scroll', () => { sy = window.scrollY; }, { passive: true });
  window.addEventListener('touchmove', e => {
    if (!lightMode && e.touches[0]) {
      tx = (e.touches[0].clientX / innerWidth) * 2 - 1;
      ty = -(e.touches[0].clientY / innerHeight) * 2 + 1;
    }
  }, { passive: true });

  const clock = new THREE.Clock();
  let lastFrame = 0;
  const frameInterval = lightMode ? 1000 / 30 : 0;

  function animate(now) {
    requestAnimationFrame(animate);
    if (frameInterval && now - lastFrame < frameInterval) return;
    lastFrame = now || 0;

    const t = clock.getElapsedTime();
    if (!lightMode){
      mx += (tx - mx) * 0.05;
      my += (ty - my) * 0.05;
      camera.position.x = mx * 2.5;
      camera.position.y = my * 1.8 + sy * 0.002;
    }
    camera.position.z = 15 - Math.min(sy * 0.002, 4);
    camera.lookAt(0, 0, 0);

    if (!lightMode){
      ico.rotation.y = t * 0.08 + sy * 0.0003;
      ico.rotation.x = t * 0.06 + my * 0.15;
      ico.rotation.z = mx * 0.1;
    } else {
      ico.rotation.y = t * 0.04;
    }

    particles.rotation.y = t * 0.012;
    if (!lightMode) particles.rotation.x = my * 0.05;

    for (let i = 0; i < spheres.length; i++){
      const s = spheres[i];
      s.position.y = s.userData.baseY + Math.sin(t * s.userData.speed + s.userData.offset) * 1.5;
      s.position.x = s.userData.baseX + Math.cos(t * s.userData.speed * 0.6 + s.userData.offset) * 1.2;
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);

  let rzT;
  window.addEventListener('resize', () => {
    clearTimeout(rzT);
    rzT = setTimeout(() => {
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(innerWidth, innerHeight);
    }, 150);
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) clock.stop(); else clock.start();
  });
}