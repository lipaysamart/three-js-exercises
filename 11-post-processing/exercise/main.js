import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";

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

// TODO: 练习 1 —— 配置 EffectComposer + UnrealBloomPass
// const composer = new EffectComposer(renderer);
// composer.addPass(new RenderPass(scene, camera));
// composer.addPass(new UnrealBloomPass(...));

// TODO: 练习 2 —— 添加 GlitchPass 并周期性触发

// TODO: 练习 3 —— 叠加 FilmPass 和 DotScreenPass

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  mesh.rotation.x += 0.005;
  mesh.rotation.y += 0.01;
  // TODO: 练习 —— 用 composer.render() 替代 renderer.render()
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  // TODO: 练习 —— composer.setSize(...)
});
