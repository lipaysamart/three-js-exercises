import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(5, 5, 10);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
// TODO: 练习 —— 开启阴影
// renderer.shadowMap.enabled = true;
// renderer.shadowMap.type = THREE.PCFSoftShadowMap;
document.body.appendChild(renderer.domElement);

// 地面
const planeGeo = new THREE.PlaneGeometry(20, 20);
const planeMat = new THREE.MeshStandardMaterial({ color: 0x444444 });
const plane = new THREE.Mesh(planeGeo, planeMat);
plane.rotation.x = -Math.PI / 2;
// TODO: 练习 —— 让地面接收阴影
// plane.receiveShadow = true;
scene.add(plane);

// 立方体和球体
const box = new THREE.Mesh(
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.MeshStandardMaterial({ color: 0xff5555 })
);
box.position.set(-1, 0.5, 0);
// TODO: 练习 —— 让物体投射阴影
// box.castShadow = true;
scene.add(box);

const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(0.6, 32, 32),
  new THREE.MeshStandardMaterial({ color: 0x5555ff })
);
sphere.position.set(1, 0.6, 0);
// TODO: 练习 —— 让物体投射阴影
// sphere.castShadow = true;
scene.add(sphere);

// TODO: 练习 1 —— 添加 DirectionalLight 并开启阴影
// TODO: 练习 2 —— 添加多个 SpotLight 形成 RGB 效果
// TODO: 练习 3 —— 鼠标跟随手电筒

function animate() {
  requestAnimationFrame(animate);
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
