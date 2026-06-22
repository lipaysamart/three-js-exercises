import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { Stats } from "three/addons/libs/stats.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(30, 30, 80);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);

// 性能监控
const stats = new Stats();
document.body.appendChild(stats.dom);

// 灯光
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(50, 80, 50);
scene.add(dirLight);

// ====================================================================
// 练习 1：5000 个独立 Mesh（左侧，FPS 会很低）
// ====================================================================
const individualMeshes = [];
const boxGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
const boxMat = new THREE.MeshStandardMaterial({ color: 0x44aa88 });
const spread = 20;

for (let i = 0; i < 5000; i++) {
  const m = new THREE.Mesh(boxGeo, boxMat);
  m.position.set(
    -30 + (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * spread,
  );
  m.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  scene.add(m);
  individualMeshes.push(m);
}

// 左侧区域标记（透明平面）
const leftMarker = new THREE.Mesh(
  new THREE.PlaneGeometry(spread, spread),
  new THREE.MeshBasicMaterial({ color: 0xff4444, transparent: true, opacity: 0.15, side: THREE.DoubleSide }),
);
leftMarker.position.set(-30, 0, 0);
scene.add(leftMarker);

// ====================================================================
// 练习 1 & 2：5000 个 InstancedMesh（右侧，FPS 高很多）
// ====================================================================
const instanceCount = 5000;
const instGeo = new THREE.BoxGeometry(0.8, 0.8, 0.8);
const instMat = new THREE.MeshStandardMaterial();
const instancedMesh = new THREE.InstancedMesh(instGeo, instMat, instanceCount);

const dummy = new THREE.Object3D();
const colors = [];

for (let i = 0; i < instanceCount; i++) {
  dummy.position.set(
    30 + (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * spread,
    (Math.random() - 0.5) * spread,
  );
  dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  dummy.updateMatrix();
  instancedMesh.setMatrixAt(i, dummy.matrix);

  // 练习 2：每个实例独立颜色
  const color = new THREE.Color().setHSL(Math.random(), 0.8, 0.5 + Math.random() * 0.3);
  colors.push(color);
  instancedMesh.setColorAt(i, color);
}
instancedMesh.instanceColor.needsUpdate = true;
scene.add(instancedMesh);

// 右侧区域标记（透明平面）
const rightMarker = new THREE.Mesh(
  new THREE.PlaneGeometry(spread, spread),
  new THREE.MeshBasicMaterial({ color: 0x44ff44, transparent: true, opacity: 0.15, side: THREE.DoubleSide }),
);
rightMarker.position.set(30, 0, 0);
scene.add(rightMarker);

// ====================================================================
// 练习 3：LOD 对象（中间前方）
// ====================================================================
const lod = new THREE.LOD();
const lodMat = new THREE.MeshStandardMaterial({ color: 0xffaa44, wireframe: false });

// 高模（近距离 0-10 单位）
const highDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 4), lodMat);
lod.addLevel(highDetail, 0);

// 中模（中距离 10-30 单位）
const midDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 2), lodMat);
lod.addLevel(midDetail, 15);

// 低模（远距离 30+ 单位）
const lowDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(2, 0), lodMat);
lod.addLevel(lowDetail, 35);

lod.position.set(0, 0, -30);
scene.add(lod);

// LOD 说明标签（小平面）
const lodLabelGeo = new THREE.PlaneGeometry(8, 2);
const lodLabelCanvas = document.createElement("canvas");
lodLabelCanvas.width = 256;
lodLabelCanvas.height = 64;
const ctx = lodLabelCanvas.getContext("2d");
ctx.fillStyle = "#ffffff";
ctx.font = "bold 28px sans-serif";
ctx.textAlign = "center";
ctx.fillText("LOD — 滚轮拉近/拉远", 128, 40);
const lodLabelTex = new THREE.CanvasTexture(lodLabelCanvas);
const lodLabel = new THREE.Mesh(
  lodLabelGeo,
  new THREE.MeshBasicMaterial({ map: lodLabelTex, transparent: true, side: THREE.DoubleSide }),
);
lodLabel.position.set(0, 8, -30);
scene.add(lodLabel);

// ====================================================================
// 动画循环
// ====================================================================
function animate() {
  requestAnimationFrame(animate);
  controls.update();
  stats.update();

  // 练习 1：独立 Mesh 旋转（非常消耗性能的写法，正好演示对比）
  for (let i = 0; i < individualMeshes.length; i++) {
    individualMeshes[i].rotation.x += 0.01;
    individualMeshes[i].rotation.y += 0.01;
  }

  // 练习 2：InstancedMesh 动画 — 每 60 帧更新一次矩阵（模拟独立旋转）
  // 实际项目里用 onBeforeRender 做 per-instance 动画更高效，
  // 这里保持可读性，每帧更新所有矩阵
  for (let i = 0; i < instanceCount; i++) {
    instancedMesh.getMatrixAt(i, dummy.matrix);
    dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);
    dummy.rotation.x += 0.01;
    dummy.rotation.y += 0.01;
    dummy.updateMatrix();
    instancedMesh.setMatrixAt(i, dummy.matrix);
  }
  instancedMesh.instanceMatrix.needsUpdate = true;

  // 练习 3：LOD 物体自转
  highDetail.rotation.y += 0.005;
  midDetail.rotation.y += 0.005;
  lowDetail.rotation.y += 0.005;

  renderer.render(scene, camera);
}
animate();

// ====================================================================
// 响应窗口大小变化
// ====================================================================
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
