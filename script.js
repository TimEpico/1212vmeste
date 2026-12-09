'use strict';
const music=document.querySelector('#background-music');
const musicToggle=document.querySelector('#music-toggle');
music.addEventListener('play',()=>{
  musicToggle.textContent='♫ Пауза';
  musicToggle.setAttribute('aria-pressed','true');
});
music.addEventListener('pause',()=>{
  musicToggle.textContent='♫ Включить песню';
  musicToggle.setAttribute('aria-pressed','false');
});
musicToggle.addEventListener('click',()=>{
  if(music.paused) music.play().catch(()=>{ musicToggle.textContent='Не удалось включить песню'; });
  else music.pause();
});
const envelope=document.querySelector('#envelope');
const secretMessage=document.querySelector('#secret-message');
envelope.addEventListener('click',()=>{
  const isOpen=envelope.getAttribute('aria-expanded')==='true';
  envelope.setAttribute('aria-expanded',String(!isOpen));
  secretMessage.hidden=isOpen;
  envelope.querySelector('span:last-child').textContent=isOpen?'Открыть конвертик':'Конвертик открыт';
});
const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting) { entry.target.classList.add('is-visible'); revealObserver.unobserve(entry.target); }
}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(element=>revealObserver.observe(element));
const photos=[...document.querySelectorAll('.photo')];
const viewer=document.querySelector('#photo-viewer');
const image=document.querySelector('#viewer-photo');
let current=0;
function showPhoto(index){
  current=(index+photos.length)%photos.length;
  const photo=photos[current];
  const source=photo.querySelector('img');
  image.src=source.src;
  image.alt=source.alt;
  document.querySelector('#viewer-caption').textContent=photo.querySelector('.photo-label').textContent;
  document.querySelector('#viewer-count').textContent=`${current+1} / ${photos.length}`;
  if(!viewer.open)viewer.showModal();
}
photos.forEach((photo,index)=>photo.addEventListener('click',()=>showPhoto(index)));
document.querySelector('#viewer-close').addEventListener('click',()=>viewer.close());
document.querySelector('#viewer-prev').addEventListener('click',()=>showPhoto(current-1));
document.querySelector('#viewer-next').addEventListener('click',()=>showPhoto(current+1));
viewer.addEventListener('click',event=>{if(event.target===viewer)viewer.close();});
viewer.addEventListener('keydown',event=>{
  if(event.key==='ArrowRight'){event.preventDefault();showPhoto(current+1);}
  if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(current-1);}
});

let start;
image.addEventListener('touchstart', e => {
  start = e.touches.length === 1 ? e.touches[0] : null;
}, {passive:true});
image.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  start = null;
  if (Math.abs(dx) > Math.max(45, Math.abs(dy))) showPhoto(current + (dx < 0 ? 1 : -1));
});
