import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ========== 场景 ==========
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 2000);
camera.position.set(0, 40, 80);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.minDistance = 5;
controls.maxDistance = 200;

// ========== 灯光 ==========
const sunLight = new THREE.PointLight(0xffffee, 2, 300);
scene.add(sunLight);
scene.add(new THREE.AmbientLight(0x111111));

// ========== 速度控制 ==========
let timeScale = 1;
const speedSlider = document.getElementById("speed-slider");
const speedLabel = document.getElementById("speed-label");
const speeds = [0, 0.5, 1, 2, 5];
speedSlider.addEventListener("input", () => {
  timeScale = speeds[parseInt(speedSlider.value)];
  speedLabel.textContent = timeScale === 0 ? "暂停" : timeScale + "×";
});

// ========== 练习 1：太阳 + 4 颗内行星 + 月球 ==========

// 太阳
const sunGeo = new THREE.SphereGeometry(2, 64, 64);
const sunMat = new THREE.MeshBasicMaterial({ color: 0xffdd44 });
const sun = new THREE.Mesh(sunGeo, sunMat);
sun.name = "太阳";
sun.userData = { type: "恒星", desc: "太阳系的中心恒星，直径约 139 万公里" };
scene.add(sun);

// 行星数据
const innerPlanets = [
  { name: "水星", radius: 0.38, distance: 4, speed: 4.1, color: 0xaaaaaa, type: "内行星", desc: "离太阳最近的行星，表面温度可达 430°C" },
  { name: "金星", radius: 0.95, distance: 7, speed: 1.6, color: 0xffdd88, type: "内行星", desc: "最亮的行星，被浓厚的二氧化碳大气包裹" },
  { name: "地球", radius: 1.0, distance: 10, speed: 1.0, color: 0x2244ff, type: "内行星", desc: "我们的家园，已知唯一存在生命的天体" },
  { name: "火星", radius: 0.53, distance: 15, speed: 0.5, color: 0xff4422, type: "内行星", desc: "红色星球，有太阳系最高的山——奥林帕斯山" },
];

const allPlanets = [];

innerPlanets.forEach((p) => {
  const orbit = new THREE.Group();
  scene.add(orbit);

  const mat = p.name === "地球" ? new THREE.MeshStandardMaterial({ map: createEarthTexture() }) : new THREE.MeshStandardMaterial({ color: p.color });
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(p.radius, 32, 32), mat);
  mesh.name = p.name;
  mesh.userData = { type: p.type, desc: p.desc };
  orbit.add(mesh);
  mesh.position.x = p.distance;

  // 轨道线
  scene.add(createOrbitLine(p.distance));

  allPlanets.push({ ...p, orbit, mesh });
});

// 月球（绕地球）
const earthData = allPlanets.find((p) => p.name === "地球");
const moon = new THREE.Mesh(
  new THREE.SphereGeometry(0.27, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xcccccc }),
);
moon.name = "月球";
moon.userData = { type: "卫星", desc: "地球唯一的天然卫星，潮汐的制造者" };
earthData.mesh.add(moon);
moon.position.x = 1.5;

// ========== 练习 2：外行星 + 土星环 + 小行星带 + 轨道线 ==========

const outerPlanets = [
  { name: "木星", radius: 2.2, distance: 22, speed: 0.25, color: 0xddaa77, type: "外行星", desc: "太阳系最大的行星，大红斑风暴已持续数百年" },
  { name: "土星", radius: 1.8, distance: 30, speed: 0.18, color: 0xeedd99, type: "外行星", desc: "以壮观的环系统闻名，密度小于水" },
  { name: "天王星", radius: 1.5, distance: 38, speed: 0.13, color: 0x88ccdd, type: "外行星", desc: "侧躺着旋转的冰巨星，轴倾斜约 98°" },
  { name: "海王星", radius: 1.4, distance: 45, speed: 0.1, color: 0x4466ff, type: "外行星", desc: "太阳系最远的行星，风速可达 2100 km/h" },
];

outerPlanets.forEach((p) => {
  const orbit = new THREE.Group();
  scene.add(orbit);

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(p.radius, 32, 32),
    new THREE.MeshStandardMaterial({ color: p.color }),
  );
  mesh.name = p.name;
  mesh.userData = { type: p.type, desc: p.desc };
  orbit.add(mesh);
  mesh.position.x = p.distance;

  // 土星环
  if (p.name === "土星") {
    const ringGeo = new THREE.RingGeometry(p.radius * 1.4, p.radius * 2.2, 64);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xccbb88,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2 + 0.4;
    mesh.add(ring);
  }

  // 轨道线
  scene.add(createOrbitLine(p.distance));

  allPlanets.push({ ...p, orbit, mesh });
});

