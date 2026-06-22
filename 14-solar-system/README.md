# 14 - Solar System（综合实战）

综合运用前面学到的所有知识，构建一个完整的太阳系模型。

## 知识点回顾

本项目会用到前面 13 个练习中的所有核心技能：

| 技能 | 应用场景 |
|------|----------|
| Scene + Camera + Renderer | 场景基础 |
| Geometry + Material | 太阳、行星、卫星的形体 |
| Lights | 太阳作为点光源照亮行星 |
| Scene Graph | 层级：太阳 → 地球组 → 月球 |
| Textures | 行星表面贴图（可用程序化纹理代替） |
| Camera Controls | OrbitControls 自由观察 |
| Animation | 公转 + 自转 + 轨道倾斜 |
| Particles | 小行星带 |

## 练习题

### 练习 1：基础太阳系

构建包含以下元素的太阳系：

1. **太阳**：黄色发光球体（`MeshBasicMaterial` + 点光源）
2. **水星、金星、地球、火星**：4 颗内行星，各自有不同的：
   - 大小比例
   - 轨道半径
   - 公转速度
   - 颜色
3. **月球**：地球的卫星，绕地球公转
4. 所有行星都有自转

> 数据参考（相对比例）：
> - 水星：半径 0.38，距离 4，速度 4.1
> - 金星：半径 0.95，距离 7，速度 1.6
> - 地球：半径 1.0，距离 10，速度 1.0
> - 火星：半径 0.53，距离 15，速度 0.5

### 练习 2：完整太阳系

在练习 1 基础上增加：

1. **木星、土星、天王星、海王星**：4 颗外行星
2. **土星环**：用 `RingGeometry` 或粒子环实现
3. **小行星带**：在火星和木星之间添加大量小行星粒子
4. **轨道线**：每颗行星的运动轨迹用 `LineLoop` 可视化

### 练习 3：增强版太阳系

添加以下高级效果：

1. **地球纹理**：用 Canvas 绘制简化的地球（蓝色海洋 + 绿色大陆）
2. **星空背景**：大量随机分布的星星粒子
3. **速度控制**：UI 滑块控制时间流速（暂停 / 0.5x / 1x / 2x / 5x）
4. **信息面板**：点击行星时显示该行星的信息卡片

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 结构：**
```js
const planets = [
  { name: 'Mercury', radius: 0.38, distance: 4, speed: 4.1, color: 0xaaaaaa },
  { name: 'Venus', radius: 0.95, distance: 7, speed: 1.6, color: 0xffdd88 },
  { name: 'Earth', radius: 1, distance: 10, speed: 1, color: 0x2244ff },
  { name: 'Mars', radius: 0.53, distance: 15, speed: 0.5, color: 0xff4422 },
];

planets.forEach((p) => {
  const orbit = new THREE.Group();
  scene.add(orbit);

  const mesh = new THREE.Mesh(
    new THREE.SphereGeometry(p.radius, 32, 32),
    new THREE.MeshStandardMaterial({ color: p.color })
  );
  orbit.add(mesh);
  mesh.position.x = p.distance;

  p.orbit = orbit;  // 保存引用用于动画
  p.mesh = mesh;
});

// 动画
function animate() {
  requestAnimationFrame(animate);
  planets.forEach((p) => {
    p.orbit.rotation.y += p.speed * 0.005;  // 公转
    p.mesh.rotation.y += 0.01;               // 自转
  });
  renderer.render(scene, camera);
}
```

**练习 2 轨道线：**
```js
function createOrbitLine(radius) {
  const points = [];
  for (let i = 0; i <= 64; i++) {
    const angle = (i / 64) * Math.PI * 2;
    points.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
  }
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const material = new THREE.LineBasicMaterial({ color: 0x444444, transparent: true, opacity: 0.3 });
  return new THREE.LineLoop(geometry, material);
}
```

**练习 3 地球纹理：**
```js
const canvas = document.createElement('canvas');
canvas.width = 512;
canvas.height = 256;
const ctx = canvas.getContext('2d');
ctx.fillStyle = '#2244aa';
ctx.fillRect(0, 0, 512, 256);
ctx.fillStyle = '#228833';
// 随机画一些"大陆"
for (let i = 0; i < 20; i++) {
  ctx.beginPath();
  ctx.arc(Math.random() * 512, Math.random() * 256, 20 + Math.random() * 40, 0, Math.PI * 2);
  ctx.fill();
}
const earthTexture = new THREE.CanvasTexture(canvas);
```

</details>
