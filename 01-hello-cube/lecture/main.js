import * as THREE from "three";

// ========== 创建场景 ==========
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);
scene.fog = new THREE.Fog(0x1a1a2e, 5, 20);

// ========== 创建相机 ==========
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.z = 5;

// ========== 创建渲染器 ==========
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// ========== 创建主球体（练习 1） ==========
const geometry = new THREE.SphereGeometry(1, 32, 32);
const material = new THREE.MeshBasicMaterial({ color: 0x0000ff });
const sphere = new THREE.Mesh(geometry, material);
scene.add(sphere);

// ========== 练习 2：红色小立方体 ==========
const geometry2 = new THREE.BoxGeometry(0.5, 0.5, 0.5);
const material2 = new THREE.MeshBasicMaterial({ color: 0xff0000 });
const cube2 = new THREE.Mesh(geometry2, material2);
cube2.position.set(2, 0, 0);
scene.add(cube2);

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  const time = Date.now() * 0.001;
  sphere.position.y = Math.sin(time) * 0.5;

  sphere.rotation.x += 0.01;
  sphere.rotation.y += 0.01;

  cube2.rotation.x += 0.03;
  cube2.rotation.y += 0.03;

  renderer.render(scene, camera);
}
animate();

// ========== 响应窗口大小变化 ==========
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
