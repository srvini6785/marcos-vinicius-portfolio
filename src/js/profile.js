const target='1391275957121192037';
const clean=(v,n)=>typeof v==='string'?v.replace(/[\u0000-\u001f\u007f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,n):'';
const statuses=new Set(['online','idle','dnd','offline']);
export function safeAvatar(value){
  try {
    const url=new URL(value);
    if(!['https://cdn.discordapp.com','https://media.discordapp.net'].includes(url.origin) || url.username || url.password) return '';
    if(!new RegExp('^/(avatars/'+target+'/(a_)?[0-9a-f]{32}|embed/avatars/[0-5])[.](png|webp|gif|jpe?g)$','i').test(url.pathname)) return '';
    return url.origin+url.pathname+'?size=128';
  }catch{return '';}
}
export function watchProfile(card,t){
  const identity=card.querySelector('.identity');
  const avatar=card.querySelector('.avatar');
  let visible=false,timer,controller;
  function display(p){
    const age=Date.now()-Date.parse(p?.updatedAt);
    const live=p?.userId===target && p.connection==='live' && age>=-30000 && age<480000;
    const status=live && statuses.has(p.status)?p.status:'';
    const activity=status && status!=='offline'?clean(p.activity,100):'';
    identity.querySelector('strong').textContent=(live && clean(p.displayName,64))||'Discord';
    identity.querySelector('span').textContent='@'+((live && clean(p.username,32))||'nlyny');
    identity.dataset.status=status;
    identity.querySelector('small').textContent=status?[t[status],activity].filter(Boolean).join(' · '):t.unavailable;
    const src=live && safeAvatar(p.avatar);
    if(!src) avatar.textContent='MV';
    else if(avatar.firstChild?.src!==src){
      const image=new Image(60,60);
      image.alt='';
      image.referrerPolicy='no-referrer';
      image.onerror=()=>{if(avatar.contains(image)) avatar.textContent='MV';};
      image.src=src;
      avatar.replaceChildren(image);
    }
  }
  async function update(){
    clearTimeout(timer);
    controller?.abort();
    if(!visible||document.hidden) return;
    const task=controller=new AbortController();
    const deadline=setTimeout(()=>task.abort(),5000);
    try{
      const res=await fetch('/api/discord/profile',{signal:task.signal,cache:'no-store',redirect:'error'});
      if(!res.ok || !res.headers.get('content-type')?.includes('application/json')) throw Error();
      const data=await res.json();
      if(controller===task) display(data);
    }catch{if(controller===task) display(null);}
    finally{
      clearTimeout(deadline);
      if(task===controller && visible && !document.hidden) timer=setTimeout(update,60000);
    }
  }
  if('IntersectionObserver' in window) new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update();}).observe(card);
  else {visible=true;update();}
  document.addEventListener('visibilitychange',update);
}

