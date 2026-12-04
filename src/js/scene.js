import {
  Scene, WebGLRenderer, Group, PerspectiveCamera, Color, Object3D, InstancedMesh,
  IcosahedronGeometry, MeshStandardMaterial, DirectionalLight, HemisphereLight, MathUtils
} from 'three';
import { makeRibbons } from './ribbons.js';
import sweep from '../data/sweep.json?raw';

const {clamp, lerp, smoothstep} = MathUtils;
// Euler angles, spacing of the twelve lamellae, optical scale and light color.
const poses = {
  identity: [.2,-.34,-.36,0,1,'#5ac1ff'],
  work: [-.34,.55,1.12,.7,.91,'#66c8ff'],
  systems: [1.06,-.52,2.95,1.27,.85,'#7aa6ff'],
  about: [-.26,.28,4.9,.16,1.04,'#b3d9f9'],
  contact: [.38,-.76,6.65,.38,.94,'#6ab4ff'],
  'project-0': [-.28,.58,1.1,.58,.96,'#66c8ff'],
  'project-1': [.74,-.12,2.32,1.14,.84,'#c4a0ff'],
  'project-2': [-.85,.45,3.8,.45,.96,'#6df3d6'],
  'project-3': [.32,.51,5.94,1.38,.84,'#e1efff'],
};
function fragments(compact) {
  let seed=902;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  const bits = new InstancedMesh(new IcosahedronGeometry(1,0),
    new MeshStandardMaterial({color:0xabcefc,roughness:.29,metalness:.56}),compact?72:188);
  const dummy = new Object3D();
  for(let i=0;i<bits.count;i++) {
    const t=random()*Math.PI*2, r=3.7+random()*1.65, s=.006+Math.pow(random(),5)*.075;
    dummy.position.set(Math.cos(t)*r,Math.sin(t)*r*.77,Math.sin(3*t)*1.5+(random()-.5)*2);
    dummy.rotation.set(t,random()*6,t*.4);
    dummy.scale.set(s,s*.62,s*1.5);
    dummy.updateMatrix();
    bits.setMatrixAt(i,dummy.matrix);
  }
  return bits;
}
export function initScene(canvas) {
  const root=document.documentElement;
  const context=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!context) return null;
  const renderer=new WebGLRenderer({canvas,context,alpha:true,antialias:true});
  const stage=new Scene(), camera=new PerspectiveCamera(30,1,.1,100), rig=new Group();
  const compact=innerWidth<760 || navigator.hardwareConcurrency<=4;
  const knot=makeRibbons(JSON.parse(sweep),compact), dust=fragments(compact);
  const uniforms=knot.material.uniforms;
  const sun=new DirectionalLight(0xcbe5ff,4.2);
  sun.position.set(-3,6,3);
  stage.add(rig,sun,new HemisphereLight(0xe6f3ff,0x183559,1.8));
  rig.add(knot,dust);
  const clean=new AbortController();
  const listen=(el,event,fn)=>el.addEventListener(event,fn,{signal:clean.signal});
  let W,H,marks=[],frame=0,elapsed=0,last=0,start=0,stopped=false,lost=false;
  let active=0,drag,dragX=0,dragY=0,spin=0,tilt=0,mx=0,my=0,px=0,py=0;
  let frames=0,cost=0,density=Math.min(devicePixelRatio,compact?1.15:1.65);
  const targetColor=new Color(), fromColor=new Color();
  function resolution() {
    renderer.setPixelRatio(Math.min(density,Math.sqrt(2800000/(W*H))));
    renderer.setSize(W,H,false);
  }
  function measure() {
    W=canvas.clientWidth; H=canvas.clientHeight;
    if(!W || !H)return;
    resolution();
    marks=[...document.querySelectorAll('.anchor')].map(el=>{
      const box=el.getBoundingClientRect(), chapter=el.closest('.chapter').getBoundingClientRect();
      return {x:box.left+box.width/2,y:box.top+scrollY+box.height/2,
        size:box.width,pose:el.dataset.pose,at:chapter.top+scrollY+(chapter.height-H)*.5};
    });
    request();
  }
  const observer=new ResizeObserver(measure);
  observer.observe(document.body);
  observer.observe(canvas);
  function request(){
    if(!frame && !document.hidden && !stopped && !lost) frame=requestAnimationFrame(draw);
  }
  function draw(now) {
    frame=0;
    if(!marks.length || !W || !H) return;
    const y=scrollY, small=matchMedia('(max-width:620px), (max-aspect-ratio:4/5)').matches;
    const dt=last ? Math.min(.065,(now-last)/1000):0;
    last=now;
    elapsed+=dt;
    const mix=1-Math.exp(-8*dt);
    let i=0;
    while (i<marks.length-1 && y>=marks[i+1].at) i++;
    const a=marks[i], b=marks[Math.min(i+1,marks.length-1)];
    const t=a===b?0:clamp((y-a.at)/(b.at-a.at),0,1);
    const f=smoothstep(t,.08,.92), travel=Math.sin(Math.PI*f);
    const pose=mark=>poses[mark.pose==='work'?'project-'+active:mark.pose];
    const A=pose(a), B=pose(b);
    let X=lerp(a.x,b.x,f), Y=lerp(a.y-a.at,b.y-b.at,f);
    let size=lerp(a.size,b.size,f);
    if (small) {
      const near = marks.reduce((best,m)=>Math.abs(m.y-y-H*.5)<Math.abs(best.y-y-H*.5)?m:best);
      X=near.x; Y=near.y-y; size=near.size;
      const distance=Math.abs(Y-H*.5);
      canvas.style.setProperty('--visibility',String(1-smoothstep(distance,H*.45,H*.72)));
    } else {
      canvas.style.setProperty('--visibility',String(1-.78*smoothstep(travel,.43,.99)));
      Y+=clamp(a.at-y,0,H)-Math.max(0,y-b.at);
      Y-=H*.085*travel;
    }
    if(Y < -size*.85 || Y>H+size*.85) { last=0; return; }
    const spring=1-Math.exp(-6*dt);
    start+= (1-start)*spring;
    spin=lerp(spin,dragX,mix);tilt=lerp(tilt,dragY,mix);
    px=lerp(px,mx,mix);py=lerp(py,my,mix);
    const val=k=>lerp(A[k],B[k],f);
    const dist=4*H/(Math.max(1,size)*Math.tan(Math.PI/12));
    camera.position.z=dist/(val(4)*(1+(small?.08:.46)*travel)) + (1-start)*3;
    camera.setViewOffset(W,H,W/2-X,H/2-Y,W,H);
    camera.updateProjectionMatrix();
    const turn=elapsed*.21;
    rig.position.y=.16+.078*Math.sin(elapsed*.76);
    const ease=dt>0?mix:1;
    rig.rotation.x=lerp(rig.rotation.x,val(0)+tilt+py*.22+Math.sin(turn)*.11+travel*.7,ease);
    rig.rotation.y=lerp(rig.rotation.y,val(1)+spin+px*.33+Math.sin(turn*.83)*.18+travel*1.24,ease);
    rig.rotation.z=lerp(rig.rotation.z,val(2)+Math.sin(turn*.62)*.14+(1-start)*.66,ease);
    dust.rotation.z=elapsed*.052;
    dust.rotation.y=Math.sin(turn)*.17;
    dust.scale.setScalar(1+travel*.29);
    uniforms.open.value=lerp(uniforms.open.value,val(3)+travel*1.44+(1-start)*1.6,ease);
    uniforms.time.value=elapsed;
    uniforms.daylight.value=root.dataset.theme==='light'?1:0;
    targetColor.set(B[5]);
    uniforms.accent.value.lerp(fromColor.set(A[5]).lerp(targetColor,f),ease);
    renderer.render(stage,camera);
    root.classList.add('rendering');
    if(dt && ++frames<=60) cost+=dt;
    if(frames===60) {
      const next=clamp(density*(cost>1.65?.82:cost<1.12?1.06:1),.72,compact?1.15:1.65);
      if(Math.abs(next-density)>.02) {density=next; resolution()}
      cost=0;frames=0;
    }
    request();
  }
  listen(window,'resize',measure);
  listen(window,'scroll',request);
  listen(document,'visibilitychange',()=>{last=0;request()});
  listen(window,'pointermove',e=>{
    if(e.pointerType!=='touch'){mx=e.clientX/W*2-1;my=e.clientY/H*2-1}
    if(drag && drag.id===e.pointerId) {
      dragX=drag.rx+(e.clientX-drag.x)*.011;
      dragY=clamp(drag.ry+(e.clientY-drag.y)*.007,-1.1,1.1);
    }
  });
  listen(document,'pointerdown',e=>{
    if(!e.target.closest('.rotate'))return;
    e.target.setPointerCapture(e.pointerId);
    drag={x:e.clientX,y:e.clientY,rx:dragX,ry:dragY,id:e.pointerId};
  });
  for(const event of ['pointerup','pointercancel']) listen(window,event,()=>{drag=null});
  listen(document,'click',e=>{
    if(e.target.closest('.rotate') && e.detail===0)dragX+=Math.PI/2;
    const button=e.target.closest('[data-index]');
    if(button){active=Number(button.dataset.index);measure()}
  });
  listen(canvas,'webglcontextlost',e=>{
    e.preventDefault();lost=true;cancelAnimationFrame(frame);frame=0;root.classList.remove('rendering');
  });
  listen(canvas,'webglcontextrestored',()=>{lost=false;last=0;request()});
  measure();
  return {
    measure,
    pause(value) {
      stopped=value;last=0;
      if(value){canvas.style.removeProperty('--visibility');cancelAnimationFrame(frame);frame=0;root.classList.remove('rendering')}
      else request();
    },
    dispose() {
      clean.abort();observer.disconnect();cancelAnimationFrame(frame);
      for(const m of [knot,dust]){m.geometry.dispose();m.material.dispose()}
      dust.dispose();renderer.dispose();root.classList.remove('rendering');
    },
  };
}
