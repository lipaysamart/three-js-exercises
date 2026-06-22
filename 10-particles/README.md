# 10 - Particles

粒子系统用于模拟大量微小物体（雨、雪、星空、火焰、烟雾），是 3D 场景中营造氛围的利器。

## 知识点

### 1. Points + PointsMaterial

最基础的粒子系统：

```js
const geometry = new THREE.BufferGeometry();
const count = 1000;
const positions = new Float32Array(count * 3);

for (let i = 0; i < count * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 10;
}

geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

const material = new THREE.PointsMaterial({
  size: 0.05,
  color: 0xffffff,
  transparent: true,
  opacity: 0.8,
  sizeAttenuation: true,  // 近大远小
});

const particles = new THREE.Points(geometry, material);
scene.add(particles);
```

### 2. 自定义粒子外观

用纹理贴图让粒子变成圆形/星形：

```js
const sprite = new THREE.TextureLoader().load('particle.png');
const material = new THREE.PointsMaterial({
  size: 0.5,
  map: sprite,
  transparent: true,
  alphaTest: 0.5,        // 剔除透明像素
  blending: THREE.AdditiveBlending,  // 叠加发光效果
  depthWrite: false,     // 不写入深度缓冲，避免遮挡问题
});
```

### 3. 粒子动画

```js
function animate() {
  requestAnimationFrame(animate);

  const positions = particles.geometry.attributes.position.array;
  for (let i = 0; i < count; i++) {
    // 让粒子下落
    positions[i * 3 + 1] -= 0.02;
    // 超出底部后回到顶部
    if (positions[i * 3 + 1] < -5) {
      positions[i * 3 + 1] = 5;
    }
  }
  particles.geometry.attributes.position.needsUpdate = true;

  renderer.render(scene, camera);
}
```

### 4. 彩色粒子

给每个粒子单独设置颜色：

```js
const colors = new Float32Array(count * 3);
for (let i = 0; i < count; i++) {
  colors[i * 3] = Math.random();     // R
  colors[i * 3 + 1] = Math.random(); // G
  colors[i * 3 + 2] = Math.random(); // B
}
geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

const material = new THREE.PointsMaterial({
  size: 0.1,
  vertexColors: true,  // 使用顶点颜色
});
```

## 练习题

### 练习 1：星空

创建 5000 颗星星，随机分布在以原点为中心的大球体空间内。星星应该有不同大小和亮度（通过 opacity 或 size 区分）。

### 练习 2：下雪

创建下雪效果：
1. 1000 个白色粒子
2. 粒子从上方随机位置生成，向下飘落
3. 飘落过程中有轻微的左右摆动（用 sin 函数模拟风）
4. 落到地面后重新回到顶部

### 练习 3：烟花爆炸

实现一个简单的烟花效果：
1. 点击屏幕时，在点击位置生成一组粒子
2. 粒子以爆炸形式向四面八方散开
3. 粒子速度逐渐衰减，同时颜色从亮变暗
4. 所有粒子消失后自动清理

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
for (let i = 0; i < count; i++) {
  const r = 20 + Math.random() * 30;  // 半径范围
  const theta = Math.random() * Math.PI * 2;
  const phi = Math.acos(2 * Math.random() - 1);
  positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
  positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
  positions[i * 3 + 2] = r * Math.cos(phi);
}
```

**练习 2 提示：**
给每个粒子保存一个独立的"时间偏移"，在动画中用 sin 制造摆动：
```js
// 初始化时
const offsets = new Float32Array(count);
for (let i = 0; i < count; i++) offsets[i] = Math.random() * 100;

// 动画中
positions[i * 3] += Math.sin(time + offsets[i]) * 0.01;
```

**练习 3 提示：**
维护一个烟花数组，每个烟花包含粒子和速度信息。每帧更新所有烟花的状态。

</details>
