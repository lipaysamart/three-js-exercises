# 13 - Performance

3D 网页的性能直接影响用户体验。学会测量和优化是生产级开发的必备技能。

## 知识点

### 1. 性能监控

```js
import { Stats } from 'three/addons/libs/stats.module.js';

const stats = new Stats();
document.body.appendChild(stats.dom);

function animate() {
  requestAnimationFrame(animate);
  stats.update();  // 每帧更新 FPS
  renderer.render(scene, camera);
}
```

### 2. InstancedMesh —— 实例化渲染

当需要渲染成千上万个相同几何体时，用 `InstancedMesh` 代替多个 `Mesh`：

```js
const count = 10000;
const geometry = new THREE.BoxGeometry(1, 1, 1);
const material = new THREE.MeshStandardMaterial({ color: 0x44aa88 });
const mesh = new THREE.InstancedMesh(geometry, material, count);

const dummy = new THREE.Object3D();
for (let i = 0; i < count; i++) {
  dummy.position.set(
    Math.random() * 100 - 50,
    Math.random() * 100 - 50,
    Math.random() * 100 - 50
  );
  dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}
scene.add(mesh);
```

> InstancedMesh 把所有物体合并成一次 draw call，性能提升 10-100 倍。

### 3. LOD（Level of Detail）

根据距离使用不同精度的模型：

```js
import { LOD } from 'three';

const lod = new THREE.LOD();

// 近距离用高模
const highDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 4), material);
lod.addLevel(highDetail, 0);

// 中距离用中模
const midDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 2), material);
lod.addLevel(midDetail, 10);

// 远距离用低模
const lowDetail = new THREE.Mesh(new THREE.IcosahedronGeometry(1, 0), material);
lod.addLevel(lowDetail, 50);

scene.add(lod);
```

### 4. 其他优化技巧

| 技巧 | 说明 |
|------|------|
| `renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))` | 限制像素比，防止 Retina 屏过度渲染 |
| 合并几何体 | `BufferGeometryUtils.mergeGeometries()` 减少 draw call |
| 纹理压缩 | 使用 KTX2/Basis Universal 格式 |
| 视锥剔除 | Three.js 自动进行，确保物体在正确层级 |
| 阴影优化 | 降低 shadowMap 分辨率，使用 PCFSoftShadowMap |
| 按需渲染 | 只有交互/动画发生时才渲染，而非每帧 |

## 练习题

### 练习 1：性能对比

分别用两种方式渲染 5000 个立方体：
1. 方式 A：5000 个独立的 `Mesh`
2. 方式 B：1 个 `InstancedMesh`

观察 Stats 的 FPS 差异。

### 练习 2：动态实例化

创建一个 `InstancedMesh`，每个实例有自己的颜色。在动画循环中让每个实例独立旋转。需要用 `setColorAt` 和 `instanceColor.needsUpdate = true`。

### 练习 3：LOD 测试

创建一个 LOD 对象，包含 3 个不同细分度的球体。用 OrbitControls 拉近/拉远相机，观察模型如何自动切换精度。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
// 方式 B（InstancedMesh）
const mesh = new THREE.InstancedMesh(geometry, material, 5000);
const dummy = new THREE.Object3D();
for (let i = 0; i < 5000; i++) {
  dummy.position.set(Math.random() * 100 - 50, Math.random() * 100 - 50, Math.random() * 100 - 50);
  dummy.updateMatrix();
  mesh.setMatrixAt(i, dummy.matrix);
}
scene.add(mesh);
```

**练习 2 提示：**
```js
const colors = [];
for (let i = 0; i < count; i++) {
  mesh.setColorAt(i, new THREE.Color(Math.random() * 0xffffff));
}
mesh.instanceColor.needsUpdate = true;
```

**练习 3 提示：**
直接用上面 LOD 的示例代码，创建 3 个不同 `detail` 参数的 IcosahedronGeometry。

</details>
