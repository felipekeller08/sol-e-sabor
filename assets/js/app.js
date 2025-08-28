// Data
const MENU = {
  burgers: [
    {img:'https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=1200&auto=format&fit=crop', name:'Smash Duplo', desc:'2x100g, cheddar, picles e molho da casa.', price: 34.90, tag:'favorito'},
    {img:'https://images.unsplash.com/photo-1553979459-d2229ba7433b?q=80&w=1200&auto=format&fit=crop', name:'Veggie Grill', desc:'Grão-de-bico grelhado e maionese de ervas.', price: 29.90, tag:'veggie'},
    {img:'https://images.unsplash.com/photo-1550317138-10000687a72b?q=80&w=1200&auto=format&fit=crop', name:'Frango Crispy', desc:'Filet de frango empanado e coleslaw.', price: 31.50},
    {img:'https://images.unsplash.com/photo-1546833999-b9f581a1996d?q=80&w=1200&auto=format&fit=crop', name:'Picanha Burger', desc:'Blend de picanha e cebola caramelizada.', price: 38.90},
  ],
  porcoes: [
    {img:'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1200&auto=format&fit=crop', name:'Fritas Trufadas', desc:'Aioli e toque de azeite trufado.', price: 22.00},
    {img:'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=1200&auto=format&fit=crop', name:'Tábua de sushi', desc:'Salmão, temaqui, hot.', price: 29.90}
  ],
  saladas: [
    {img:'https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=1200&auto=format&fit=crop', name:'Caesar Grill', desc:'Clássica com frango grelhado.', price: 28.50},
    {img:'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1200&auto=format&fit=crop', name:'Mediterrânea', desc:'Azeitonas, feta e pepino.', price: 27.00}
  ],
  bebidas: [
    {img:'https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=1200&auto=format&fit=crop', name:'Refrigerante lata', desc:'Coca, Guaraná, Sprite', price: 7.00},
    {img:'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=1200&auto=format&fit=crop', name:'Pink Lemonade', desc:'Limão siciliano com framboesa.', price: 12.00},
  ],
  doces: [
    {img:'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1200&auto=format&fit=crop', name:'Brownie com Sorvete', desc:'Calda quente de chocolate.', price: 18.90},
    {img:'https://images.unsplash.com/photo-1453831210728-695502f9f795?q=80&w=1200&auto=format&fit=crop', name:'Cheesecake de Frutas', desc:'Caldas da estação.', price: 19.90}
  ]
};

// State
const cart = new Map();

// Helpers
const $ = (sel, root=document) => root.querySelector(sel);
const $$ = (sel, root=document) => Array.from(root.querySelectorAll(sel));
const money = (n) => 'R$ ' + n.toFixed(2).replace('.', ',');

// Mobile nav
$('#btnMenu')?.addEventListener('click', ()=> $('#mobileNav').classList.toggle('hidden'));

// Hero buttons
$('#btnOrder')?.addEventListener('click', ()=> openOrder());
$('#btnWhatsHero')?.addEventListener('click', ()=> openWhatsApp());

// Whats in footer
$('#btnWhatsFooter')?.addEventListener('click', ()=> openWhatsApp());

// Reserve overlay
$('#btnReserve')?.addEventListener('click', ()=> toggleOverlay('#reserveOverlay', true));
$('#btnReserve2')?.addEventListener('click', ()=> toggleOverlay('#reserveOverlay', true));
$('#closeReserve')?.addEventListener('click', ()=> toggleOverlay('#reserveOverlay', false));
$('#reserveForm')?.addEventListener('submit', (e)=> {
  e.preventDefault();
  alert('Reserva enviada! Entraremos em contato para confirmar.');
  toggleOverlay('#reserveOverlay', false);
});

function toggleOverlay(id, show){
  const el = $(id);
  if (!el) return;
  el.classList.toggle('hidden', !show);
}

