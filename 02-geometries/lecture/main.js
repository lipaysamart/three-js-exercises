import * as THREE from "three";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

// ========== 练习 1：5 种几何体排成一排 ==========
const geometries = [
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.SphereGeometry(0.6, 32, 32),
  new THREE.CylinderGeometry(0.5, 0.5, 1, 32),
  new THREE.ConeGeometry(0.6, 1, 32),
  new THREE.TorusGeometry(0.5, 0.2, 16, 100),
];
const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff];

const meshes = [];

geometries.forEach((geo, i) => {
  const material = new THREE.MeshBasicMaterial({ color: colors[i] });
  const mesh = new THREE.Mesh(geo, material);
  mesh.position.x = (i - 2) * 2;
  scene.add(mesh);
  meshes.push(mesh);

  // ========== 练习 3：线框叠加 ==========
  const wireframe = new THREE.WireframeGeometry(geo);
  const line = new THREE.LineSegments(
    wireframe,
    new THREE.LineBasicMaterial({ color: 0xffffff })
  );
  mesh.add(line);
});

// ========== 练习 2：BufferGeometry 三角形 ==========
const triangleGeometry = new THREE.BufferGeometry();
const vertices = new Float32Array([
   0.0,  1.0, 0,   // 顶点 1（上）
  -0.866, -0.5, 0,   // 顶点 2（左下）
   0.866, -0.5, 0,   // 顶点 3（右下）
]);
triangleGeometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
const triangleMaterial = new THREE.MeshBasicMaterial({
  color: 0xffffff,
  side: THREE.DoubleSide,
});
const triangle = new THREE.Mesh(triangleGeometry, triangleMaterial);
triangle.position.set(0, -2, 0);
scene.add(triangle);

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  meshes.forEach((mesh) => {
    mesh.rotation.x += 0.01;
    mesh.rotation.y += 0.01;
  });

  triangle.rotation.z += 0.01;

  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
