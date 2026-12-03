// Siryan Technology — Product Data
const DEFAULT_PRODUCTS = [
  // ============ LAPTOPS ============
  {id:"L01",name:"MacBook Pro 16 M3 Max",brand:"Apple",category:"laptops",price:12999,condition:"new",date:"2025-01-10",icon:"💻",g1:"rgba(56,189,248,.35)",specs:"M3 Max · 36GB RAM · 1TB SSD",rating:5,discount:0,isNew:false,isFeatured:true,image:""},
  {id:"L02",name:"MacBook Air 13 M2",brand:"Apple",category:"laptops",price:4999,condition:"new",date:"2025-02-02",icon:"💻",g1:"rgba(56,189,248,.35)",specs:"M2 · 16GB RAM · 512GB SSD",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"L03",name:"Dell XPS 15",brand:"Dell",category:"laptops",price:7200,condition:"new",date:"2024-11-20",icon:"💻",g1:"rgba(125,211,252,.35)",specs:"i9 · RTX 4070 · 32GB RAM",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"L04",name:"HP Spectre x360",brand:"HP",category:"laptops",price:6500,condition:"used",date:"2024-08-15",icon:"💻",g1:"rgba(251,191,36,.35)",specs:"i7 · 16GB RAM · Touch 4K",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"L05",name:"Lenovo ThinkPad X1 Carbon",brand:"Lenovo",category:"laptops",price:5400,condition:"used",date:"2024-05-10",icon:"💻",g1:"rgba(251,191,36,.35)",specs:"i7 · 16GB · 1TB · 14\"",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"L06",name:"ASUS ROG Strix G16",brand:"ASUS",category:"laptops",price:8999,condition:"new",date:"2025-01-25",icon:"🎮",g1:"rgba(251,191,36,.4)",specs:"i9 · RTX 4080 · 32GB RAM",rating:5,discount:15,isNew:true,isFeatured:false,image:""},
  {id:"L07",name:"Acer Predator Helios 16",brand:"Acer",category:"laptops",price:6100,condition:"used",date:"2024-09-05",icon:"🎮",g1:"rgba(251,191,36,.35)",specs:"i7 · RTX 4060 · 16GB RAM",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"L08",name:"MSI Katana 15",brand:"MSI",category:"laptops",price:4800,condition:"new",date:"2024-12-12",icon:"💻",g1:"rgba(125,211,252,.35)",specs:"i7 · RTX 4060 · 16GB RAM",rating:4,discount:0,isNew:false,isFeatured:false,image:""},

  // ============ MOBILES ============
  {id:"M01",name:"iPhone 15 Pro Max",brand:"Apple",category:"mobiles",price:4999,condition:"new",date:"2025-02-05",icon:"📱",g1:"rgba(56,189,248,.35)",specs:"A17 Pro · 256GB · Titanium",rating:5,discount:0,isNew:true,isFeatured:true,image:""},
  {id:"M02",name:"iPhone 14",brand:"Apple",category:"mobiles",price:3200,condition:"used",date:"2024-06-20",icon:"📱",g1:"rgba(251,191,36,.35)",specs:"A15 · 128GB · حالة ممتازة",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"M03",name:"Samsung Galaxy S24 Ultra",brand:"Samsung",category:"mobiles",price:4599,condition:"new",date:"2025-01-30",icon:"📱",g1:"rgba(125,211,252,.35)",specs:"Snapdragon 8 Gen 3 · 512GB",rating:5,discount:0,isNew:false,isFeatured:true,image:""},
  {id:"M04",name:"Samsung Galaxy Z Flip 5",brand:"Samsung",category:"mobiles",price:3800,condition:"new",date:"2024-12-15",icon:"📱",g1:"rgba(125,211,252,.35)",specs:"قابل للطي · 256GB",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"M05",name:"Xiaomi 14 Pro",brand:"Xiaomi",category:"mobiles",price:2900,condition:"new",date:"2025-01-18",icon:"📱",g1:"rgba(56,189,248,.35)",specs:"Snapdragon 8 Gen 3 · 512GB",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"M06",name:"Google Pixel 8 Pro",brand:"Google",category:"mobiles",price:3300,condition:"new",date:"2024-11-10",icon:"📱",g1:"rgba(251,191,36,.35)",specs:"Tensor G3 · 128GB · كاميرا خرافية",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"M07",name:"OnePlus 12",brand:"OnePlus",category:"mobiles",price:2600,condition:"used",date:"2024-07-25",icon:"📱",g1:"rgba(251,191,36,.35)",specs:"Snapdragon 8 Gen 3 · 256GB",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"M08",name:"Huawei P60 Pro",brand:"Huawei",category:"mobiles",price:2400,condition:"used",date:"2024-04-15",icon:"📱",g1:"rgba(251,191,36,.35)",specs:"Snapdragon 8+ Gen 1 · 256GB",rating:4,discount:0,isNew:false,isFeatured:false,image:""},

  // ============ TABLETS ============
  {id:"T01",name:"iPad Pro 12.9 M2",brand:"Apple",category:"tablets",price:4200,condition:"new",date:"2025-01-12",icon:"📟",g1:"rgba(56,189,248,.35)",specs:"M2 · 256GB · Liquid Retina XDR",rating:5,discount:0,isNew:false,isFeatured:true,image:""},
  {id:"T02",name:"iPad Air 5",brand:"Apple",category:"tablets",price:2500,condition:"new",date:"2024-10-08",icon:"📟",g1:"rgba(56,189,248,.35)",specs:"M1 · 64GB · Wi-Fi",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"T03",name:"Samsung Galaxy Tab S9",brand:"Samsung",category:"tablets",price:3100,condition:"new",date:"2024-12-01",icon:"📟",g1:"rgba(125,211,252,.35)",specs:"Snapdragon 8 Gen 2 · 256GB · AMOLED",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"T04",name:"iPad 9th Gen",brand:"Apple",category:"tablets",price:1200,condition:"used",date:"2024-03-20",icon:"📟",g1:"rgba(251,191,36,.35)",specs:"A13 · 64GB · حالة جيدة",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"T05",name:"Xiaomi Pad 6",brand:"Xiaomi",category:"tablets",price:1500,condition:"new",date:"2024-11-22",icon:"📟",g1:"rgba(56,189,248,.35)",specs:"Snapdragon 870 · 128GB",rating:4,discount:0,isNew:false,isFeatured:false,image:""},

  // ============ ELECTRONICS ============
  {id:"E01",name:"Sony WH-1000XM5",brand:"Sony",category:"electronics",price:1200,condition:"new",date:"2025-01-05",icon:"🎧",g1:"rgba(56,189,248,.35)",specs:"سماعات لاسلكية · إلغاء ضوضاء",rating:5,discount:0,isNew:false,isFeatured:true,image:""},
  {id:"E02",name:"AirPods Pro 2",brand:"Apple",category:"electronics",price:900,condition:"new",date:"2024-12-25",icon:"🎧",g1:"rgba(56,189,248,.35)",specs:"ANC · USB-C · Spatial Audio",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E03",name:"Apple Watch Ultra 2",brand:"Apple",category:"electronics",price:2800,condition:"new",date:"2025-01-20",icon:"⌚",g1:"rgba(125,211,252,.35)",specs:"49mm · Titanium · Cellular",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E04",name:"Samsung Galaxy Watch 6",brand:"Samsung",category:"electronics",price:1000,condition:"used",date:"2024-08-30",icon:"⌚",g1:"rgba(251,191,36,.35)",specs:"44mm · Bluetooth · حالة ممتازة",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E05",name:"LG UltraFine 27 Monitor",brand:"LG",category:"electronics",price:2100,condition:"new",date:"2024-11-15",icon:"🖥️",g1:"rgba(56,189,248,.35)",specs:"27\" 4K · IPS · USB-C 90W",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E06",name:"Logitech MX Master 3S",brand:"Logitech",category:"electronics",price:350,condition:"new",date:"2025-02-01",icon:"🖱️",g1:"rgba(56,189,248,.35)",specs:"ماوس لاسلكي · 8K DPI",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E07",name:"PlayStation 5 Slim",brand:"Sony",category:"electronics",price:2500,condition:"new",date:"2025-01-15",icon:"🎮",g1:"rgba(125,211,252,.35)",specs:"1TB · DualSense · Digital",rating:5,discount:0,isNew:false,isFeatured:true,image:""},
  {id:"E08",name:"DJI Mini 4 Pro Drone",brand:"DJI",category:"electronics",price:3900,condition:"new",date:"2024-12-20",icon:"🚁",g1:"rgba(251,191,36,.35)",specs:"4K/60 · 34 دقيقة طيران",rating:5,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E09",name:"Canon EOS R50 Camera",brand:"Canon",category:"electronics",price:3200,condition:"new",date:"2024-10-10",icon:"📷",g1:"rgba(251,191,36,.35)",specs:"24.2MP · 4K · Mirrorless",rating:4,discount:0,isNew:false,isFeatured:false,image:""},
  {id:"E10",name:"Anker 737 Power Bank",brand:"Anker",category:"electronics",price:180,condition:"new",date:"2024-09-18",icon:"🔋",g1:"rgba(56,189,248,.35)",specs:"24,000mAh · 140W · PD 3.1",rating:5,discount:0,isNew:false,isFeatured:false,image:""}
];

// Load from localStorage if exists, otherwise defaults
function loadProducts() {
  try {
    const saved = localStorage.getItem('sy_products');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch(e) {}
  return JSON.parse(JSON.stringify(DEFAULT_PRODUCTS));
}

function saveProducts(list) {
  try {
    localStorage.setItem('sy_products', JSON.stringify(list));
    return true;
  } catch(e) { return false; }
}

function resetProducts() {
  localStorage.removeItem('sy_products');
}

let PRODUCTS = loadProducts();

// Helper: final price after discount
function getFinalPrice(p) {
  const price = Number(p.price) || 0;
  const discount = Number(p.discount) || 0;
  return discount > 0 ? Math.round(price * (100 - discount) / 100) : price;
}

const CATEGORIES = {
  laptops:     {name:"اللابتوبات",      icon:"💻", color:"#38bdf8"},
  mobiles:     {name:"الهواتف الذكية",  icon:"📱", color:"#0ea5e9"},
  tablets:     {name:"الأجهزة اللوحية", icon:"📟", color:"#0284c7"},
  electronics: {name:"الإلكترونيات",    icon:"🎧", color:"#f59e0b"}
};
  