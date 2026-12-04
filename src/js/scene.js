import * as THREE from 'three';

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isMobile = () => window.innerWidth < 768;
const coarsePointer = () => window.matchMedia('(pointer: coarse)').matches;

export class DigitalMatterScene {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.clock = new THREE.Clock();
    this.mouse = new THREE.Vector2(0, 0);
    this.targetMouse = new THREE.Vector2(0, 0);
    this.scroll = 0;
    this.targetScroll = 0;
    this.raf = 0;
    this.width = 0;
    this.height = 0;
    this.dpr = 1;
    this.visible = true;
    this.disposed = false;
    this.objects = {};
    this.time = 0;
    this.quality = 'high';
  }

  init() {
    if (!this.canvas || this.disposed) return false;
    try {
      this.renderer = new THREE.WebGLRenderer({
        canvas: this.canvas,
        antialias: !isMobile(),
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch (e) {
      return false;
    }

    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.FogExp2(0x060709, 0.018);

    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    this.camera.position.set(0, 0, 8);

    this.setSize();
    this.pickQuality();
    this.buildLights();
    this.buildCore();
    this.buildParticles();
    this.buildRing();
    this.bindEvents();
    this.render(0);
    return true;
  }

  pickQuality() {
    const cores = navigator.hardwareConcurrency || 4;
    const mem = navigator.deviceMemory || 4;
    const mobile = isMobile();
    if (mobile || cores <= 4 || mem <= 4) this.quality = 'medium';
    if (mobile && (cores <= 4 || mem <= 4)) this.quality = 'low';
    this.dpr = Math.min(window.devicePixelRatio || 1, this.quality === 'high' ? 1.8 : this.quality === 'medium' ? 1.4 : 1.1);
  }

  setSize() {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    this.width = w; this.height = h;
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(this.dpr);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  buildLights() {
    const ambient = new THREE.AmbientLight(0xb8c5d6, 0.45);
    this.scene.add(ambient);

    const key = new THREE.DirectionalLight(0xe8f0ff, 1.8);
    key.position.set(4, 5, 6);
    this.scene.add(key);

    const fill = new THREE.DirectionalLight(0x6b93c0, 0.7);
    fill.position.set(-5, -2, 4);
    this.scene.add(fill);

    const rim = new THREE.PointLight(0x93b4d8, 2.2, 30);
    rim.position.set(-3, 3, -4);
    this.scene.add(rim);

    const accent = new THREE.PointLight(0xc9d8e8, 1.2, 20);
    accent.position.set(3, -3, 2);
    this.scene.add(accent);
  }

  buildCore() {
    const group = new THREE.Group();
    this.scene.add(group);
    this.objects.core = group;

    // Outer crystalline shell - icosahedron with custom shader-like material via onBeforeCompile
    const shellGeo = new THREE.IcosahedronGeometry(1.45, this.quality === 'low' ? 1 : 2);
    const shellMat = new THREE.MeshPhysicalMaterial({
      color: 0x1a2230,
      metalness: 0.85,
      roughness: 0.18,
      transparent: true,
      opacity: 0.55,
      transmission: 0.0,
      clearcoat: 1.0,
      clearcoatRoughness: 0.15,
      wireframe: false,
      side: THREE.FrontSide,
    });
    shellMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = { value: 0 };
      shader.vertexShader = 'uniform float uTime;\nvarying vec3 vWorldPos;\nvarying vec3 vN;\n' + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float disp = sin(position.x * 2.5 + uTime * 0.6) * cos(position.y * 2.2 - uTime * 0.4) * sin(position.z * 2.0 + uTime * 0.3) * 0.08;
         transformed += normal * disp;
         vWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
         vN = normalMatrix * normal;`
      );
      shader.fragmentShader = 'uniform float uTime;\nvarying vec3 vWorldPos;\nvarying vec3 vN;\n' + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace(
        '#include <output_fragment>',
        `float fres = pow(1.0 - abs(dot(normalize(vN), normalize(vViewPosition))), 3.0);
         vec3 accentCol = vec3(0.55, 0.72, 0.95);
         outgoingLight += accentCol * fres * 0.9;
         float line = smoothstep(0.48, 0.5, abs(fract(vWorldPos.y * 3.0 + uTime * 0.08) - 0.5));
         outgoingLight += accentCol * (1.0 - line) * 0.04;
         #include <output_fragment>`
      );
      shellMat.userData.shader = shader;
    };
    const shell = new THREE.Mesh(shellGeo, shellMat);
    group.add(shell);
    this.objects.shell = shell;
    this.objects.shellMat = shellMat;

    // Wireframe lattice
    const wireGeo = new THREE.IcosahedronGeometry(1.52, 1);
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x8fb3d9, wireframe: true, transparent: true, opacity: 0.12 });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    group.add(wire);
    this.objects.wire = wire;

    // Inner core
    const coreGeo = new THREE.OctahedronGeometry(0.62, 0);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0xc8d8ea,
      metalness: 1.0,
      roughness: 0.08,
      emissive: 0x1a2a3d,
      emissiveIntensity: 0.6,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);
    this.objects.innerCore = core;

    // Orbiting shards
    const shardCount = this.quality === 'high' ? 18 : this.quality === 'medium' ? 12 : 8;
    const shards = new THREE.Group();
    const shardGeo = new THREE.BoxGeometry(1, 1, 1);
    const shardMat = new THREE.MeshPhysicalMaterial({
      color: 0x8098b4,
      metalness: 0.95,
      roughness: 0.15,
      transparent: true,
      opacity: 0.85,
    });
    for (let i = 0; i < shardCount; i++) {
      const m = new THREE.Mesh(shardGeo, shardMat);
      const a = (i / shardCount) * Math.PI * 2;
      const r = 2.1 + (i % 3) * 0.35;
      const y = (Math.sin(i * 1.7) * 0.9);
      m.position.set(Math.cos(a) * r, y, Math.sin(a) * r);
      const s = 0.04 + (i % 5) * 0.025;
      m.scale.set(s, s * (1.5 + (i % 3)), s);
      m.rotation.set(i * 0.7, i * 0.3, i * 0.5);
      m.userData = { a, r, y, speed: 0.08 + (i % 4) * 0.015, rotSpeed: 0.3 + (i % 3) * 0.2, phase: i * 0.4 };
      shards.add(m);
    }
    group.add(shards);
    this.objects.shards = shards;

    // Inner glow plane
    const glowGeo = new THREE.RingGeometry(0.7, 1.1, 64);
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x7ea8d4, transparent: true, opacity: 0.08, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false });
    const glow = new THREE.Mesh(glowGeo, glowMat);
    glow.rotation.x = Math.PI * 0.5;
    group.add(glow);
    this.objects.glow = glow;
  }

  buildParticles() {
    const count = this.quality === 'high' ? 900 : this.quality === 'medium' ? 500 : 250;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(count * 3);
    const speed = new Float32Array(count);
    const phase = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = 3 + Math.random() * 8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      pos[i*3] = r * Math.sin(phi) * Math.cos(theta);
      pos[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
      pos[i*3+2] = r * Math.cos(phi);
      speed[i] = 0.15 + Math.random() * 0.35;
      phase[i] = Math.random() * Math.PI * 2;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aSpeed', new THREE.BufferAttribute(speed, 1));
    geo.setAttribute('aPhase', new THREE.BufferAttribute(phase, 1));

    const mat = new THREE.PointsMaterial({
      color: 0xa8bfd8,
      size: this.quality === 'high' ? 0.018 : 0.024,
      transparent: true,
      opacity: 0.55,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(geo, mat);
    this.scene.add(points);
    this.objects.particles = points;
  }

  buildRing() {
    const geo = new THREE.TorusGeometry(2.6, 0.008, 16, 120);
    const mat = new THREE.MeshBasicMaterial({ color: 0x9ab8d4, transparent: true, opacity: 0.18 });
    const ring = new THREE.Mesh(geo, mat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = Math.PI * 0.15;
    this.scene.add(ring);
    this.objects.ring = ring;

    const ring2 = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.005, 16, 120), new THREE.MeshBasicMaterial({ color: 0x7a96b4, transparent: true, opacity: 0.1 }));
    ring2.rotation.x = Math.PI * 0.58;
    ring2.rotation.y = -Math.PI * 0.25;
    this.scene.add(ring2);
    this.objects.ring2 = ring2;
  }

  bindEvents() {
    this._onResize = () => { this.pickQuality(); this.setSize(); };
    window.addEventListener('resize', this._onResize, { passive: true });

    this._onPointer = (e) => {
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = -(e.clientY / window.innerHeight) * 2 + 1;
      this.targetMouse.set(x, y);
    };
    window.addEventListener('pointermove', this._onPointer, { passive: true });

    this._onVis = () => { this.visible = !document.hidden; if (this.visible && !this.raf) this.render(0); };
    document.addEventListener('visibilitychange', this._onVis);

    this._onScroll = () => { this.targetScroll = window.scrollY || 0; };
    window.addEventListener('scroll', this._onScroll, { passive: true });
  }

  setChapter(chapter) {
    this.chapter = chapter;
  }

  render = () => {
    if (this.disposed) return;
    if (!this.visible) { this.raf = 0; return; }
    this.raf = requestAnimationFrame(this.render);

    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.time += dt;
    const reduce = prefersReduced();

    // ease mouse & scroll
    const ease = reduce ? 1 : 0.045;
    this.mouse.lerp(this.targetMouse, ease);
    this.scroll += (this.targetScroll - this.scroll) * (reduce ? 1 : 0.06);

    const t = this.time;
    const scrollFactor = Math.min(this.scroll / (window.innerHeight * 1.5), 1);

    const core = this.objects.core;
    if (core) {
      const mx = this.mouse.x * 0.35;
      const my = this.mouse.y * 0.25;
      core.rotation.y += (mx - core.rotation.y * 0.15 + t * 0.08 - core.rotation.y) * 0.02;
      core.rotation.x += (my * 0.5 - core.rotation.x) * 0.02;
      core.rotation.z = Math.sin(t * 0.12) * 0.05;
      core.position.y = Math.sin(t * 0.35) * 0.08 - scrollFactor * 0.6;
      core.position.x = scrollFactor * 0.8;
      const s = 1 - scrollFactor * 0.15;
      core.scale.setScalar(s);
    }

    const shellMat = this.objects.shellMat;
    if (shellMat && shellMat.userData.shader) {
      shellMat.userData.shader.uniforms.uTime.value = t;
    }

    if (this.objects.wire) {
      this.objects.wire.rotation.y = -t * 0.06;
      this.objects.wire.rotation.x = t * 0.04;
    }
    if (this.objects.innerCore) {
      this.objects.innerCore.rotation.y = t * 0.5;
      this.objects.innerCore.rotation.x = t * 0.3;
      const pulse = 1 + Math.sin(t * 1.5) * 0.04;
      this.objects.innerCore.scale.setScalar(pulse);
    }
    if (this.objects.glow) {
      this.objects.glow.rotation.z = t * 0.1;
      this.objects.glow.material.opacity = 0.06 + Math.sin(t * 0.8) * 0.02;
    }

    const shards = this.objects.shards;
    if (shards) {
      shards.children.forEach((m) => {
        const d = m.userData;
        const a = d.a + t * d.speed;
        m.position.x = Math.cos(a) * d.r;
        m.position.z = Math.sin(a) * d.r;
        m.position.y = d.y + Math.sin(t * 0.6 + d.phase) * 0.12;
        m.rotation.x += d.rotSpeed * dt * 0.4;
        m.rotation.y += d.rotSpeed * dt * 0.3;
      });
      shards.rotation.y = t * 0.02;
    }

    if (this.objects.particles) {
      this.objects.particles.rotation.y = t * 0.015 + this.mouse.x * 0.05;
      this.objects.particles.rotation.x = this.mouse.y * 0.03;
      this.objects.particles.position.y = -scrollFactor * 1.5;
    }
    if (this.objects.ring) {
      this.objects.ring.rotation.z = t * 0.04;
      this.objects.ring.rotation.x = Math.PI * 0.42 + Math.sin(t * 0.2) * 0.03;
    }
    if (this.objects.ring2) {
      this.objects.ring2.rotation.z = -t * 0.03;
    }

    // camera subtle drift
    this.camera.position.x += (this.mouse.x * 0.4 - this.camera.position.x) * 0.02;
    this.camera.position.y += (this.mouse.y * 0.25 - this.camera.position.y) * 0.02;
    this.camera.lookAt(0, 0, 0);

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    if (this.raf) cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this._onResize);
    window.removeEventListener('pointermove', this._onPointer);
    window.removeEventListener('scroll', this._onScroll);
    document.removeEventListener('visibilitychange', this._onVis);
    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    }
    this.scene?.traverse((obj) => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m=>m.dispose());
        else obj.material.dispose();
      }
    });
  }
}

export function initHeroScene() {
  const canvas = document.getElementById('hero-canvas');
  if (!canvas) return null;
  const reduce = prefersReduced();
  // still render a static-ish frame if reduced motion? better render but minimal animation
  const scene = new DigitalMatterScene(canvas);
  const ok = scene.init();
  if (!ok) {
    canvas.style.display = 'none';
    const fallback = document.querySelector('.hero-fallback');
    if (fallback) fallback.hidden = false;
    return null;
  }
  if (reduce) {
    // slow down drastically by overriding time progression - handled in render via prefersReduced checks
  }
  return scene;
}
