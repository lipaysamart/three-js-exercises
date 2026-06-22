import * as THREE from "three";

// ========== 创建场景 ==========
const scene = new THREE.Scene();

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

// ========== 创建立方体 ==========
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

// TODO: 练习 2 —— 在这里添加第二个物体（红色小立方体）
// const geometry2 = ...
// const material2 = ...
// const cube2 = ...
// scene.add(cube2);

// TODO: 练习 3 —— 设置场景背景色和雾效
// scene.background = ...
// scene.fog = ...

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  // TODO: 练习 1 —— 把球体改为上下浮动
  // const time = Date.now() * 0.001;
  // cube.position.y = Math.sin(time) * 0.5;

  cube.rotation.x += 0.01;
  cube.rotation.y += 0.01;

  renderer.render(scene, camera);
}
animate();

// ========== 响应窗口大小变化 ==========
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
