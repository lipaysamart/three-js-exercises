import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// TODO: 练习 1 —— 创建 5 种几何体，排成一排
// const geometries = [...];
// const colors = [...];

// TODO: 练习 2 —— 用 BufferGeometry 创建一个三角形
// const triangleGeometry = new THREE.BufferGeometry();
// const vertices = new Float32Array([...]);
// triangleGeometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
// scene.add(new THREE.Mesh(triangleGeometry, new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })));

// TODO: 练习 3 —— 为每个几何体添加线框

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
