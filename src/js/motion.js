import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

gsap.registerPlugin(ScrollTrigger);
let first=true;
export function initMotion() {
  const lenis=new Lenis({lerp:.115,smoothWheel:true,syncTouch:false,anchors:true,
    prevent:el=>el.id==='menu'});
  const raf=time=>lenis.raf(time*1000);
  gsap.ticker.add(raf);
  lenis.on('scroll',ScrollTrigger.update);
  const ctx=gsap.context(()=>{
    const home=document.querySelector('.hero');
    const chapters=gsap.utils.toArray('.chapter');
    const landscape=document.querySelector('.landscape');
    if(home && first && scrollY<30) {
      gsap.timeline({defaults:{ease:'power4.out'}})
        .from('.hero h1 b',{yPercent:108,rotate:3,duration:1.14,stagger:.105},0)
        .from('.intro .eyebrow,.lead,.intro .action,.hud',{opacity:0,y:14,duration:.68,stagger:.085},.15);
    }
    if(chapters.length) {
      gsap.to(landscape,{scale:1.18,opacity:.13,ease:'none',
        scrollTrigger:{trigger:chapters[0],start:'top top',end:'bottom 12%',scrub:true}});
    }
    if(home) {
      gsap.to('.intro',{yPercent:-18,opacity:0,ease:'none',
        scrollTrigger:{trigger:home,start:'top top',end:'bottom 46%',scrub:true}});
      gsap.to('.hud',{opacity:0,ease:'none',
        scrollTrigger:{trigger:home,start:'top top',end:'bottom 82%',scrub:true}});
      for(const chapter of chapters.slice(1)) {
        const copy=chapter.querySelector('.copy');
        gsap.fromTo(copy,{y:60,opacity:0},{opacity:1,y:0,ease:'none',
          scrollTrigger:{trigger:copy,start:'top 97%',end:'top 70%',scrub:true}});
      }
    }
    gsap.utils.toArray('.print').forEach(el=>{
      gsap.fromTo(el.querySelector('img'),{yPercent:-6},{yPercent:6,ease:'none',
        scrollTrigger:{trigger:el,start:'top bottom',end:'bottom top',scrub:true}});
    });
  });
  first=false;
  return {
    destroy(){ ctx.revert();gsap.ticker.remove(raf);lenis.destroy() },
    refresh(){lenis.resize();ScrollTrigger.refresh()},
  };
}
