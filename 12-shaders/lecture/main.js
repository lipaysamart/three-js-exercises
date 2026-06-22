import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(0, 3, 8);
camera.lookAt(0, 0, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;

// ============================================================
// 练习 1：红蓝渐变平面
// ============================================================
const gradientUniforms = {
  uTime: { value: 0 },
};

const gradientVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const gradientFragment = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vec3 color = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vUv.x);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const gradientMaterial = new THREE.ShaderMaterial({
  uniforms: gradientUniforms,
  vertexShader: gradientVertex,
  fragmentShader: gradientFragment,
});

const gradientPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3, 3),
  gradientMaterial,
);
gradientPlane.position.set(-4, 1.5, 0);
scene.add(gradientPlane);

// ============================================================
// 练习 2：波浪起伏平面
// ============================================================
const waveUniforms = {
  uTime: { value: 0 },
};

const waveVertex = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z = sin(pos.x * 2.0 + uTime) * cos(pos.y * 2.0 + uTime) * 0.5;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const waveFragment = /* glsl */ `
  varying vec2 vUv;

  void main() {
    // 颜色随高度变化：低谷蓝色，高峰橙色
    vec3 color = mix(vec3(0.2, 0.3, 1.0), vec3(1.0, 0.6, 0.1), vUv.x);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const waveMaterial = new THREE.ShaderMaterial({
  uniforms: waveUniforms,
  vertexShader: waveVertex,
  fragmentShader: waveFragment,
  wireframe: false,
});

const wavePlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3, 3, 64, 64),
  waveMaterial,
);
wavePlane.position.set(0, 1.5, 0);
wavePlane.rotation.x = -0.3;
scene.add(wavePlane);

// ============================================================
// 练习 3：脉冲光环
// ============================================================
const pulseUniforms = {
  uTime: { value: 0 },
};

const pulseVertex = /* glsl */ `
  varying vec2 vUv;

  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const pulseFragment = /* glsl */ `
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float dist = distance(vUv, vec2(0.5));
    float pulse = sin(dist * 20.0 - uTime * 3.0);
    float ring = smoothstep(0.1, 0.0, abs(pulse - 0.5));
    vec3 color = vec3(0.2 + ring * 0.8, 0.5 + ring * 0.3, 1.0);
    gl_FragColor = vec4(color, 1.0);
  }
`;

const pulseMaterial = new THREE.ShaderMaterial({
  uniforms: pulseUniforms,
  vertexShader: pulseVertex,
  fragmentShader: pulseFragment,
});

const pulsePlane = new THREE.Mesh(
  new THREE.PlaneGeometry(3, 3),
  pulseMaterial,
);
pulsePlane.position.set(4, 1.5, 0);
scene.add(pulsePlane);

// ============================================================
// 动画循环
// ============================================================
function animate() {
  requestAnimationFrame(animate);

  const time = performance.now() * 0.001;

  gradientUniforms.uTime.value = time;
  waveUniforms.uTime.value = time;
  pulseUniforms.uTime.value = time;

  controls.update();
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
