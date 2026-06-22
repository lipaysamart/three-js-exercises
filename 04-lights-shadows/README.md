# 04 - Lights & Shadows

灯光让 3D 场景从"几何形状"变成"有体积感的世界"。阴影则进一步增强了空间深度感。

## 知识点

### 1. 灯光类型

| 灯光 | 说明 | 特点 |
|------|------|------|
| `AmbientLight` | 环境光 | 均匀照亮所有方向，无阴影，模拟环境反射 |
| `DirectionalLight` | 平行光 | 模拟太阳光，所有光线平行，可产生阴影 |
| `PointLight` | 点光源 | 从一个点向四面八方发光，强度随距离衰减 |
| `SpotLight` | 聚光灯 | 圆锥形光束，有角度和衰减范围，舞台灯效果 |
| `HemisphereLight` | 半球光 | 上方天空色 + 下方地面色，模拟户外自然光 |
| `RectAreaLight` | 矩形区域光 | 模拟窗户/发光面板，需要特殊支持 |

```js
// 环境光 —— 基础照明
const ambient = new THREE.AmbientLight(0xffffff, 0.3);
scene.add(ambient);

// 平行光 —— 主光源
const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.position.set(5, 10, 7);
scene.add(sun);

// 点光源 —— 局部照明
const lamp = new THREE.PointLight(0xffaa00, 1, 10);
lamp.position.set(-2, 2, 0);
scene.add(lamp);

// 聚光灯
const spot = new THREE.SpotLight(0xffffff, 1);
spot.position.set(0, 5, 0);
spot.angle = Math.PI / 6;
spot.penumbra = 0.2;  // 半影，让边缘柔和
scene.add(spot);
```

### 2. 阴影系统

开启阴影需要三个步骤：

```js
// 1. 渲染器开启阴影
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;  // 柔和阴影

// 2. 灯光开启投射阴影
const light = new THREE.DirectionalLight(0xffffff, 1);
light.castShadow = true;
// 配置阴影参数
light.shadow.mapSize.width = 1024;   // 阴影贴图分辨率
light.shadow.mapSize.height = 1024;
light.shadow.camera.near = 0.5;
light.shadow.camera.far = 50;
light.shadow.bias = -0.001;  // 消除阴影痤疮
scene.add(light);

// 3. 物体标记投射/接收阴影
const mesh = new THREE.Mesh(geometry, material);
mesh.castShadow = true;      // 这个物体会产生阴影
mesh.receiveShadow = true;   // 这个物体会接收阴影
scene.add(mesh);
```

### 3. 灯光辅助器（Helper）

调试灯光位置时很有用：

```js
const helper = new THREE.DirectionalLightHelper(light, 1);
scene.add(helper);
```

## 练习题

### 练习 1：昼夜切换

创建一个场景，包含：
1. 一个地面平面（接收阴影）
2. 一个立方体和一个球体（投射阴影）
3. 一个 `DirectionalLight` 作为太阳

实现一个**昼夜循环动画**：太阳围绕场景做圆周运动（从一边升起，另一边落下），同时灯光颜色从日出橙 → 正午白 → 日落红 → 夜晚深蓝 渐变。

### 练习 2：多光源小剧场

搭建一个舞台场景：
1. 三个 `SpotLight` 分别用红、绿、蓝三种颜色
2. 三个光源从不同角度照射中央的一个球体
3. 球体使用 `MeshPhysicalMaterial`，clearcoat 为 1
4. 观察 RGB 三原色混合效果

### 练习 3：手电筒效果

实现一个跟随鼠标移动的**手电筒**：
1. 使用 `SpotLight` 或 `PointLight`
2. 根据鼠标在屏幕上的位置，将光源照射到对应方向的场景位置
3. 可以用 `Raycaster` 将鼠标位置投影到地面上，让手电筒指向该点

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
// 用三角函数让光源做圆周运动
const time = Date.now() * 0.0005;
const radius = 10;
sun.position.x = Math.cos(time) * radius;
sun.position.y = Math.sin(time) * radius;
sun.position.z = 5;
// 根据高度调整颜色
const height = (sun.position.y + radius) / (radius * 2);  // 0~1
sun.color.setHSL(0.1 + height * 0.05, 1, 0.5 + height * 0.3);
```

**练习 2 提示：**
```js
const colors = [0xff0000, 0x00ff00, 0x0000ff];
colors.forEach((color, i) => {
  const spot = new THREE.SpotLight(color, 2);
  const angle = (i / 3) * Math.PI * 2;
  spot.position.set(Math.cos(angle) * 5, 3, Math.sin(angle) * 5);
  spot.lookAt(0, 0, 0);
  scene.add(spot);
});
```

**练习 3 提示：**
用 Raycaster 检测鼠标在地面上的交点，然后把 SpotLight 对准那个点。或者直接把光源位置设为相机前方。

</details>
