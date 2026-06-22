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

// 灯光
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 7);
scene.add(dirLight);

// 参考物体
const box = new THREE.Mesh(new THREE.BoxGeometry(2, 2, 2), new THREE.MeshStandardMaterial({ color: 0x44aa88 }));
box.position.y = 1;
scene.add(box);

const plane = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ color: 0x333333 }));
plane.rotation.x = -Math.PI / 2;
scene.add(plane);

// 练习 1：OrbitControls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// 练习 2：限制视角范围
controls.minDistance = 2;
controls.maxDistance = 20;
controls.maxPolarAngle = Math.PI / 2 - 0.05;
controls.minAzimuthAngle = -Math.PI / 3;
controls.maxAzimuthAngle = Math.PI / 3;

// 练习 3：按空格切换自动巡游
let autoMode = false;

window.addEventListener("keydown", (e) => {
  if (e.code === "Space") {
    e.preventDefault();
    autoMode = !autoMode;
    controls.enabled = !autoMode;
  }
});

function animate() {
  requestAnimationFrame(animate);

  if (autoMode) {
    const time = Date.now() * 0.0005;
    camera.position.x = Math.cos(time) * 10;
    camera.position.z = Math.sin(time) * 10;
    camera.position.y = 4 + Math.sin(time * 0.7) * 2;
    camera.lookAt(0, 1, 0);
  } else {
    controls.update();
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
