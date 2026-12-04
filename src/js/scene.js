/**
 * Three.js r187 scene — Linguagens (floating code + 3D grid).
 * Paleta do site: base #090A10, violet #8B5CF6, cyan #06B6D4.
 * Pausa fora da viewport, limita pixelRatio, carrega via CDN.
 */
import * as THREE from 'three';
import { gsap } from 'gsap';

let scene, camera, renderer, gridGroup, codeGroup, animationId;
let paused = false;
let vpObserver;
const LIMIT_PIXEL_RATIO = 1.8;
const MAX_PARTICLES = 1200;

export async function initScene(canvas) {
  if (!canvas) return null;
  if (renderer) return { scene, camera, renderer, pause, resume, dispose };

  const dpr = Math.min(window.devicePixelRatio || 1, LIMIT_PIXEL_RATIO);
  renderer = new THREE.WebGLRenderer({
    canvas, antialias: true, alpha: true, powerPreference: 'high-performance'
  });
  renderer.setPixelRatio(dpr);
  renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  scene = new THREE.Scene();
  scene.background = null;

  camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 200);
  camera.position.set(0, 0, 22);

  // Ambient + directional
  const amb = new THREE.AmbientLight(0xffffff, 0.35);
  scene.add(amb);
  const dir = new THREE.DirectionalLight(0xffffff, 0.7);
  dir.position.set(6, 10, 8);
  scene.add(dir);
  const dir2 = new THREE.DirectionalLight(0x8b5cf6, 0.35);
  dir2.position.set(-6, -4, -6);
  scene.add(dir2);

  // Groups
  codeGroup = new THREE.Group();
  gridGroup = new THREE.Group();
  scene.add(codeGroup);
  scene.add(gridGroup);

  // Build floating code particles
  buildCodeParticles();
  // Build 3D language grid (spheres with glyphs)
  buildLanguageGrid();

  // Resize handler
  function onResize() {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  const ro = new ResizeObserver(onResize);
  ro.observe(canvas);

  // Viewport pause/resume
  vpObserver = new IntersectionObserver((entries) => {
    const isVisible = entries[0].isIntersecting;
    if (isVisible && paused) resume();
    else if (!isVisible && !paused) pause();
  }, { root: null, threshold: 0.05 });
  vpObserver.observe(canvas);

  // Animation loop
  function tick() {
    if (!paused) {
      const t = performance.now() * 0.001;
      animateCode(t);
      animateGrid(t);
      renderer.render(scene, camera);
    }
    animationId = requestAnimationFrame(tick);
  }
  tick();

  // Warm-up
  renderer.compile(scene, camera);

  return { scene, camera, renderer, pause, resume, dispose };

  function pause() { paused = true; }
  function resume() { paused = false; }

  function dispose() {
    cancelAnimationFrame(animationId);
    vpObserver?.disconnect();
    ro.disconnect();
    scene?.traverse(obj => {
      if (obj.geometry) obj.geometry.dispose();
      if (obj.material) {
        if (Array.isArray(obj.material)) obj.material.forEach(m => m.dispose());
        else obj.material.dispose();
      }
    });
    renderer?.dispose();
    renderer = null; scene = null; camera = null; codeGroup = null; gridGroup = null;
  }
}

function buildCodeParticles() {
  // 300 small text-like quads with pseudo-code snippets
  const snippets = [
    'const x = () => {}', 'fn main() {}', 'public class {}', 'def run():',
    'struct Config {}', 'impl Trait {}', 'async fn get()', 'Promise.all([])',
    'SELECT * FROM', 'docker run -it', 'git rebase -i', 'cargo build --release',
    'npm run build', 'go build -o app', 'zig build -Doptimize', 'rustc main.rs',
    'interface I {}', 'type Result<T>', 'async/await', 'try! / ?',
    'match x {}', 'switch (x) {}', 'for (x in y)', 'while (true) {}',
    'if let Some()', 'Optional<T>', 'Result<T,E>', 'Option::unwrap',
    'Vec::new()', 'HashMap::new()', 'Box::pin()', 'Arc::new()',
    'std::thread', 'tokio::spawn', 'async std::task', 'crossbeam::scope',
    'serde::Serialize', 'bincode::encode', 'json!({})', 'toml::from_str',
    'clap::Parser', 'config::Config', 'dotenv::var', 'tracing::info',
    'anyhow::Result', 'thiserror::Error', 'eyre::Report', 'color_eyre::install',
  ];

  const geo = new THREE.PlaneGeometry(1, 0.28);
  const matBase = new THREE.MeshBasicMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    color: 0x8b5cf6, opacity: 0.18,
  });

  for (let i = 0; i < Math.min(snippets.length * 2, 400); i++) {
    const mesh = new THREE.Mesh(geo, matBase.clone());
    const spread = 28;
    mesh.position.set(
      (Math.random() - 0.5) * spread,
      (Math.random() - 0.5) * spread * 0.8,
      (Math.random() - 0.5) * spread * 0.6 - 4
    );
    mesh.rotation.set(
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.4,
      (Math.random() - 0.5) * 0.15
    );
    mesh.scale.setScalar(0.6 + Math.random() * 0.7);
    mesh.userData = {
      basePos: mesh.position.clone(),
      speed: 0.12 + Math.random() * 0.18,
      phase: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() - 0.5) * 0.0008,
    };
    codeGroup.add(mesh);
  }
}

