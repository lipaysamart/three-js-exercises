import * as THREE from "three";

// ========== 创建场景 ==========
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

// ========== 创建相机 ==========
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(5, 5, 10);
camera.lookAt(0, 0, 0);

// ========== 创建渲染器 + 开启阴影 ==========
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// ========== 环境光 ==========
const ambient = new THREE.AmbientLight(0xffffff, 0.2);
scene.add(ambient);

// ========== 地面（接收阴影） ==========
const planeGeo = new THREE.PlaneGeometry(20, 20);
const planeMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
const plane = new THREE.Mesh(planeGeo, planeMat);
plane.rotation.x = -Math.PI / 2;
plane.receiveShadow = true;
scene.add(plane);

// ========== 立方体（投射 + 接收阴影） ==========
const box = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xff5555 }),
);
box.position.set(-1, 0.5, 0);
box.castShadow = true;
box.receiveShadow = true;
scene.add(box);

// ========== 球体（投射 + 接收阴影） ==========
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0x5555ff }),
);
sphere.position.set(1, 0.6, 0);
sphere.castShadow = true;
sphere.receiveShadow = true;
scene.add(sphere);

// ========== 练习 1：DirectionalLight 昼夜循环 ==========
const sun = new THREE.DirectionalLight(0xffffff, 1.5);
sun.castShadow = true;
sun.shadow.mapSize.width = 1024;
sun.shadow.mapSize.height = 1024;
sun.shadow.camera.near = 0.5;
sun.shadow.camera.far = 50;
sun.shadow.camera.left = -10;
sun.shadow.camera.right = 10;
sun.shadow.camera.top = 10;
sun.shadow.camera.bottom = -10;
sun.shadow.bias = -0.001;
scene.add(sun);

// ========== 练习 2：三个 RGB SpotLight 照射中央球体 ==========
const theaterSphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.8, 64, 64),
  new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.3,
    metalness: 0.1,
    clearcoat: 1,
    clearcoatRoughness: 0.1,
  }),
);
theaterSphere.position.set(0, 1.5, -3);
theaterSphere.castShadow = true;
theaterSphere.receiveShadow = true;
scene.add(theaterSphere);

const spotColors = [0xff0000, 0x00ff00, 0x0000ff];
const spotLights = spotColors.map((color, i) => {
  const angle = (i / 3) * Math.PI * 2;
  const spot = new THREE.SpotLight(color, 2, 15, Math.PI / 8, 0.3, 0.5);
  spot.position.set(Math.cos(angle) * 4, 3, Math.sin(angle) * 4 - 3);
  spot.lookAt(theaterSphere.position);
  spot.castShadow = true;
  spot.shadow.mapSize.width = 512;
  spot.shadow.mapSize.height = 512;
  scene.add(spot);
  return spot;
});

// ========== 练习 3：鼠标跟随手电筒 ==========
const flashlight = new THREE.SpotLight(0xffffaa, 5, 20, Math.PI / 10, 0.2, 0.5);
flashlight.position.set(0, 5, 0);
flashlight.castShadow = true;
flashlight.shadow.mapSize.width = 512;
flashlight.shadow.mapSize.height = 512;
scene.add(flashlight);

// 手电筒可视化小球
const flashlightBulb = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 16, 16),
  new THREE.MeshBasicMaterial({ color: 0xffffaa }),
);
flashlight.add(flashlightBulb);

// Raycaster 用于检测鼠标在地面上的交点
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const groundTarget = new THREE.Vector3();

window.addEventListener("mousemove", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObject(plane);
  if (intersects.length > 0) {
    groundTarget.copy(intersects[0].point);
    flashlight.position.set(groundTarget.x, 5, groundTarget.z);
    flashlight.target.position.copy(groundTarget);
  }
});

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  // 练习 1：昼夜循环
  const time = Date.now() * 0.0005;
  const radius = 10;
  sun.position.x = Math.cos(time) * radius;
  sun.position.y = Math.sin(time) * radius;
  sun.position.z = 5;

  // 根据太阳高度调整颜色：低 → 橙红，高 → 白
  const height = (sun.position.y + radius) / (radius * 2); // 0 ~ 1
  sun.color.setHSL(0.1 + height * 0.05, 1, 0.4 + height * 0.4);
  sun.intensity = 0.3 + height * 1.2;

  // 背景色随昼夜变化
  scene.background = new THREE.Color().setHSL(0.6, 0.5, 0.05 + height * 0.15);

  // 练习 2：RGB 聚光灯缓慢旋转
  spotLights.forEach((spot, i) => {
    const angle = time * 0.3 + (i / 3) * Math.PI * 2;
    spot.position.x = Math.cos(angle) * 4;
    spot.position.z = Math.sin(angle) * 4 - 3;
    spot.lookAt(theaterSphere.position);
  });

  renderer.render(scene, camera);
}
animate();

// ========== 响应窗口大小变化 ==========
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
