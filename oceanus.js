const info={
 gratis:['Gratuito','Consulta con Poseidón cómo acceder al plan básico. Puedes preguntar sin activar una membresía.'],
 estandar:['Estándar','Pregunta qué contenido adicional incluye Estándar y cuáles son sus condiciones antes de elegir.'],
 premium:['Premium','Consulta qué beneficios están disponibles y cómo se activa la membresía.'],
 vip:['Planes VIP','Consulta qué opciones VIP están disponibles y cómo solicitar acceso. Abrir Telegram no activa un plan ni realiza un cobro.'],
 stars:['Telegram Stars','Confirma con Poseidón si el plan que te interesa admite Telegram Stars. Esta página no solicita tarjeta ni realiza pagos.']
};
const dialog=document.querySelector('dialog');
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-plan]');
 if(b){const [name,body]=info[b.dataset.plan];document.querySelector('#plan-name').textContent=name;document.querySelector('#plan-description').textContent=body;dialog.showModal();}
 const a=e.target.closest('a[href^="https://t.me/"]'),tg=window.Telegram?.WebApp;
 if(a&&tg?.initData&&typeof tg.openTelegramLink==='function'){try{tg.openTelegramLink(a.href);e.preventDefault();}catch{}}
});
window.addEventListener('load',()=>{const tg=window.Telegram?.WebApp;if(tg?.initData){try{tg.ready();tg.expand();}catch{}}},{once:true});
const bar=document.querySelector('.mth-paises'),row=bar.querySelector('.mth-banderas'),[prev,next]=bar.querySelectorAll('.mth-flecha');
const sync=()=>{const max=row.scrollWidth-row.clientWidth;bar.dataset.todas=max<2?'si':'no';prev.disabled=row.scrollLeft<2;next.disabled=row.scrollLeft>=max-1;};
function move(direction){row.scrollBy({left:direction*row.clientWidth*.73,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'instant':'smooth'});}
prev.onclick=()=>move(-1);next.onclick=()=>move(1);row.addEventListener('scroll',sync,{passive:true});new ResizeObserver(sync).observe(row);
row.addEventListener('click',e=>{const flag=e.target.closest('.mth-bandera');if(flag){const selected=flag.getAttribute('aria-pressed')==='true';row.querySelectorAll('.mth-bandera').forEach(f=>f.setAttribute('aria-pressed',String(f===flag&&!selected)));}});
sync();
