import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.z = 15;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// ==========================================
// 练习 1：星空 — 5000 颗星星
// ==========================================
const starCount = 5000;
const starPositions = new Float32Array(starCount * 3);
const starSizes = new Float32Array(starCount);

for (let i = 0; i < starCount; i++) {
  // 球壳分布：均匀分布在半径 20~50 的球壳中
  const radius = 20 + Math.random() * 30;
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);

  starPositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
  starPositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
  starPositions[i * 3 + 2] = radius * Math.cos(phi);

  // 随机大小，模拟亮暗差异
  starSizes[i] = Math.random() * 0.15 + 0.05;
}

const starGeo = new THREE.BufferGeometry();
starGeo.setAttribute("position", new THREE.BufferAttribute(starPositions, 3));
starGeo.setAttribute("size", new THREE.BufferAttribute(starSizes, 1));

// 用 canvas 画圆形纹理，让粒子边缘柔和
const starCanvas = document.createElement("canvas");
starCanvas.width = 32;
starCanvas.height = 32;
const ctx = starCanvas.getContext("2d");
const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
gradient.addColorStop(0, "rgba(255,255,255,1)");
gradient.addColorStop(0.2, "rgba(255,255,255,0.8)");
gradient.addColorStop(0.5, "rgba(255,255,255,0.3)");
gradient.addColorStop(1, "rgba(255,255,255,0)");
ctx.fillStyle = gradient;
ctx.fillRect(0, 0, 32, 32);
const starTexture = new THREE.CanvasTexture(starCanvas);

const starMat = new THREE.PointsMaterial({
  size: 0.3,
  map: starTexture,
  transparent: true,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  sizeAttenuation: true,
});

const stars = new THREE.Points(starGeo, starMat);
scene.add(stars);

// ==========================================
// 练习 2：下雪效果
// ==========================================
const snowCount = 1000;
const snowPositions = new Float32Array(snowCount * 3);
// 每个雪花的独立相位偏移，用于 sin 摆动
const snowOffsets = new Float32Array(snowCount);

// 定义雪的分布范围
const snowSpread = 30; // 水平范围
const snowHeight = 15; // 最高到最低的高度

for (let i = 0; i < snowCount; i++) {
  snowPositions[i * 3] = (Math.random() - 0.5) * snowSpread;
  snowPositions[i * 3 + 1] = Math.random() * snowHeight * 2 - snowHeight;
  snowPositions[i * 3 + 2] = (Math.random() - 0.5) * 10;
  snowOffsets[i] = Math.random() * 100;
}

const snowGeo = new THREE.BufferGeometry();
snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPositions, 3));

const snowMat = new THREE.PointsMaterial({
  size: 0.2,
  map: starTexture,
  transparent: true,
  opacity: 0.8,
  blending: THREE.AdditiveBlending,
  depthWrite: false,
  sizeAttenuation: true,
});

const snow = new THREE.Points(snowGeo, snowMat);
scene.add(snow);

// ==========================================
// 练习 3：烟花系统
// ==========================================
const fireworks = [];

function launchFirework(targetX, targetY) {
  // 将屏幕坐标转为 3D 射线
  const ndc = new THREE.Vector2(
    (targetX / window.innerWidth) * 2 - 1,
    -(targetY / window.innerHeight) * 2 + 1,
  );

  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(ndc, camera);

  // 在相机前方固定距离处爆炸
  const origin = raycaster.ray.origin.clone();
  const direction = raycaster.ray.direction.clone();
  const burstCenter = origin.add(direction.multiplyScalar(15));

  const particleCount = 200;
  const positions = new Float32Array(particleCount * 3);
  const colors = new Float32Array(particleCount * 3);
  const velocities = [];

  // 随机烟花颜色
  const hue = Math.random();
  const baseColor = new THREE.Color().setHSL(hue, 1, 0.6);

  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = burstCenter.x;
    positions[i * 3 + 1] = burstCenter.y;
    positions[i * 3 + 2] = burstCenter.z;

    // 颜色在基准色附近变化
    const c = baseColor.clone();
    c.offsetHSL(0, 0, (Math.random() - 0.5) * 0.4);
    colors[i * 3] = c.r;
    colors[i * 3 + 1] = c.g;
    colors[i * 3 + 2] = c.b;

    // 球面随机方向的速度
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    const speed = 0.03 + Math.random() * 0.07;
    velocities.push({
      x: Math.sin(phi) * Math.cos(theta) * speed,
      y: Math.sin(phi) * Math.sin(theta) * speed,
      z: Math.cos(phi) * speed,
    });
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

  const mat = new THREE.PointsMaterial({
    size: 0.15,
    map: starTexture,
    vertexColors: true,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const particles = new THREE.Points(geo, mat);
  scene.add(particles);

  fireworks.push({
    points: particles,
    velocities: velocities,
    life: 1.0, // 从 1 衰减到 0
  });
}

// 点击事件
window.addEventListener("click", (e) => {
  launchFirework(e.clientX, e.clientY);
});

// ==========================================
// 动画循环
// ==========================================
const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);

  const time = Date.now() * 0.001;

  // --- 星空缓慢旋转 ---
  stars.rotation.y += 0.0002;
  stars.rotation.x += 0.0001;

  // --- 下雪动画 ---
  const snowPos = snow.geometry.attributes.position.array;
  const fallSpeed = 0.02;

  for (let i = 0; i < snowCount; i++) {
    // 下落
    snowPos[i * 3 + 1] -= fallSpeed;

    // 左右摆动（风的效果）
    snowPos[i * 3] += Math.sin(time * 2 + snowOffsets[i]) * 0.005;

    // 落到底部后回到顶部
    if (snowPos[i * 3 + 1] < -snowHeight) {
      snowPos[i * 3 + 1] = snowHeight;
      snowPos[i * 3] = (Math.random() - 0.5) * snowSpread;
    }
  }
  snow.geometry.attributes.position.needsUpdate = true;

  // --- 烟花更新 ---
  const delta = Math.min(clock.getDelta(), 0.05);
  const gravity = 0.0002;

  for (let f = fireworks.length - 1; f >= 0; f--) {
    const fw = fireworks[f];
    fw.life -= delta * 0.8;

    const pos = fw.points.geometry.attributes.position.array;
    const particleCount = pos.length / 3;

    for (let i = 0; i < particleCount; i++) {
      const v = fw.velocities[i];
      // 重力影响
      v.y -= gravity;
      pos[i * 3] += v.x;
      pos[i * 3 + 1] += v.y;
      pos[i * 3 + 2] += v.z;
    }

    fw.points.geometry.attributes.position.needsUpdate = true;

    // 淡化并移除已消失的烟花
    fw.points.material.opacity = fw.life;

    if (fw.life <= 0) {
      scene.remove(fw.points);
      fw.points.geometry.dispose();
      fw.points.material.dispose();
      fireworks.splice(f, 1);
    }
  }

  renderer.render(scene, camera);
}
animate();

// ==========================================
// 响应窗口大小变化
// ==========================================
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
