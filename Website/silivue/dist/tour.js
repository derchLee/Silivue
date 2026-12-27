const player=document.querySelector('video');
const chapters=[...document.querySelectorAll('[data-time]')];
function seek(time,play=false){
  if(!Number.isFinite(time)||time<0||time>=35)return;
  if(!player.readyState)player.preload='metadata';
  player.currentTime=time;
  if(play)player.play().catch(()=>player.focus());
}
for(const chapter of chapters){
  chapter.addEventListener('click',event=>{
    if(event.ctrlKey||event.metaKey||event.shiftKey||event.altKey)return;
    event.preventDefault();
    history.replaceState(null,'',chapter.href);
    seek(Number(chapter.dataset.time),true);
    player.scrollIntoView({block:'center'});
  });
}
player.addEventListener('timeupdate',()=>{
  const current=chapters.filter(a=>Number(a.dataset.time)<=player.currentTime).at(-1);
  for(const a of chapters)if(a===current)a.setAttribute('aria-current','time');else a.removeAttribute('aria-current');
});
const requestedTime=new URLSearchParams(location.search).get('t');
if(requestedTime)seek(Number(requestedTime));
