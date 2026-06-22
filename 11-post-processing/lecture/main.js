import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { GlitchPass } from "three/addons/postprocessing/GlitchPass.js";
import { FilmPass } from "three/addons/postprocessing/FilmPass.js";
import { DotScreenPass } from "three/addons/postprocessing/DotScreenPass.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050505);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 2, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// 霓虹灯风格的物体
const geometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
const material = new THREE.MeshStandardMaterial({
  color: 0x000000,
  emissive: 0x00ffaa,
  emissiveIntensity: 2,
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

// 多个彩色发光球
const colors = [0xff0080, 0x00ff80, 0x8000ff];
colors.forEach((c, i) => {
  const s = new THREE.Mesh(
    new THREE.SphereGeometry(0.3, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: c, emissiveIntensity: 3 })
  );
  s.position.set(Math.cos(i * 2.1) * 2, Math.sin(i * 2.1) * 2, 0);
  scene.add(s);
});

// ========== 练习 1：EffectComposer + UnrealBloomPass ==========
const composer = new EffectComposer(renderer);
composer.addPass(new RenderPass(scene, camera));

const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,   // 强度
  0.4,   // 半径
  0.85   // 阈值
);
composer.addPass(bloomPass);

// ========== 练习 2：GlitchPass 周期性触发 ==========
const glitchPass = new GlitchPass();
glitchPass.enabled = false;
composer.addPass(glitchPass);

setInterval(() => {
  glitchPass.enabled = true;
  setTimeout(() => { glitchPass.enabled = false; }, 500);
}, 3000);

// ========== 练习 3：叠加 FilmPass + DotScreenPass ==========
const filmPass = new FilmPass(0.15, false);
composer.addPass(filmPass);

const dotScreenPass = new DotScreenPass(
  new THREE.Vector2(0, 0),
  0.5,
  0.8
);
composer.addPass(dotScreenPass);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  mesh.rotation.x += 0.005;
  mesh.rotation.y += 0.01;
  composer.render();
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});