// 小行星带（火星和木星之间）
const asteroidCount = 2000;
const asteroidGeo = new THREE.SphereGeometry(0.08, 4, 4);
const asteroidMat = new THREE.MeshStandardMaterial({ color: 0x887766 });
const asteroidGroup = new THREE.Group();
scene.add(asteroidGroup);

for (let i = 0; i < asteroidCount; i++) {
  const asteroid = new THREE.Mesh(asteroidGeo, asteroidMat);
  const angle = Math.random() * Math.PI * 2;
  const radius = 17.5 + (Math.random() - 0.5) * 3;
  const y = (Math.random() - 0.5) * 1.5;
  asteroid.position.set(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
  asteroid.scale.setScalar(0.5 + Math.random() * 1.5);
  asteroid.userData = { orbitRadius: radius, orbitAngle: angle, orbitSpeed: 0.05 + Math.random() * 0.1, yBase: y };
  asteroidGroup.add(asteroid);
}

// ========== 练习 3：星空背景 + 点击信息面板 ==========

// 星空背景
const starsCount = 3000;
const starsGeo = new THREE.BufferGeometry();
const starsPositions = new Float32Array(starsCount * 3);
for (let i = 0; i < starsCount; i++) {
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  const r = 500 + Math.random() * 500;
  starsPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  starsPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  starsPositions[i * 3 + 2] = r * Math.cos(phi);
}
starsGeo.setAttribute("position", new THREE.BufferAttribute(starsPositions, 3));
const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.8, sizeAttenuation: true });
const stars = new THREE.Points(starsGeo, starsMat);
scene.add(stars);

// 点击行星显示信息
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();
const infoPanel = document.getElementById("info-panel");
const infoName = document.getElementById("info-name");
const infoType = document.getElementById("info-type");
const infoDesc = document.getElementById("info-desc");

window.addEventListener("click", (event) => {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);
  const clickableObjects = allPlanets.map((p) => p.mesh).concat([sun, moon]);
  const intersects = raycaster.intersectObjects(clickableObjects);

  if (intersects.length > 0) {
    const obj = intersects[0].object;
    infoName.textContent = obj.name || "未知";
    infoType.textContent = obj.userData.type || "";
    infoDesc.textContent = obj.userData.desc || "";
    infoPanel.style.display = "block";
  } else {
    infoPanel.style.display = "none";
  }
});

// ========== 辅助函数 ==========

function createOrbitLine(radius) {
  const points = [];
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.3 });
  return new THREE.LineLoop(geometry, material);
}

function createEarthTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  // 海洋
  ctx.fillStyle = "#2244aa";
  ctx.fillRect(0, 0, 512, 256);

  // 大陆
  ctx.fillStyle = "#228833";
  for (let i = 0; i < 25; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 256, 15 + Math.random() * 50, 0, Math.PI * 2);
    ctx.fill();
  }

  // 极地冰盖
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, 512, 30);
  ctx.fillRect(0, 226, 512, 30);

  // 云层
  ctx.fillStyle = "rgba(255, 255, 255, 0.15)";
  for (let i = 0; i < 30; i++) {
    ctx.beginPath();
    ctx.arc(Math.random() * 512, Math.random() * 256, 10 + Math.random() * 30, 0, Math.PI * 2);
    ctx.fill();
  }

  return new THREE.CanvasTexture(canvas);
}

// ========== 动画循环 ==========
let lastTime = performance.now();

function animate() {
  requestAnimationFrame(animate);

  const now = performance.now();
  const dt = (now - lastTime) * 0.001 * timeScale;
  lastTime = now;

  controls.update();

  // 太阳自转
  sun.rotation.y += 0.002 * timeScale;

  // 行星公转 + 自转
  allPlanets.forEach((p) => {
    p.orbit.rotation.y += p.speed * 0.005 * timeScale;
    p.mesh.rotation.y += 0.01 * timeScale;
  });

  // 月球公转
  moon.position.x = Math.cos(Date.now() * 0.002 * timeScale) * 1.5;
  moon.position.z = Math.sin(Date.now() * 0.002 * timeScale) * 1.5;

  // 小行星带旋转
  asteroidGroup.rotation.y += 0.03 * timeScale;
  asteroidGroup.children.forEach((a) => {
    a.userData.orbitAngle += a.userData.orbitSpeed * 0.001 * timeScale;
    a.position.x = Math.cos(a.userData.orbitAngle) * a.userData.orbitRadius;
    a.position.z = Math.sin(a.userData.orbitAngle) * a.userData.orbitRadius;
  });

  // 星空缓慢旋转
  stars.rotation.y += 0.0001 * timeScale;

  renderer.render(scene, camera);
}
animate();

// ========== 响应窗口大小变化 ==========
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
