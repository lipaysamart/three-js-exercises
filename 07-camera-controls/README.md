# 07 - Camera Controls

让用户能够自由观察 3D 场景是交互体验的基础。Three.js 提供了多种内置控制器。

## 知识点

### 1. OrbitControls — 轨道控制器

最常用的控制器：鼠标左键旋转、右键平移、滚轮缩放。

```js
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const controls = new OrbitControls(camera, renderer.domElement);

// 可选配置
controls.enableDamping = true;        // 阻尼效果（更顺滑）
controls.dampingFactor = 0.05;
controls.minDistance = 1;             // 最小缩放距离
controls.maxDistance = 50;            // 最大缩放距离
controls.maxPolarAngle = Math.PI / 2; // 限制垂直角度（防止看到地面以下）
controls.target.set(0, 1, 0);         // 设置观察目标点
controls.autoRotate = true;           // 自动旋转
controls.autoRotateSpeed = 2.0;

// 在动画循环中
function animate() {
  requestAnimationFrame(animate);
  controls.update();  // 必须每帧调用（尤其是 damping 和 autoRotate）
  renderer.render(scene, camera);
}
```

### 2. 其他控制器

| 控制器 | 说明 |
|--------|------|
| `OrbitControls` | 轨道旋转，适合观察静态场景 |
| `MapControls` | 类似 Orbit，但平移是屏幕空间 |
| `FlyControls` | 飞行模拟，WASD + 鼠标 |
| `PointerLockControls` | FPS 游戏控制，鼠标锁定 |
| `TrackballControls` | 轨迹球，旋转无角度限制 |

### 3. 限制相机范围

防止用户把相机移到不想让他们看到的位置：

```js
// 限制缩放
controls.minDistance = 2;
controls.maxDistance = 20;

// 限制垂直角度（极角）
controls.maxPolarAngle = Math.PI / 2 - 0.1;  // 略高于地面

// 限制水平角度（方位角）
controls.minAzimuthAngle = -Math.PI / 4;
controls.maxAzimuthAngle = Math.PI / 4;
```

### 4. 程序化相机运动

除了用户控制，也可以程序控制相机：

```js
// 让相机看向某点
camera.lookAt(target.position);

// 使用 GSAP 做相机动画
// gsap.to(camera.position, { x: 10, y: 5, z: 10, duration: 2 });
```

## 练习题

### 练习 1：基础轨道控制

给一个已有的场景添加 `OrbitControls`，体验：
1. 左键拖拽旋转
2. 右键拖拽平移
3. 滚轮缩放
4. 开启 `enableDamping` 感受顺滑效果

### 练习 2：限制视角

创建一个房间场景（四面墙 + 地面），配置控制器：
1. 不能看到地面以下（限制极角）
2. 不能缩得太近或太远
3. 不能看到墙外（限制平移范围）

### 练习 3：自动巡游

实现一个**自动巡游模式**：
1. 按空格键切换"手动控制 / 自动巡游"
2. 自动模式下，相机沿预设路径（比如圆形）平滑移动
3. 自动模式下禁用用户输入，手动模式下恢复

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1：**
直接按上面的代码添加即可，记得在 animate 中调用 `controls.update()`。

**练习 2 提示：**
```js
controls.maxPolarAngle = Math.PI / 2 - 0.05;
controls.minDistance = 2;
controls.maxDistance = 15;
// 限制平移可以通过监听 change 事件或修改 target
```

**练习 3 提示：**
```js
let autoMode = false;
window.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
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
    camera.lookAt(0, 0, 0);
  } else {
    controls.update();
  }
  renderer.render(scene, camera);
}
```

</details>
