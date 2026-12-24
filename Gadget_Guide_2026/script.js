const grid=document.getElementById('productGrid');
const count=document.getElementById('resultCount');
const empty=document.getElementById('emptyState');
const search=document.getElementById('searchInput');
let activeFilter='all';
const tagsOf=p=>Array.isArray(p.tags)?p.tags:String(p.tags||'').split('|').filter(Boolean);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function imageFailed(img){
  if (img.dataset.fallbackApplied === '1') return;
  img.dataset.fallbackApplied = '1';
  img.onerror = null;
  img.src = 'no-photo.svg';
  img.classList.add('image-fallback');
  const sourceLink = img.parentElement.querySelector('.image-source');
  if (sourceLink) {
    sourceLink.textContent = 'เปิดแหล่งภาพ ↗';
    sourceLink.setAttribute('aria-label', 'เปิดหน้าแหล่งที่มาของภาพสินค้า');
  }
}
function render(){
 const query=search.value.trim().toLocaleLowerCase('th');
 const list=window.GADGET_ITEMS.filter(p=>(activeFilter==='all'||p.type===activeFilter)&&[p.name,p.brand,p.desc,tagsOf(p).join(' ')].join(' ').toLocaleLowerCase('th').includes(query));
 grid.innerHTML=list.map(p=>`<article class="product-card"><div class="product-image"><img src="${esc(p.img)}" alt="${esc(p.imageAlt||p.name)}" loading="lazy" decoding="async" referrerpolicy="strict-origin-when-cross-origin" onerror="imageFailed(this)"><span class="product-type">${esc(p.label)}</span><a class="image-source" href="${esc(p.imageSource)}" target="_blank" rel="noopener noreferrer">ที่มาภาพ ↗</a></div><div class="product-body"><h3>${esc(p.name)}</h3><div class="product-sub">${esc(p.brand.toUpperCase())} · ${esc(p.type.toUpperCase())}</div><p>${esc(p.desc)}</p><div class="product-tags">${tagsOf(p).map(t=>`<span>${esc(t)}</span>`).join('')}</div><div class="product-actions"><small>${esc(p.fit)}</small><a class="buy-link" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">ดูสินค้า ↗</a></div></div></article>`).join('');
 count.textContent=`แสดงสินค้า ${list.length} จาก ${window.GADGET_ITEMS.length} รายการ`;
 empty.hidden=list.length!==0;
}
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(x=>x.classList.remove('active'));b.classList.add('active');activeFilter=b.dataset.filter;render()}));
search.addEventListener('input',render);
const menu=document.getElementById('menuBtn'),nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
render();
