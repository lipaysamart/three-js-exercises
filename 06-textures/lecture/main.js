import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(0, 3, 6);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 1, 0);

// ========== 环境贴图 ==========
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;

// ========== 灯光 ==========
scene.add(new THREE.AmbientLight(0xffffff, 0.3));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// ========== 练习 1：贴图立方体 ==========
const textureLoader = new THREE.TextureLoader();
const crateTexture = textureLoader.load(
  "https://threejs.org/examples/textures/crate.gif",
);
crateTexture.colorSpace = THREE.SRGBColorSpace;
crateTexture.wrapS = THREE.RepeatWrapping;
crateTexture.wrapT = THREE.RepeatWrapping;
crateTexture.repeat.set(1, 1);

const crateGeometry = new THREE.BoxGeometry(1.5, 1.5, 1.5);
const crateMaterial = new THREE.MeshStandardMaterial({ map: crateTexture });
const crate = new THREE.Mesh(crateGeometry, crateMaterial);
crate.position.set(-2, 1, 0);
scene.add(crate);

// ========== 练习 2：棋盘地面 ==========
const canvasSize = 512;
const canvas = document.createElement("canvas");
canvas.width = canvasSize;
canvas.height = canvasSize;
const ctx = canvas.getContext("2d");

const squares = 8;
const sqSize = canvasSize / squares;
for (let i = 0; i < squares; i++) {
  for (let j = 0; j < squares; j++) {
    ctx.fillStyle = (i + j) % 2 === 0 ? "#ffffff" : "#222222";
    ctx.fillRect(i * sqSize, j * sqSize, sqSize, sqSize);
  }
}

const checkerTexture = new THREE.CanvasTexture(canvas);
checkerTexture.wrapS = THREE.RepeatWrapping;
checkerTexture.wrapT = THREE.RepeatWrapping;
checkerTexture.repeat.set(4, 4);
checkerTexture.colorSpace = THREE.SRGBColorSpace;

const groundGeometry = new THREE.PlaneGeometry(10, 10);
const groundMaterial = new THREE.MeshStandardMaterial({
  map: checkerTexture,
  roughness: 0.8,
});
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// ========== 练习 3：反射金属球 ==========
const sphereGeometry = new THREE.SphereGeometry(1, 64, 64);
const sphereMaterial = new THREE.MeshStandardMaterial({
  metalness: 1,
  roughness: 0,
});
const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
sphere.position.set(2, 1, 0);
scene.add(sphere);

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  crate.rotation.y += 0.005;
  sphere.rotation.y += 0.005;

  controls.update();
  renderer.render(scene, camera);
}
animate();

// ========== 响应窗口大小变化 ==========
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
