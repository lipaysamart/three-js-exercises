import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(6, 4, 10);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0, 0);

// 灯光 —— 受光照影响的材质需要灯光才能显示
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// ========== 练习 1：材质对比墙 ==========
const sphereGeo = new THREE.SphereGeometry(0.7, 32, 32);

const materials = [
  { mat: new THREE.MeshBasicMaterial({ color: 0xff0000 }), label: "Basic" },
  { mat: new THREE.MeshLambertMaterial({ color: 0x00ff00 }), label: "Lambert" },
  { mat: new THREE.MeshPhongMaterial({ color: 0x0000ff, shininess: 100 }), label: "Phong" },
  { mat: new THREE.MeshStandardMaterial({ color: 0xffff00, roughness: 0.2, metalness: 0.8 }), label: "Standard" },
  { mat: new THREE.MeshPhysicalMaterial({ color: 0xff00ff, clearcoat: 1.0 }), label: "Physical" },
];

materials.forEach((item, i) => {
  const sphere = new THREE.Mesh(sphereGeo, item.mat);
  sphere.position.set((i - 2) * 1.8, 2.5, 0);
  scene.add(sphere);
});

// ========== 练习 2：5×5 metalness × roughness 矩阵 ==========
for (let i = 0; i < 5; i++) {
  for (let j = 0; j < 5; j++) {
    const metalness = i / 4;
    const roughness = j / 4;
    const mat = new THREE.MeshStandardMaterial({
      color: 0xcccccc,
      metalness,
      roughness,
    });
    const sphere = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 32), mat);
    sphere.position.set((i - 2) * 1.5, (j - 2) * 1.5 - 1.5, 0);
    scene.add(sphere);
  }
}

// ========== 练习 3：线框叠加 + 双面渲染 ==========
// 线框版本（白色骨架）
const wireMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
const wireTorus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.2, 64, 16), wireMat);
wireTorus.position.set(5, 2.5, 0);
scene.add(wireTorus);

// 半透明实体叠加在线框上
const solidMat = new THREE.MeshStandardMaterial({
  color: 0xff4400,
  transparent: true,
  opacity: 0.5,
  side: THREE.DoubleSide,
});
const solidTorus = new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.2, 64, 16), solidMat);
solidTorus.position.set(5, 2.5, 0);
scene.add(solidTorus);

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
