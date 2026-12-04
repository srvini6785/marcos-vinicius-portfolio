import { BufferGeometry, Float32BufferAttribute, Mesh, ShaderMaterial, Vector3, Color } from 'three';

// Rebuild the rounded metal lamellae from the same coordinate frames used by Cycles.
export function makeRibbons(data, compact) {
  const positions = [], faces = [], info = [], offsets = [];
  const frames = data.frames.filter((_,i) => !compact || !(i%2)).map(row =>
    [0,3,6].map(start => new Vector3().fromArray(row,start).divideScalar(8000)));
  const n = frames.length, sides = compact ? 12 : 20;
  data.layers.forEach(([width, z, h, metal], layer) => {
    const start = positions.length / 3;
    frames.forEach(([p, a, b], i) => {
      const twist = Math.sin(i/n*Math.PI*6 + z*4);
      for (let j=0;j<sides;j++) {
        const angle = j * Math.PI*2 / sides;
        const dx = Math.cos(angle), dy = Math.sin(angle);
        const point = p.clone().addScaledVector(a,width*dx*(1+.16*dy*dy))
          .addScaledVector(b,z+h*dy*(1+.4*dx*dx));
        positions.push(...point.toArray());
        info.push(metal,z,dx,twist);
        offsets.push(...b.clone().multiplyScalar(z).addScaledVector(a,z*twist*.5).toArray());
        const v = start+i*sides+j, w = start+i*sides+(j+1)%sides;
        const k = start+((i+1)%n)*sides;
        faces.push(v,w,k+(j+1)%sides, v,k+(j+1)%sides,k+j);
      }
    });
  });
  const geo = new BufferGeometry();
  geo.setAttribute('position',new Float32BufferAttribute(positions,3));
  geo.setAttribute('stripe',new Float32BufferAttribute(info,4));
  geo.setAttribute('separation',new Float32BufferAttribute(offsets,3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  const material = new ShaderMaterial({
    uniforms: {
      time:{value:0}, open:{value:0}, accent:{value:new Color('#61bbff')}, daylight:{value:0},
    },
    vertexShader: `
      attribute vec4 stripe;
      attribute vec3 separation;
      uniform float open, time;
      varying vec3 N,V,P;
      varying vec4 band;
      void main() {
        vec3 p = position + separation * open;
        float phase = stripe.y * open * .48;
        mat2 spin = mat2(cos(phase),sin(phase),-sin(phase),cos(phase));
        p.xy = spin * p.xy;
        vec3 normalV = normal;
        normalV.xy = spin * normalV.xy;
        N = normalMatrix * normalV;
        band = stripe;
        P = p;
        vec4 view = modelViewMatrix * vec4(p,1.);
        V = -view.xyz;
        gl_Position = projectionMatrix * view;
      }`,
    fragmentShader: `
      uniform float time, open, daylight;
      uniform vec3 accent;
      varying vec3 N,V,P;
      varying vec4 band;
      float stripeLight(float x,float center,float width,float edge) {
        return 1.-smoothstep(width,width+edge,abs(x-center));
      }
      float rand(vec2 p) {
        return fract(52.982 * fract(dot(p,vec2(.06711056,.00583715))));
      }
      void main() {
        vec3 n = normalize(N), v = normalize(V);
        vec3 r = reflect(-v,n);
        float fresnel = pow(1.-max(dot(n,v),0.),3.);
        float cut = band.x;
        float rough = cut==1. ? .14 : (cut==3. ? .035 : .085);
        float horizon = r.y + .19*r.x + .13*sin(3.*r.z+time*.24);
        float light = stripeLight(horizon,.61,.095,rough*2.) * (.65+.35*r.z);
        float rim = stripeLight(r.x+.36*r.z,-.65,.065,rough*1.5);
        float low = stripeLight(horizon,-.63,.028,rough+.045);
        float edge = stripeLight(r.x-.18*r.y,.84,.018,rough);
        float soft = pow(max(0.,dot(r,normalize(vec3(-.42,.85,.29)))),5.);
        float bounce = .5+.5*sin(10.*r.y+3.*r.z+P.z*2.);
        float ao = smoothstep(.08,.86,abs(band.z))*.64+.36;
        ao = mix(ao,1.,min(1.,abs(band.y)*1.9+open));
        vec3 base = mix(vec3(.009,.014,.024),vec3(.11,.16,.24),.5+.5*horizon);
        base += vec3(.8,.9,1.)*(light*1.32+rim*.76+soft*.5) + vec3(.82,.93,1.)*edge*1.4;
        base += accent*(low*.74 + .19*pow(bounce,4.) + .16*fresnel);
        base *= mix(1.,.34,step(.9,cut)*step(cut,1.1));
        base *= ao * (.8 + .2*smoothstep(-1.,1.4,P.z));
        base += vec3(.63,.79,1.) * (fresnel*.56+pow(fresnel,6.));
        base += pow(max(0.,dot(r,normalize(vec3(-.6,.6,-.56)))),72.)*vec3(2.);
        base += vec3(.15,.18,.23)*daylight;
        float pulse = .55+.45*sin(P.y*2.1-P.x+time*1.6+band.y*9.);
        if (cut>1.5 && cut<2.5) base = accent*(.8+1.5*pulse)+vec3(.035,.08,.10);
        float scratch = sin(band.z*460.)*.009*(1.-smoothstep(.1,1.,fwidth(band.z)*100.));
        base += (rand(gl_FragCoord.xy)-.5)*.012 + scratch;
        gl_FragColor = vec4(base,1.);
        #include <colorspace_fragment>
      }`,
  });
  return new Mesh(geo,material);
}
