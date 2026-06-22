# 06 - Textures

纹理让 3D 物体拥有真实的表面细节，从木纹、金属到皮肤质感。

## 知识点

### 1. TextureLoader

```js
const loader = new THREE.TextureLoader();
const texture = loader.load('path/to/image.jpg');

const material = new THREE.MeshStandardMaterial({ map: texture });
```

使用 CDN 图片时需要注意 CORS：

```js
const loader = new THREE.TextureLoader();
loader.setCrossOrigin('anonymous');
const texture = loader.load('https://example.com/image.jpg');
```

### 2. 纹理属性

```js
texture.wrapS = THREE.RepeatWrapping;    // 水平重复
texture.wrapT = THREE.RepeatWrapping;    // 垂直重复
texture.repeat.set(2, 2);                // 重复 2x2 次
texture.offset.set(0.5, 0);              // 偏移
texture.rotation = Math.PI / 4;          // 旋转
```

### 3. 环境贴图（Environment Map）

环境贴图让物体反射周围环境，极大提升真实感：

```js
const cubeTextureLoader = new THREE.CubeTextureLoader();
const envMap = cubeTextureLoader.load([
  'px.jpg', 'nx.jpg',  // 正/负 X
  'py.jpg', 'ny.jpg',  // 正/负 Y
  'pz.jpg', 'nz.jpg',  // 正/负 Z
]);

scene.environment = envMap;  // 影响所有 PBR 材质
material.envMap = envMap;    // 单独设置
material.metalness = 1.0;
material.roughness = 0.1;
```

### 4. 使用 RGBELoader（HDR 环境）

HDR 环境贴图比 CubeTexture 更常用：

```js
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';

const loader = new RGBELoader();
loader.load('path/to/env.hdr', (texture) => {
  texture.mapping = THREE.EquirectangularReflectionMapping;
  scene.environment = texture;
  scene.background = texture;
});
```

### 5. 程序化纹理

用 Canvas 动态生成纹理：

```js
const canvas = document.createElement('canvas');
canvas.width = 512;
canvas.height = 512;
const ctx = canvas.getContext('2d');
// ... 绘制图案
texture = new THREE.CanvasTexture(canvas);
```

## 练习题

### 练习 1：贴图立方体

用一张图片作为贴图，创建一个纹理立方体。尝试调整 `repeat` 和 `offset` 观察效果。

> 可用免费纹理：https://threejs.org/examples/textures/

### 练习 2：棋盘地面

用 Canvas 程序化生成一个 **棋盘格纹理**（黑白交替），应用到一个大的平面作为地面。

### 练习 3：反射球

创建一个金属球（metalness: 1, roughness: 0），使用环境贴图让它反射周围环境。如果没有 HDR 文件，可以用 `RoomEnvironment`：

```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
```

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
const texture = new THREE.TextureLoader().load('https://cdn.jsdelivr.net/npm/three@0.184.0/examples/textures/crate.gif');
texture.colorSpace = THREE.SRGBColorSpace;
const material = new THREE.MeshStandardMaterial({ map: texture });
```

**练习 2 提示：**
```js
const size = 512;
const canvas = document.createElement('canvas');
canvas.width = size;
canvas.height = size;
const ctx = canvas.getContext('2d');
const squares = 8;
const sqSize = size / squares;
for (let i = 0; i < squares; i++) {
  for (let j = 0; j < squares; j++) {
    ctx.fillStyle = (i + j) % 2 === 0 ? '#ffffff' : '#000000';
    ctx.fillRect(i * sqSize, j * sqSize, sqSize, sqSize);
  }
}
const texture = new THREE.CanvasTexture(canvas);
texture.wrapS = THREE.RepeatWrapping;
texture.wrapT = THREE.RepeatWrapping;
texture.repeat.set(4, 4);
```

**练习 3 提示：**
```js
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pmremGenerator = new THREE.PMREMGenerator(renderer);
scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
const sphere = new THREE.Mesh(
  new THREE.SphereGeometry(1, 64, 64),
  new THREE.MeshStandardMaterial({ metalness: 1, roughness: 0 })
);
```

</details>
