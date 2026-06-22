import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 8, 18);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

scene.add(new THREE.AxesHelper(3));
scene.add(new THREE.GridHelper(20, 20, 0x444444, 0x222222));

// ========== 练习 1：太阳系雏形 ==========
const sun = new THREE.Mesh(
  new THREE.SphereGeometry(1, 32, 32),
  new THREE.MeshBasicMaterial({ color: 0xffff00 }),
);
scene.add(sun);

const earthOrbit = new THREE.Group();
scene.add(earthOrbit);

const earth = new THREE.Mesh(
  new THREE.SphereGeometry(0.4, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0x2233ff }),
);
earthOrbit.add(earth);
earth.position.x = 4;

const moon = new THREE.Mesh(
  new THREE.SphereGeometry(0.15, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0xcccccc }),
);
earth.add(moon);
moon.position.x = 0.8;

// ========== 练习 2：三层机械臂 ==========
const baseGroup = new THREE.Group();
baseGroup.position.set(-6, 0, 0);
scene.add(baseGroup);

const base = new THREE.Mesh(
  new THREE.CylinderGeometry(0.5, 0.7, 0.5, 32),
  new THREE.MeshStandardMaterial({ color: 0x888888 }),
);
base.position.y = 0.25;
baseGroup.add(base);

const arm1Pivot = new THREE.Group();
arm1Pivot.position.y = 0.5;
baseGroup.add(arm1Pivot);

const arm1 = new THREE.Mesh(
  new THREE.BoxGeometry(0.3, 2, 0.3),
  new THREE.MeshStandardMaterial({ color: 0xcc4444 }),
);
arm1.position.y = 1;
arm1Pivot.add(arm1);

const arm2Pivot = new THREE.Group();
arm2Pivot.position.y = 2;
arm1Pivot.add(arm2Pivot);

const arm2 = new THREE.Mesh(
  new THREE.BoxGeometry(0.25, 1.5, 0.25),
  new THREE.MeshStandardMaterial({ color: 0x44cc44 }),
);
arm2.position.y = 0.75;
arm2Pivot.add(arm2);

const clawPivot = new THREE.Group();
clawPivot.position.y = 1.5;
arm2Pivot.add(clawPivot);

const clawLeft = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.4, 0.08),
  new THREE.MeshStandardMaterial({ color: 0xcccc44 }),
);
clawLeft.position.set(-0.15, 0.2, 0);
clawPivot.add(clawLeft);

const clawRight = new THREE.Mesh(
  new THREE.BoxGeometry(0.08, 0.4, 0.08),
  new THREE.MeshStandardMaterial({ color: 0xcccc44 }),
);
clawRight.position.set(0.15, 0.2, 0);
clawPivot.add(clawRight);

// ========== 练习 3：创建花并复制 5 朵 ==========
function createFlower() {
  const flower = new THREE.Group();

  const stem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.05, 0.08, 1.5, 8),
    new THREE.MeshStandardMaterial({ color: 0x228822 }),
  );
  stem.position.y = 0.75;
  flower.add(stem);

  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.15, 16, 16),
    new THREE.MeshStandardMaterial({ color: 0xffdd00 }),
  );
  center.position.y = 1.5;
  flower.add(center);

  const petalCount = 6;
  for (let i = 0; i < petalCount; i++) {
    const angle = (i / petalCount) * Math.PI * 2;
    const petal = new THREE.Mesh(
      new THREE.SphereGeometry(0.12, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0xff6688 }),
    );
    petal.position.set(Math.cos(angle) * 0.22, 1.5, Math.sin(angle) * 0.22);
    flower.add(petal);
  }

  return flower;
}

const flowerPositions = [
  { x: 4, z: 4, scale: 0.8 },
  { x: 6, z: 2, scale: 1.0 },
  { x: 5, z: -3, scale: 0.6 },
  { x: 7, z: -1, scale: 0.9 },
  { x: 3, z: -4, scale: 0.7 },
];

flowerPositions.forEach(({ x, z, scale }) => {
  const f = createFlower();
  f.position.set(x, 0, z);
  f.scale.setScalar(scale);
  f.rotation.y = Math.random() * Math.PI * 2;
  scene.add(f);
});

// 光照
scene.add(new THREE.AmbientLight(0x444444));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
scene.add(dirLight);

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  // 太阳系
  sun.rotation.y += 0.005;
  earthOrbit.rotation.y += 0.01;
  earth.rotation.y += 0.02;

  // 机械臂
  const t = Date.now() * 0.001;
  baseGroup.rotation.y = Math.sin(t * 0.5) * 0.8;
  arm1Pivot.rotation.z = Math.sin(t * 0.8) * 0.6 + 0.3;
  arm2Pivot.rotation.z = Math.sin(t * 1.2) * 0.5 + 0.2;
  clawPivot.rotation.z = Math.sin(t * 1.5) * 0.3;
  clawLeft.rotation.z = Math.sin(t * 2) * 0.2 - 0.3;
  clawRight.rotation.z = -Math.sin(t * 2) * 0.2 + 0.3;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
