'use strict';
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
