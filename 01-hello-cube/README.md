# 01 - Hello Cube

第一个 Three.js 程序。理解 3D 场景的四大基石：Scene（场景）、Camera（相机）、Renderer（渲染器）、Mesh（网格）。

## 知识点

### 1. Scene — 3D 世界的容器

场景是所有 3D 对象的根容器。任何你想显示的东西（物体、灯光、相机）都必须添加到场景中。

```js
const scene = new THREE.Scene();
scene.add(mesh);  // 把网格加入场景
```

### 2. Camera — 3D 世界的眼睛

**透视相机 PerspectiveCamera** 模拟人眼：近大远小。

```js
const camera = new THREE.PerspectiveCamera(
  75,                                    // 视场角 FOV（度）
  window.innerWidth / window.innerHeight, // 宽高比 Aspect
  0.1,                                   // 近裁剪面 Near
  1000                                   // 远裁剪面 Far
);
camera.position.z = 5;  // 把相机往后退，才能看到场景中的物体
```

参数含义：
- **FOV**：视角广度，越大看到的范围越广，物体显得越小。
- **Aspect**：宽高比，必须和画布尺寸一致，否则画面会拉伸。
- **Near / Far**：只有在这两个值之间的物体才会被渲染。

### 3. Renderer — 3D 世界的画笔

WebGLRenderer 负责把 Scene + Camera 的组合绘制到 canvas 上。

```js
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);  // 高清屏防模糊
document.body.appendChild(renderer.domElement);
```

### 4. Mesh = Geometry + Material

**Geometry（几何体）** 定义形状（顶点数据），**Material（材质）** 定义外观（颜色、反光等）。

```js
const geometry = new THREE.BoxGeometry(1, 1, 1);        // 1x1x1 的立方体
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });  // 绿色
const cube = new THREE.Mesh(geometry, material);        // 组合成可见物体
scene.add(cube);
```

> `MeshBasicMaterial` 是最简单的材质，不受灯光影响，自身发光。

### 5. 动画循环

使用 `requestAnimationFrame` 创建平滑动画：

```js
function animate() {
  requestAnimationFrame(animate);   // 下一帧继续调用
  cube.rotation.x += 0.01;          // 每帧旋转一点
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);   // 渲染当前帧
}
animate();
```

### 6. 响应窗口大小变化

窗口缩放时，需要同步更新相机和渲染器：

```js
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
```

## 练习题

### 练习 1：改造立方体

修改 `exercise/main.js`，实现以下效果：

1. 把立方体改成 **球体**（`SphereGeometry`），半径为 1。
2. 把颜色从绿色改成 **蓝色**（`0x0000ff`）。
3. 让球体沿 **Y 轴上下浮动**（用 `Math.sin(time)` 控制位置），而不是单纯旋转。

### 练习 2：添加第二个物体

在场景中添加一个 **更小的红色立方体**，让它：
1. 位置在 `(2, 0, 0)`（原立方体的右边）。
2. 以更快的速度旋转。

### 练习 3：场景背景

给场景设置一个深色背景：
1. 使用 `scene.background = new THREE.Color(0x1a1a2e)` 设置背景色。
2. （进阶）使用 `scene.fog = new THREE.Fog(0x1a1a2e, 5, 20)` 添加雾效，增强景深。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
- `const geometry = new THREE.SphereGeometry(1, 32, 32);`
- 在 `animate` 中用 `Date.now()` 或累积变量作为 `time`
- `cube.position.y = Math.sin(time) * 0.5;`

**练习 2 提示：**
- 创建第二个 `Mesh`，用 `BoxGeometry(0.5, 0.5, 0.5)` 和 `MeshBasicMaterial({ color: 0xff0000 })`
- `mesh2.position.set(2, 0, 0);`
- 两个物体分别控制旋转

**练习 3 提示：**
- 在创建 scene 后直接设置 `scene.background`
- Fog 的构造函数：`new THREE.Fog(color, near, far)`

</details>
