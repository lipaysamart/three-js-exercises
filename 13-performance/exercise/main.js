import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Stats } from "three/addons/libs/stats.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(30, 30, 50);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// 性能监控
const stats = new Stats();
document.body.appendChild(stats.dom);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(50, 50, 50);
scene.add(dirLight);

// TODO: 练习 1 —— 分别用 Mesh 数组和 InstancedMesh 渲染 5000 个立方体，对比 FPS

// TODO: 练习 2 —— InstancedMesh + 独立颜色 + 动画

// TODO: 练习 3 —— LOD 测试

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  stats.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