function buildLanguageGrid() {
  // 15 language symbols as glowing spheres in a spherical arrangement
  const languages = [
    { id: 'python', color: 0x3776AB },
    { id: 'javascript', color: 0xF7DF1E },
    { id: 'typescript', color: 0x3178C6 },
    { id: 'java', color: 0xED8B00 },
    { id: 'csharp', color: 0x239120 },
    { id: 'c', color: 0xA8B9CC },
    { id: 'cpp', color: 0x00599C },
    { id: 'go', color: 0x00ADD8 },
    { id: 'rust', color: 0xDEA584 },
    { id: 'php', color: 0x777BB4 },
    { id: 'sql', color: 0x336791 },
    { id: 'kotlin', color: 0x7F52FF },
    { id: 'swift', color: 0xFA7343 },
    { id: 'ruby', color: 0xCC342D },
    { id: 'r', color: 0x276DC3 },
  ];

  const radius = 12;
  const geo = new THREE.IcosahedronGeometry(0.7, 2);
  const baseMat = new THREE.MeshStandardMaterial({
    roughness: 0.25, metalness: 0.15, transparent: true,
  });

  languages.forEach((lang, i) => {
    const phi = Math.acos(-1 + (2 * i + 1) / languages.length);
    const theta = Math.PI * (3 - Math.sqrt(5)) * i;
    const x = radius * Math.sin(phi) * Math.cos(theta);
    const y = radius * Math.sin(phi) * Math.sin(theta);
    const z = radius * Math.cos(phi);

    const mat = baseMat.clone();
    mat.color.setHex(lang.color);
    mat.emissive.setHex(lang.color);
    mat.emissiveIntensity = 0.35;

    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.userData = {
      basePos: mesh.position.clone(),
      id: lang.id,
      phase: Math.random() * Math.PI * 2,
      hover: false,
    };
    gridGroup.add(mesh);
  });

  // Subtle connecting lines (geometric)
  const lineGeo = new THREE.BufferGeometry();
  const linePositions = [];
  const meshes = [...gridGroup.children];
  for (let i = 0; i < meshes.length; i++) {
    for (let j = i + 1; j < meshes.length; j++) {
      const d = meshes[i].position.distanceTo(meshes[j].position);
      if (d < 9.5) {
        linePositions.push(
          meshes[i].position.x, meshes[i].position.y, meshes[i].position.z,
          meshes[j].position.x, meshes[j].position.y, meshes[j].position.z
        );
      }
    }
  }
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
  const lineMat = new THREE.LineBasicMaterial({ color: 0x8b5cf6, transparent: true, opacity: 0.08 });
  const lines = new THREE.LineSegments(lineGeo, lineMat);
  gridGroup.add(lines);
  gridGroup.userData.lines = lines;
}

function animateCode(t) {
  codeGroup.children.forEach((mesh) => {
    const u = mesh.userData;
    mesh.position.y = u.basePos.y + Math.sin(t * u.speed + u.phase) * 1.8;
    mesh.position.x = u.basePos.x + Math.cos(t * u.speed * 0.7 + u.phase) * 0.9;
    mesh.rotation.z += u.rotSpeed;
    mesh.material.opacity = 0.1 + 0.12 * Math.sin(t * 1.3 + u.phase);
  });
  // Slow orbit of entire group
  codeGroup.rotation.y = t * 0.006;
  codeGroup.rotation.x = Math.sin(t * 0.07) * 0.06;
}

function animateGrid(t) {
  gridGroup.children.forEach((mesh) => {
    if (mesh === gridGroup.userData.lines) return;
    const u = mesh.userData;
    const hover = u.hover;
    const targetScale = hover ? 1.35 : 1;
    mesh.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.12);
    // Float
    mesh.position.y = u.basePos.y + Math.sin(t * 0.6 + u.phase) * 0.35;
    // Pulse emissive
    mesh.material.emissiveIntensity = hover ? 0.9 : 0.35 + Math.sin(t * 1.2 + u.phase) * 0.15;
  });
  gridGroup.rotation.y = t * 0.004;
  // Lines pulse
  const lines = gridGroup.userData.lines;
  if (lines) lines.material.opacity = 0.05 + Math.sin(t * 0.8) * 0.03;
}

// Raycast helper for hover detection (called from UI layer)
export function getIntersectedLanguage(clientX, clientY, canvas) {
  if (!renderer || !camera || !gridGroup) return null;
  const rect = canvas.getBoundingClientRect();
  const mouse = new THREE.Vector2(
    ((clientX - rect.left) / rect.width) * 2 - 1,
    -((clientY - rect.top) / rect.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(mouse, camera);
  const meshes = [...gridGroup.children].filter(m => m !== gridGroup.userData.lines);
  const hits = raycaster.intersectObjects(meshes, false);
  if (hits.length > 0) return hits[0].object.userData.id;
  return null;
}

// Update hover state from UI
export function setLanguageHover(langId, hovering) {
  if (!gridGroup) return;
  gridGroup.children.forEach(m => {
    if (m.userData.id === langId) m.userData.hover = hovering;
  });
}