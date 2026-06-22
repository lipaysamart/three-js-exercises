# 03 - Materials

材质决定了几何体的外观。同一个形状，不同的材质可以呈现出截然不同的视觉效果。

## 知识点

### 1. 材质类型速查

| 材质 | 受光照影响 | 特点 | 适用场景 |
|------|-----------|------|----------|
| `MeshBasicMaterial` | ❌ 否 | 自发光，最简单 | HUD、辅助线框、无光照效果 |
| `MeshLambertMaterial` | ✅ 是（漫反射） | 计算快，无高光 | 低性能设备、大面积表面 |
| `MeshPhongMaterial` | ✅ 是（漫+高光） | 有 shininess 高光 | 金属、塑料等反光物体 |
| `MeshStandardMaterial` | ✅ 是（PBR） | 基于物理的渲染，更真实 | 现代推荐的标准材质 |
| `MeshPhysicalMaterial` | ✅ 是（PBR+） | 支持清漆、透光、虹彩 | 汽车漆、玻璃、水晶 |
| `MeshNormalMaterial` | ❌ 否 | 显示法线方向（彩色） | 调试法线、特效 |
| `MeshDepthMaterial` | ❌ 否 | 显示深度（灰度） | 后处理、特效 |

### 2. MeshStandardMaterial 关键属性

```js
const material = new THREE.MeshStandardMaterial({
  color: 0xff0000,        // 基础颜色
  roughness: 0.5,         // 粗糙度：0=镜面，1=完全粗糙
  metalness: 0.0,         // 金属度：0=非金属，1=纯金属
  emissive: 0x000000,     // 自发光颜色
  emissiveIntensity: 1,   // 自发光强度
  transparent: false,     // 是否透明
  opacity: 1,             // 透明度（transparent=true 时生效）
  side: THREE.FrontSide,  // 渲染面：FrontSide/BackSide/DoubleSide
  wireframe: false,       // 线框模式
});
```

### 3. 材质的共用与复用

同一个 Material 可以被多个 Mesh 共用，这是性能优化的基础：

```js
const sharedMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
const mesh1 = new THREE.Mesh(geometry1, sharedMaterial);
const mesh2 = new THREE.Mesh(geometry2, sharedMaterial);
// 修改材质会影响所有使用它的 Mesh
sharedMaterial.color.set(0xff0000);
```

## 练习题

### 练习 1：材质对比墙

用 **同一个球体几何体**，创建 **5 个不同材质的实例**，并排展示：

1. `MeshBasicMaterial`（红色）
2. `MeshLambertMaterial`（绿色）
3. `MeshPhongMaterial`（蓝色，shininess: 100）
4. `MeshStandardMaterial`（黄色，roughness: 0.2, metalness: 0.8）
5. `MeshPhysicalMaterial`（紫色，clearcoat: 1.0）

> 注意：受光照影响的材质（Lambert/Phong/Standard/Physical）需要场景中有灯光才能看到效果。先添加一个 `AmbientLight` 和一个 `DirectionalLight`。

### 练习 2：金属度与粗糙度

创建一个 5×5 的网格矩阵：
- 水平方向（X）：metalness 从 0 到 1
- 垂直方向（Y）：roughness 从 0 到 1

观察不同组合的视觉效果差异。

### 练习 3：线框与双面渲染

给场景中的一个物体同时开启：
1. `wireframe: true` 观察几何结构
2. 再创建一个正常渲染的版本叠加在上面（通过 `transparent: true, opacity: 0.5`）
3. 尝试 `side: THREE.DoubleSide` 让平面双面可见

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
const light = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(light);
const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

const materials = [
  new THREE.MeshBasicMaterial({ color: 0xff0000 }),
  new THREE.MeshLambertMaterial({ color: 0x00ff00 }),
  new THREE.MeshPhongMaterial({ color: 0x0000ff, shininess: 100 }),
  new THREE.MeshStandardMaterial({ color: 0xffff00, roughness: 0.2, metalness: 0.8 }),
  new THREE.MeshPhysicalMaterial({ color: 0xff00ff, clearcoat: 1.0 }),
];
```

**练习 2 提示：**
```js
for (let i = 0; i < 5; i++) {
  for (let j = 0; j < 5; j++) {
    const mat = new THREE.MeshStandardMaterial({
      metalness: i / 4,
      roughness: j / 4,
      color: 0xcccccc,
    });
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 32), mat);
    mesh.position.set((i - 2) * 1.5, (j - 2) * 1.5, 0);
    scene.add(mesh);
  }
}
```

**练习 3 提示：**
```js
const wireMat = new THREE.MeshBasicMaterial({ color: 0xffffff, wireframe: true });
const solidMat = new THREE.MeshStandardMaterial({ color: 0xff0000, transparent: true, opacity: 0.5, side: THREE.DoubleSide });
```

</details>
