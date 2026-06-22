# 02 - Geometries

探索 Three.js 的内置几何体，并学习如何用 BufferGeometry 创建自定义形状。

## 知识点

### 1. 内置几何体

Three.js 提供了丰富的预制几何体：

| 几何体 | 说明 | 典型参数 |
|--------|------|----------|
| `BoxGeometry(w, h, d)` | 立方体 | 宽高深 |
| `SphereGeometry(r, ws, hs)` | 球体 | 半径，水平/垂直分段 |
| `CylinderGeometry(rt, rb, h, rs)` | 圆柱体 | 顶半径、底半径、高、分段 |
| `PlaneGeometry(w, h)` | 平面 | 宽高（默认竖直，需旋转） |
| `TorusGeometry(r, t, rs, ts)` | 圆环 | 主半径、管道半径、分段 |
| `ConeGeometry(r, h, rs)` | 圆锥 | 底面半径、高、分段 |
| `TorusKnotGeometry(r, t, ts, cs)` | 环形结 | 主半径、管道半径、分段 |

### 2. BufferGeometry 自定义几何体

当内置几何体不满足需求时，可以直接定义顶点数据：

```js
const geometry = new THREE.BufferGeometry();
const vertices = new Float32Array([
  -1, -1, 0,   // 顶点 1
   1, -1, 0,   // 顶点 2
   0,  1, 0,   // 顶点 3
]);
geometry.setAttribute('position', new THREE.BufferAttribute(vertices, 3));
const material = new THREE.MeshBasicMaterial({ color: 0xff0000, side: THREE.DoubleSide });
const triangle = new THREE.Mesh(geometry, material);
```

### 3. Wireframe 模式

用 `WireframeGeometry` 查看几何体的线框结构：

```js
const wireframe = new THREE.WireframeGeometry(geometry);
const line = new THREE.LineSegments(wireframe);
scene.add(line);
```

### 4. 几何体的分段数

分段数（segments）影响几何体的光滑程度。球体的分段数越高，表面越圆润，但顶点数也越多。

```js
// 低分段 —— 棱角明显
new THREE.SphereGeometry(1, 8, 8);
// 高分段 —— 接近完美球体
new THREE.SphereGeometry(1, 64, 64);
```

## 练习题

### 练习 1：几何体展览馆

在场景中摆放 **5 种不同的几何体**，各自使用不同颜色，排列成一排（X 轴方向间隔 2 个单位）。

要求包含：**立方体、球体、圆柱体、圆锥体、圆环**。

### 练习 2：BufferGeometry 三角形

用 `BufferGeometry` 手动创建一个 **等边三角形**，放置在场景中央。

### 练习 3：线框叠加

给练习 1 中的每个几何体都添加一个 **线框叠加效果**（白色线框 + 原色实体），让它们看起来像 3D 建模软件中的物体。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
const geometries = [
  new THREE.BoxGeometry(1, 1, 1),
  new THREE.SphereGeometry(0.6, 32, 32),
  new THREE.CylinderGeometry(0.5, 0.5, 1, 32),
  new THREE.ConeGeometry(0.6, 1, 32),
  new THREE.TorusGeometry(0.5, 0.2, 16, 100),
];
const colors = [0xff0000, 0x00ff00, 0x0000ff, 0xffff00, 0xff00ff];
geometries.forEach((geo, i) => {
  const mesh = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: colors[i] }));
  mesh.position.x = (i - 2) * 2;
  scene.add(mesh);
});
```

**练习 2 提示：**
等边三角形的三个顶点（在 XY 平面）：
- (0, 1, 0)
- (-0.866, -0.5, 0)
- (0.866, -0.5, 0)

**练习 3 提示：**
```js
const wireframe = new THREE.WireframeGeometry(geometry);
const line = new THREE.LineSegments(wireframe, new THREE.LineBasicMaterial({ color: 0xffffff }));
mesh.add(line);  // 作为子对象添加，会跟随父对象变换
```

</details>
