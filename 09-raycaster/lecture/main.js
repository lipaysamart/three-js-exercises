import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(5, 5, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// 灯光
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

// 地面
const plane = new THREE.Mesh(
  new THREE.PlaneGeometry(20, 20),
  new THREE.MeshStandardMaterial({ color: 0x333333 })
);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
scene.add(plane);

// 多个彩色立方体
const cubes = [];
const colors = [0xff5555, 0x55ff55, 0x5555ff, 0xffff55, 0xff55ff, 0x55ffff];
for (let i = 0; i < 6; i++) {
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(1, 1, 1),
    new THREE.MeshStandardMaterial({ color: colors[i] })
  );
  cube.position.set((i - 2.5) * 2, 0.5, 0);
  cube.castShadow = true;
  scene.add(cube);
  cubes.push(cube);
}

// Raycaster
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// ========== 练习 1：悬停高亮 ==========
let hoveredObject = null;
const originalColors = new Map();

window.addEventListener("mousemove", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cubes);

  // 恢复上一个悬停物体的颜色
  if (hoveredObject) {
    const orig = originalColors.get(hoveredObject);
    if (orig) hoveredObject.material.color.copy(orig);
    hoveredObject = null;
  }

  // 高亮当前悬停物体
  if (intersects.length > 0) {
    hoveredObject = intersects[0].object;
    // 保存原色
    if (!originalColors.has(hoveredObject)) {
      originalColors.set(hoveredObject, hoveredObject.material.color.clone());
    }
    hoveredObject.material.color.set(0xffffff);
  }
});

// ========== 练习 2：点击变色 ==========
window.addEventListener("click", (event) => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cubes);
  if (intersects.length > 0) {
    const cube = intersects[0].object;
    cube.material.color.set(Math.random() * 0xffffff);
    // 更新保存的原色，让悬停恢复时用新颜色
    originalColors.set(cube, cube.material.color.clone());
  }
});

// ========== 练习 3：拖拽方块 ==========
let draggedObject = null;
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.5);

window.addEventListener("mousedown", (event) => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cubes);
  if (intersects.length > 0) {
    draggedObject = intersects[0].object;
    controls.enabled = false; // 拖拽时禁用轨道控制
  }
});

window.addEventListener("mousemove", (event) => {
  if (!draggedObject) return;

  raycaster.setFromCamera(mouse, camera);
  const intersection = new THREE.Vector3();
  const hit = raycaster.ray.intersectPlane(dragPlane, intersection);
  if (hit) {
    draggedObject.position.x = intersection.x;
    draggedObject.position.z = intersection.z;
    // Y 固定在地面高度
    draggedObject.position.y = 0.5;
  }
});

window.addEventListener("mouseup", () => {
  if (draggedObject) {
    draggedObject = null;
    controls.enabled = true;
  }
});

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
