# 08 - Loading Models

外部 3D 模型是复杂场景的基础。GLTF/GLB 是现代 Web 3D 的标准格式。

## 知识点

### 1. GLTF/GLB 格式

- **GLTF** (.gltf + .bin + 贴图)：文本格式，可读但文件多
- **GLB** (.glb)：二进制格式，单文件，推荐用于生产

优势：支持几何体、材质、动画、骨骼、层级，是 Three.js 官方推荐格式。

### 2. GLTFLoader

```js
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const loader = new GLTFLoader();
loader.load('model.glb', (gltf) => {
  const model = gltf.scene;
  scene.add(model);

  // 播放模型自带的动画
  const mixer = new THREE.AnimationMixer(model);
  gltf.animations.forEach((clip) => {
    mixer.clipAction(clip).play();
  });
});
```

### 3. 加载进度与错误处理

```js
loader.load(
  'model.glb',
  (gltf) => { scene.add(gltf.scene); },
  (progress) => {
    console.log(`${(progress.loaded / progress.total * 100).toFixed(0)}% loaded`);
  },
  (error) => { console.error('加载失败', error); }
);
```

### 4. Draco 压缩

Draco 压缩可以大幅减小 GLB 文件体积：

```js
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('https://cdn.jsdelivr.net/npm/three@0.184.0/examples/jsm/libs/draco/');

const loader = new GLTFLoader();
loader.setDRACOLoader(dracoLoader);
```

### 5. 调整加载的模型

```js
loader.load('model.glb', (gltf) => {
  const model = gltf.scene;
  model.scale.set(0.5, 0.5, 0.5);      // 缩放
  model.position.set(0, 0, 0);          // 位置
  model.rotation.y = Math.PI / 2;       // 旋转

  // 遍历所有子对象
  model.traverse((child) => {
    if (child.isMesh) {
      child.castShadow = true;
      child.receiveShadow = true;
    }
  });

  scene.add(model);
});
```

## 练习题

### 练习 1：加载官方示例模型

使用 Three.js 官方提供的 GLB 模型进行加载测试：

```
https://threejs.org/examples/models/gltf/DamagedHelmet/glTF/DamagedHelmet.gltf
```

加载后添加 `OrbitControls` 自由观察。

### 练习 2：加载进度条

在 HTML 中创建一个进度条元素，在模型加载过程中实时显示加载百分比。加载完成后隐藏进度条。

### 练习 3：动画播放控制

加载一个带动画的 GLB 模型（如官方示例中的 `Soldier.glb`），实现：
1. 播放/暂停按钮
2. 速度调节（0.5x、1x、2x）
3. 在多个动画片段之间切换

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
const loader = new GLTFLoader();
loader.load(
  'https://threejs.org/examples/models/gltf/DamagedHelmet/glTF/DamagedHelmet.gltf',
  (gltf) => {
    const model = gltf.scene;
    scene.add(model);
  }
);
```

**练习 2 提示：**
HTML 中加一个 div 作为进度条背景，内部一个 div 作为进度填充。在 `onProgress` 回调中更新宽度百分比。

**练习 3 提示：**
```js
const mixer = new THREE.AnimationMixer(model);
const actions = {};
gltf.animations.forEach((clip) => {
  actions[clip.name] = mixer.clipAction(clip);
});

// 播放特定动画
actions['Run'].play();

// 在 animate 中更新
mixer.update(deltaTime);
```

</details>
