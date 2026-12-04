let sound,volume,playing=false;
const $=selector=>document.querySelector(selector);
const root=document.documentElement;

async function toggleAudio() {
  if(!sound) {
    const Context=window.AudioContext || window.webkitAudioContext;
    if(!Context) return;
    sound=new Context();
    volume=sound.createGain();
    volume.gain.value=0;
    volume.connect(sound.destination);
    // A quiet evolving chord. Audio nodes are only created on explicit opt-in.
    [110,164.81,220.4,329.63,440].forEach((hz,i)=>{
      const voice=sound.createOscillator(),level=sound.createGain();
      const swell=sound.createOscillator(), depth=sound.createGain();
      voice.frequency.value=hz;
      level.gain.value=.23/(i+1);
      swell.frequency.value=.046+i*.012;
      depth.gain.value=level.gain.value*.7;
      swell.connect(depth).connect(level.gain);
      voice.connect(level).connect(volume);
      swell.start();voice.start();
    });
  }
  await sound.resume();
  playing=!playing;
  volume.gain.setTargetAtTime(playing?.105:0,sound.currentTime,.22);
}
export function sync(d) {
  const paused=root.classList.contains('paused');
  const motion=$('.motion');
  if(motion) {
    motion.title=paused?d.play:d.pause;
    motion.setAttribute('aria-label',motion.title);
  }
  if($('.sound')) {
    $('.sound span').textContent=playing?d.soundOn:d.soundOff;
    $('.sound').setAttribute('aria-pressed',String(playing));
  }
  $('meta[name="theme-color"]').content=root.dataset.theme==='light'?'#e1eaf2':'#05090f';
}
export function bindUI({labels,changeLanguage,pause,refresh}) {
  const menu=open=>{
    document.body.classList.toggle('menu-open',open);
    $('.hamburger').setAttribute('aria-expanded',String(open));
  };
  const language=open=>{
    $('#languages').hidden=!open;
    $('[data-locale-toggle]').setAttribute('aria-expanded',String(open));
  };
  document.addEventListener('keydown',e=>{
    if(e.key!=='Escape')return;
    if(!$('#languages').hidden) $('[data-locale-toggle]').focus();
    if(document.body.classList.contains('menu-open'))$('.hamburger').focus();
    menu(false);language(false);
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('.language'))language(false);
    if(!e.target.closest('.mast'))menu(false);
  });
  document.addEventListener('click',async e=>{
    const button=e.target.closest('button'),d=labels();
    if(!e.target.closest('.language')) language(false);
    if(!e.target.closest('.hamburger')) menu(false);
    if(!button)return;
    if(button.matches('.hamburger')) {
      const opening=!document.body.classList.contains('menu-open');
      menu(opening);
      if(opening)$('#menu a').focus({preventScroll:true});
    } else if(button.matches('[data-locale-toggle]'))language($('#languages').hidden);
    else if(button.dataset.lang) changeLanguage(button.dataset.lang);
    else if(button.matches('[data-theme-toggle]')) {
      root.dataset.theme=root.dataset.theme==='light'?'dark':'light';
      try { localStorage.setItem('mv-theme',root.dataset.theme) } catch {}
      sync(d);
    } else if(button.matches('.motion'))pause();
    else if(button.matches('.sound')) {await toggleAudio();sync(labels())}
    else if(button.matches('[data-filter]')) {
      const filter=button.dataset.filter;
      document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
      document.querySelectorAll('[data-category]').forEach(a=>{a.hidden=filter!=='all'&&a.dataset.category!==filter});
      refresh();
    } else if(button.matches('[data-index]')) {
      document.querySelectorAll('[data-index]').forEach(b=>{
        b.setAttribute('aria-expanded',String(b===button));
        document.getElementById(b.getAttribute('aria-controls')).hidden=b!==button;
      });
      refresh();
    } else if(button.dataset.copy) {
      const icon=button.innerHTML;
      try {
        await navigator.clipboard.writeText(button.dataset.copy);
        button.textContent=d.copied;
        setTimeout(()=>{button.innerHTML=icon},1700);
      } catch { window.prompt(d.copy,button.dataset.copy) }
    }
  });
  function progress() {
    const h=root.scrollHeight-innerHeight;
    $('.progress').style.transform='scaleX('+(h?Math.min(1,scrollY/h):0)+')';
    document.body.classList.toggle('has-scroll',scrollY>35);
  }
  window.addEventListener('scroll',progress,{passive:true});
  window.addEventListener('resize',()=>{menu(false);progress()});
  document.addEventListener('visibilitychange',()=>{
    if(sound && playing)document.hidden?sound.suspend():sound.resume();
  });
  progress();
}
