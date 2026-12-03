const omo = {
  state: { device: null, budget: null, cond: null, brand: null },
  body: null,
  options: null,

  init(){
    this.body = document.getElementById('chat-body');
    this.options = document.getElementById('chat-options');
    if (!this.body) return;
    this.start();
  },

  start(){
    this.state = { device: null, budget: null, cond: null, brand: null };
    this.body.innerHTML = '';
    this.options.innerHTML = '';
    this.say("أهلاً بك! 👋 أنا <b>OMO</b> — مساعدك الذكي في Siryan Technology.\nسأساعدك في اختيار الجهاز المثالي خلال 4 أسئلة قصيرة.", 'omo', {typing:true});
    setTimeout(() => this.askDevice(), 700);
  },

  typing(){
    const t = document.createElement('div');
    t.className = 'typing-indicator';
    t.innerHTML = '<span></span><span></span><span></span>';
    this.body.appendChild(t);
    this.body.scrollTop = this.body.scrollHeight;
    return t;
  },

  say(text, who='omo', opts={}){
    const typingEl = opts.typing ? this.typing() : null;
    const delay = opts.typing ? 500 : 0;
    const finish = () => {
      if (typingEl) typingEl.remove();
      const div = document.createElement('div');
      div.className = 'msg ' + who;
      div.innerHTML = String(text).replace(/\n/g,'<br>');
      this.body.appendChild(div);
      this.body.scrollTop = this.body.scrollHeight;
    };
    delay ? setTimeout(finish, delay) : finish();
  },
  bot(t){ this.say(t, 'omo', {typing:true}); },
  user(t){ this.say(t, 'user'); },

  setOptions(opts){
    this.options.innerHTML = '';
    opts.forEach(o => {
      const b = document.createElement('button');
      b.type = 'button';
      b.innerHTML = o.label;
      b.addEventListener('click', () => o.onClick());
      this.options.appendChild(b);
    });
  },

  askDevice(){
    this.say("🎯 <b>السؤال 1/4:</b> ما نوع الجهاز الذي تريده؟", 'omo', {typing:true});
    setTimeout(() => this.setOptions([
      {label:'💻 لابتوب',        onClick:()=>this.pick('device','laptops','لابتوب 💻')},
      {label:'📱 جوال',          onClick:()=>this.pick('device','mobiles','جوال 📱')},
      {label:'📟 جهاز لوحي',     onClick:()=>this.pick('device','tablets','جهاز لوحي 📟')},
      {label:'🎧 جهاز إلكتروني', onClick:()=>this.pick('device','electronics','جهاز إلكتروني 🎧')}
    ]), 550);
  },
  askBudget(){
    this.say("💰 <b>السؤال 2/4:</b> ما هي ميزانيتك التقريبية؟", 'omo', {typing:true});
    setTimeout(() => this.setOptions([
      {label:'أقل من $500',      onClick:()=>this.pick('budget',[0,500],'أقل من $500')},
      {label:'$500 – $1,500',    onClick:()=>this.pick('budget',[500,1500],'$500 – $1,500')},
      {label:'$1,500 – $3,000',  onClick:()=>this.pick('budget',[1500,3000],'$1,500 – $3,000')},
      {label:'$3,000 – $6,000',  onClick:()=>this.pick('budget',[3000,6000],'$3,000 – $6,000')},
      {label:'أكثر من $6,000',   onClick:()=>this.pick('budget',[6000,Infinity],'أكثر من $6,000')}
    ]), 550);
  },
  askCond(){
    this.say("📦 <b>السؤال 3/4:</b> هل تفضل جهاز جديد أم مستعمل؟", 'omo', {typing:true});
    setTimeout(() => this.setOptions([
      {label:'✨ جديد فقط', onClick:()=>this.pick('cond','new','جديد فقط')},
      {label:'♻️ مستعمل',  onClick:()=>this.pick('cond','used','مستعمل')},
      {label:'لا يهم',     onClick:()=>this.pick('cond','any','لا يهم')}
    ]), 550);
  },
  askBrand(){
    this.say("🏷️ <b>السؤال 4/4:</b> هل لديك علامة تجارية مفضلة؟", 'omo', {typing:true});
    const d = this.state.device;
    const brandsInCat = [...new Set(PRODUCTS.filter(p => p.category === d).map(p => p.brand))];
    setTimeout(() => {
      const opts = brandsInCat.slice(0,5).map(b => ({
        label: b, onClick: () => this.pick('brand', b, b)
      }));
      opts.push({label:'بدون تفضيل', onClick:()=>this.pick('brand',null,'بدون تفضيل')});
      this.setOptions(opts);
    }, 550);
  },

  pick(key, val, label){
    this.user(label);
    this.state[key] = val;
    this.options.innerHTML = '';
    setTimeout(() => {
      if (key === 'device')       this.askBudget();
      else if (key === 'budget')  this.askCond();
      else if (key === 'cond')    this.askBrand();
      else                        this.recommend();
    }, 350);
  },

  recommend(){
    const { device, budget, cond, brand } = this.state;
    this.say("🔎 لحظة واحدة... أبحث بين أفضل الخيارات المناسبة لك...", 'omo', {typing:true});
    setTimeout(() => {
      const list = PRODUCTS.filter(p => p.category === device);
      if (!list.length){
        this.bot("⚠️ لا توجد منتجات في هذه الفئة حالياً. جرّب فئة أخرى.");
        this.setOptions([{label:'🔁 ابدأ من جديد', onClick:()=>this.start()}]);
        return;
      }

      const scored = list.map(p => {
        let score = 0;
        const reasons = [];

        if (budget && budget.length === 2){
          if (p.price >= budget[0] && p.price <= budget[1]){
            score += 50;
            reasons.push(`✓ سعره <b>$${p.price.toLocaleString()}</b> داخل ميزانيتك`);
          } else {
            const dist = p.price < budget[0] ? budget[0] - p.price : p.price - budget[1];
            const span = budget[1] === Infinity ? Math.max(budget[0] * 0.7, 1000) : (budget[1] - budget[0]);
            if (dist <= span * 0.4){
              score += 12;
              reasons.push(`✓ سعره قريب من ميزانيتك ($${p.price.toLocaleString()})`);
            } else {
              score -= 30;
            }
          }
        }

        if (cond && cond !== 'any'){
          if (p.condition === cond){
            score += 30;
            reasons.push(cond === 'new' ? '✓ <b>جديد تماماً</b> بالضمان' : '✓ <b>مستعمل</b> بحالة ممتازة');
          } else score -= 20;
        }

        if (brand){
          if (p.brand === brand){
            score += 25;
            reasons.push(`✓ من علامة <b>${brand}</b> المفضلة لديك`);
          } else score -= 15;
        }

        score += (p.rating || 0) * 5;
        if (p.rating >= 5) reasons.push('✓ تقييم ⭐⭐⭐⭐⭐ من العملاء');
        else if (p.rating >= 4) reasons.push(`✓ تقييم ${'⭐'.repeat(p.rating)} من العملاء`);

        reasons.push(`✓ مواصفات: ${p.specs}`);
        return { p, score, reasons };
      });

      scored.sort((a,b) => b.score - a.score || b.p.rating - a.p.rating);
      const top = scored[0];
      const second = scored[1];
      const hasMatch = top && top.score > 5;

      if (!hasMatch){
        this.bot("😅 لم أجد تطابقاً مثالياً لمعاييرك. لكن هذه أقرب البدائل المتوفرة:");
        scored.slice(0,2).forEach((s, i) => {
          setTimeout(() => this.renderRecommendation(s.p, `خيار قريب — ${s.p.specs}`), i * 400);
        });
      } else {
        this.bot("🎯 <b>وجدتها لك!</b> أفضل توصية هي:");
        setTimeout(() => this.renderRecommendation(top.p, top.reasons.join('<br>')), 400);
        if (second && second.score > 5){
          setTimeout(() => {
            this.bot("🔁 <b>بديل آخر قد يناسبك:</b>");
            setTimeout(() => this.renderRecommendation(second.p, second.reasons.join('<br>')), 300);
          }, 900);
        }
      }

      setTimeout(() => {
        this.setOptions([
          {label:'🔁 ابدأ من جديد',  onClick: () => this.start()},
          {label:'🛒 الذهاب للمتجر', onClick: () => location.href = 'shop.html'},
          {label:'🧺 عرض السلة',    onClick: () => location.href = 'cart.html'}
        ]);
      }, 1700);
    }, 800);
  },

  renderRecommendation(p, reason){
    const card = document.createElement('div');
    card.className = 'msg omo';
    card.innerHTML = `
      <div class="rec-card">
        <div class="rec-name">${p.icon} ${p.name}</div>
        <div class="rec-reason">${reason}</div>
        <div class="rec-footer">
          <span class="rec-price">$${p.price.toLocaleString()}</span>
          <button type="button" class="btn-sm add-cart" data-id="${p.id}">أضف للسلة</button>
        </div>
      </div>`;
    this.body.appendChild(card);
    this.body.scrollTop = this.body.scrollHeight;
    card.querySelector('.add-cart').addEventListener('click', () => addToCart(p.id));
  }
};

document.addEventListener('DOMContentLoaded', () => omo.init());