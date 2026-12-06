import {icon} from './pages.js';
const cdn='https://cdn.jsdelivr.net/npm/three@0.187.0/build/three.module.min.js';
async function library(){
  let timeout;
  try {
    return await Promise.race([
      import(/* @vite-ignore */ cdn),
      new Promise((_,reject)=>{timeout=setTimeout(reject,3500);}),
    ]);
  }catch{return import('three');}
  finally{clearTimeout(timeout);}
}

// Each plane is a separate mesh. The camera, code and glass have different depths.
export async function terminal(host,language,t){
  const canvas=document.createElement('canvas');
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl) throw Error('2D');
  const T=await library();
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.65));
  const scene=new T.Scene();
  const camera=new T.PerspectiveCamera(38,1.4,.1,30);
  camera.position.z=8.25;
  const group=new T.Group();
  scene.add(group);
  const assets=[];
  function layer(z,x=0,y=0,height=718){
    const surface=document.createElement('canvas');
    surface.width=1136;surface.height=height;
    const c=surface.getContext('2d');
    const map=new T.CanvasTexture(surface);
    map.colorSpace=T.SRGBColorSpace;
    map.anisotropy=Math.min(4,renderer.capabilities.getMaxAnisotropy());
    const mesh=new T.Mesh(new T.PlaneGeometry(6,3.79*height/718),new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));
    mesh.position.set(x,y,z);
    mesh.renderOrder=assets.length;
    group.add(mesh);
    assets.push(mesh);
    return {c,map,mesh};
  }
  function panel(c,edge,shade){
    c.beginPath();c.roundRect(4,4,1128,710,32);
    const g=c.createLinearGradient(0,0,1040,710);
    g.addColorStop(0,shade);g.addColorStop(1,'#090d20ef');
    c.fillStyle=g;c.fill();c.strokeStyle=edge;c.lineWidth=4;c.stroke();
  }
  const back=layer(-.86,.5,.37);
  panel(back.c,'#7953ff9a','#59398970');
  const middle=layer(-.42,.25,.19);
  panel(middle.c,'#48bed999','#1e305eb0');
  const glass=layer(0);
  panel(glass.c,'#9886eb','#241d44');
  glass.c.fillStyle='#8274bb66';glass.c.fillRect(6,108,1124,2);
  for(const [i,color] of ['#b282ff','#8570ff','#4cddf9'].entries()){
    glass.c.fillStyle=color;glass.c.beginPath();glass.c.arc(60+42*i,56,12,0,Math.PI*2);glass.c.fill();
  }
  const title=layer(.07), rows=Array.from({length:6},(_,i)=>layer(.13+i*.028,0,(359-(192+i*78))*3.79/718,82));
  // Only the source changes on selection. Textures are reused on every frame.
  let kick=0;
  function select([name,,ext,code]){
    title.c.clearRect(0,0,1136,718);
    title.c.font='500 34px JetBrains, monospace';
    title.c.fillStyle='#e0e0ff';title.c.fillText('main.'+ext,211,68);
    title.c.textAlign='right';title.c.fillStyle='#78e4fa';title.c.fillText(name,1060,68);
    title.c.textAlign='left';title.map.needsUpdate=true;
    const lines=code.split('\n');
    rows.forEach(({c,map},i)=>{
      const y=57;
      c.clearRect(0,0,1136,82);c.font='500 41px JetBrains, monospace';
      if(i<=lines.length){
        c.fillStyle='#9186b3';c.fillText('0'+(i+1),54,y);
        let x=155;
        for(const token of (lines[i]||'').split(/(\b(?:class|def|function|for|fn|func|const|async|let|if|in|yield|return|await|type|struct|int|data|var|public|SELECT|FROM|WHERE|ORDER BY|true|end|do)\b|[(){}\[\]])/g)){
          c.fillStyle=/^[(){}\[\]]$/.test(token)?'#63e3f9':/^\w+( \w+)?$/.test(token)?'#bf8aff':'#eeeaff';
          c.fillText(token,x,y);x+=c.measureText(token).width;
        }
        if(i===lines.length){c.fillStyle='#66e7ff';c.fillRect(157,y-35,19,43);}
      }
      map.needsUpdate=true;
    });
    kick=1;
    if(paused && active) renderer.render(scene,camera);
  }
  const button=host.querySelector('button');
  let active=false,paused=false,failed=false,frame=0,prev=0,time=0,mx=0,my=0;
  function resize(){
    const {clientWidth:w,clientHeight:h}=host;
    if(!w || !h)return;
    renderer.setSize(w,h,false);
    camera.aspect=w/h;camera.updateProjectionMatrix();
    if(active) renderer.render(scene,camera);
  }
  function move(e){
    if(e.pointerType==='touch') return;
    const r=host.getBoundingClientRect();
    mx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));
    my=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));
  }
  function draw(now){
    if(!active || paused || failed) return;
    frame=requestAnimationFrame(draw);
    const delta=Math.min(50,now-prev);
    if(delta<1000/48) return;
    time+=delta*.001;prev=now;
    const scroll=host.getBoundingClientRect().top/innerHeight-.25;
    const ease=1-Math.exp(-delta*.007);
    group.rotation.x+=(my*.14+.06+scroll*.22-group.rotation.x)*ease;
    group.rotation.y+=(-.2+mx*.27+Math.sin(time*.63)*.055-group.rotation.y)*ease;
    group.rotation.z=-.033+.018*Math.sin(.64*time);
    group.position.y=Math.sin(time*1.15)*.08-.04;
    back.mesh.position.z=-.86+Math.sin(time)*.16;
    middle.mesh.position.z=-.42+Math.sin(time)*.09;
    rows.forEach(({mesh},i)=>{
      mesh.position.z=.13+i*.028+Math.sin(time+i*.8)*.045+Math.max(0,kick-.09*i)*.26;
    });
    kick=Math.max(0,kick-delta*.002);
    renderer.render(scene,camera);
  }
  function visible(on,reduced=false){
    active=on&&!failed;
    cancelAnimationFrame(frame);
    window.removeEventListener('pointermove',move);
    if(!active){
      if(reduced || failed){host.classList.remove('rendering');canvas.hidden=button.hidden=true;}
      return;
    }
    host.classList.add('rendering');canvas.hidden=button.hidden=false;
    resize();
    if(!paused){
      window.addEventListener('pointermove',move,{passive:true});
      frame=requestAnimationFrame(draw);
    }
  }
  canvas.setAttribute('aria-hidden','true');
  canvas.addEventListener('webglcontextlost',()=>{failed=true;visible(false);});
  button.onclick=()=>{
    paused=!paused;
    button.setAttribute('aria-label',paused?t.play:t.pause);
    button.innerHTML=icon(paused?'play':'pause');
    visible(active);
  };
  host.append(canvas);
  new ResizeObserver(resize).observe(host);
  select(language);
  return {select,visible};
}
