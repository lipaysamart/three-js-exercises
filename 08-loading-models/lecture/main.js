import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

// ========== 场景初始化 ==========
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e);

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);
camera.position.set(1, 1.2, 2);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.target.set(0, 0.8, 0);
controls.update();

// ========== 灯光 ==========
scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
dirLight.castShadow = true;
scene.add(dirLight);

// 环境贴图增强 PBR 材质反射
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new THREE.Scene()).texture;

// ========== 地面（接收阴影，让模型有落脚感） ==========
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  new THREE.MeshStandardMaterial({ color: 0x333333, roughness: 0.8 }),
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1;
floor.receiveShadow = true;
scene.add(floor);

// ========== 练习 1 + 2：加载 GLTF 模型 + 进度条 ==========
const progressEl = document.getElementById("progress");
const progressBar = document.getElementById("progress-bar");
const progressText = document.getElementById("progress-text");

const loader = new GLTFLoader();

let mixer = null;
const actions = {};
const clock = new THREE.Clock();

loader.load(
  // 练习 1 — 加载带动画的 GLB 模型
  "https://threejs.org/examples/models/gltf/RobotExpressive/RobotExpressive.glb",

  // onLoad 回调
  (gltf) => {
    const model = gltf.scene;
    model.position.set(0, -1, 0);
    model.scale.set(0.5, 0.5, 0.5);

    // 遍历子对象，开启阴影
    model.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });

    scene.add(model);

    // 隐藏进度条
    progressEl.classList.add("hidden");
    progressText.classList.add("hidden");

    // 练习 3 — 动画混合器
    mixer = new THREE.AnimationMixer(model);

    const clipSelect = document.getElementById("clip-select");
    gltf.animations.forEach((clip) => {
      const action = mixer.clipAction(clip);
      actions[clip.name] = action;

      const option = document.createElement("option");
      option.value = clip.name;
      option.textContent = clip.name;
      clipSelect.appendChild(option);
    });

    // 默认播放第一个动画
    if (gltf.animations.length > 0) {
      clipSelect.value = gltf.animations[0].name;
      actions[gltf.animations[0].name].play();
    }

    console.log("模型加载完成，动画片段：", gltf.animations.map((c) => c.name));
  },

  // 练习 2 — onProgress 更新进度条
  (progress) => {
    const percent = Math.round((progress.loaded / progress.total) * 100);
    progressBar.style.width = percent + "%";
    progressText.textContent = `加载中 ${percent}%`;
  },

  // onError 回调
  (error) => {
    console.error("模型加载失败：", error);
    progressText.textContent = "加载失败，请检查网络连接";
  },
);

// ========== 练习 3 — 播放/暂停按钮 ==========
let isPlaying = true;
const btnPlay = document.getElementById("btn-play");

btnPlay.addEventListener("click", () => {
  isPlaying = !isPlaying;
  btnPlay.textContent = isPlaying ? "暂停" : "播放";
  btnPlay.classList.toggle("active", !isPlaying);

  Object.values(actions).forEach((action) => {
    action.paused = !isPlaying;
  });
});

// ========== 练习 3 — 动画片段切换 ==========
const clipSelect = document.getElementById("clip-select");
clipSelect.addEventListener("change", (e) => {
  const selectedName = e.target.value;

  // 停止当前动画，播放选中的动画
  Object.entries(actions).forEach(([name, action]) => {
    if (name === selectedName) {
      action.reset().play();
      action.paused = !isPlaying;
    } else {
      action.stop();
    }
  });
});

// ========== 练习 3 — 速度调节 ==========
const speedSlider = document.getElementById("speed-slider");
const speedLabel = document.getElementById("speed-label");

speedSlider.addEventListener("input", (e) => {
  const speed = parseFloat(e.target.value);
  speedLabel.textContent = speed + "x";

  Object.values(actions).forEach((action) => {
    action.timeScale = speed;
  });
});

// ========== 动画循环 ==========
function animate() {
  requestAnimationFrame(animate);

  const delta = clock.getDelta();
  if (mixer) {
    mixer.update(delta);
  }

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