// Tabs render
function renderMenu(category='burgers'){
  // Update active tab
  $$('.tab-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.tab === category));
  const grid = $('#menuGrid');
  grid.innerHTML = '';
  MENU[category].forEach(item=>{
    grid.appendChild(card(item));
  });
}

function card(item){
  const el = document.createElement('article');
  el.className = 'bg-white rounded-2xl border border-neutral-200 overflow-hidden hover:shadow-lg transition';
  el.innerHTML = `
    <img src="${item.img}" alt="${item.name}" class="h-48 w-full object-cover">
    <div class="p-5">
      <div class="flex items-center justify-between gap-3">
        <h3 class="font-semibold text-lg">${item.name}</h3>
        ${item.tag ? `<span class="px-2 py-0.5 rounded-full text-xs bg-amber-100 text-amber-800">${item.tag}</span>` : ''}
      </div>
      <p class="text-sm text-neutral-600 mt-1">${item.desc}</p>
      <div class="mt-4 flex items-center justify-between">
        <span class="font-semibold text-brand-700">${money(item.price)}</span>
        <button class="px-3 py-2 rounded-lg bg-brand-500 hover:bg-brand-600 text-white add-btn">Adicionar</button>
      </div>
    </div>
  `;
  el.querySelector('.add-btn').addEventListener('click', ()=> addToCart(item));
  return el;
}

// Tabs events
$$('.tab-btn').forEach(btn=> btn.addEventListener('click', ()=> renderMenu(btn.dataset.tab)));

// Full menu overlay
$('#btnOpenFullMenu')?.addEventListener('click', ()=>{
  toggleOverlay('#menuOverlay', true);
  const g = $('#fullMenuGrid'); g.innerHTML = '';
  Object.keys(MENU).forEach(cat => {
    const title = document.createElement('h4');
    title.className = 'font-display text-xl mt-6 first:mt-0';
    title.textContent = cat[0].toUpperCase()+cat.slice(1);
    g.appendChild(title);
    MENU[cat].forEach(item=> g.appendChild(card(item)));
  });
});
$('#closeMenuOverlay')?.addEventListener('click', ()=> toggleOverlay('#menuOverlay', false));

// Reviews
const REVIEWS = [
  {name:'Marina', text:'Melhor burger da cidade! Entrega super rápida.', stars:5},
  {name:'Rafael', text:'Fritas trufadas viciantes, recomendo demais.', stars:5},
  {name:'Ana', text:'Ambiente lindo e atendimento nota 10.', stars:4},
  {name:'João', text:'Pink lemonade perfeita para o verão.', stars:5},
  {name:'Paula', text:'Opções veggie muito bem feitas!', stars:5},
  {name:'Carlos', text:'Combo da quarta é imbatível.', stars:5},
];
let reviewIndex = 0;
function renderReviews(batch=3){
  const grid = $('#reviewsGrid');
  const slice = REVIEWS.slice(reviewIndex, reviewIndex + batch);
  slice.forEach(r => {
    const el = document.createElement('div');
    el.className = 'rounded-2xl bg-white border border-neutral-200 p-5';
    el.innerHTML = `
      <div class="flex items-center gap-3">
        <div class="h-10 w-10 rounded-full bg-amber-100 grid place-items-center"><i class="fa-solid fa-user text-amber-800"></i></div>
        <div>
          <div class="font-semibold">${r.name}</div>
          <div class="text-yellow-500">${'★'.repeat(r.stars)}<span class="text-neutral-300">${'★'.repeat(5-r.stars)}</span></div>
        </div>
      </div>
      <p class="text-neutral-700 mt-3">${r.text}</p>
    `;
    grid.appendChild(el);
  });
  reviewIndex += slice.length;
  if (reviewIndex >= REVIEWS.length) {
    const btn = $('#btnMoreReviews');
    if (btn){ btn.textContent = 'Todas as avaliações exibidas'; btn.disabled = true; }
  }
}
$('#btnMoreReviews')?.addEventListener('click', ()=> renderReviews(3));

// Cart
function addToCart(item){
  const key = item.name;
  const prev = cart.get(key) || {...item, qty:0};
  prev.qty += 1;
  cart.set(key, prev);
  renderCart();
  openOrder();
}

function renderCart(){
  const body = $('#orderBody');
  const totalEl = $('#orderTotal');
  body.innerHTML = '';
  let total = 0;
  cart.forEach((obj)=>{
    total += obj.price * obj.qty;
    const row = document.createElement('div');
    row.className = 'order-item';
    row.innerHTML = `
      <div>
        <div class="font-semibold">${obj.name}</div>
        <div class="text-sm text-neutral-500">${money(obj.price)}</div>
      </div>
      <div class="flex items-center gap-2">
        <button class="qty-btn" data-k="${obj.name}" data-act="dec">-</button>
        <span>${obj.qty}</span>
        <button class="qty-btn" data-k="${obj.name}" data-act="inc">+</button>
      </div>
    `;
    body.appendChild(row);
  });
  totalEl.textContent = money(total);

  // qty buttons
  $$('.qty-btn', body).forEach(btn=>{
    btn.addEventListener('click', ()=>{
      const k = btn.dataset.k;
      const act = btn.dataset.act;
      if (!cart.has(k)) return;
      const it = cart.get(k);
      if (act==='inc') it.qty++;
      if (act==='dec') it.qty = Math.max(1, it.qty-1);
      cart.set(k, it);
      renderCart();
    });
  });
}

function openOrder(){ $('#orderPanel')?.classList.remove('hidden'); }
function closeOrder(){ $('#orderPanel')?.classList.add('hidden'); }
$('#closeOrder')?.addEventListener('click', closeOrder);
$('#btnCheckout')?.addEventListener('click', openWhatsApp);

// WhatsApp
function openWhatsApp(){
  let msg = 'Olá! Quero fazer um pedido:%0A';
  cart.forEach((obj)=>{
    msg += `• ${obj.qty}x ${obj.name} — ${money(obj.price)}%0A`;
  });
  const total = $('#orderTotal')?.textContent || 'R$ 0,00';
  msg += `%0ATotal: ${total}%0AEndereço: `;
  // Ajuste o telefone abaixo:
  const phone = '55999990000';
  const url = `https://wa.me/${phone}?text=${msg}`;
  window.open(url, '_blank');
}

// Render initial
renderMenu('burgers');
renderReviews(3);
