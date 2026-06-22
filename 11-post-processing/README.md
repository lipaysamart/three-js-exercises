# 11 - Post Processing

后处理（Post-Processing）是在场景渲染完成后，对最终图像应用的一系列视觉效果。Three.js 使用 EffectComposer 来管理后处理流程。

## 知识点

### 1. EffectComposer 基础

```js
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';

const composer = new EffectComposer(renderer);

// 1. 先渲染场景
const renderPass = new RenderPass(scene, camera);
composer.addPass(renderPass);

// 2. 添加辉光效果
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  1.5,   // 强度
  0.4,   // 半径
  0.85   // 阈值（亮度高于此值的像素才会发光）
);
composer.addPass(bloomPass);

// 渲染时不再用 renderer.render，改用 composer.render
function animate() {
  requestAnimationFrame(animate);
  composer.render();
}
```

### 2. 常见后处理效果

| Pass | 效果 | 说明 |
|------|------|------|
| `UnrealBloomPass` | 辉光 | 让亮的物体发光，赛博朋克风格 |
| `GlitchPass` | 故障 | 数字故障/花屏效果 |
| `DotScreenPass` | 点阵 | 复古点阵屏效果 |
| `FilmPass` | 胶片 | 胶片颗粒 + 扫描线 |
| `SMAAPass` | 抗锯齿 | 后处理抗锯齿 |
| `BokehPass` | 景深 | 背景模糊 |

### 3. 多个 Pass 叠加

```js
composer.addPass(renderPass);
composer.addPass(bloomPass);
composer.addPass(glitchPass);  // 可以叠加多个效果
```

### 4. 让特定物体发光

Bloom 的阈值控制哪些像素会发光。想让普通物体也发光，需要提高其 emissive 属性：

```js
const material = new THREE.MeshStandardMaterial({
  color: 0x000000,
  emissive: 0x00ff00,        // 自发光颜色
  emissiveIntensity: 2,      // 强度要够高才能超过 bloom 阈值
});
```

## 练习题

### 练习 1：基础辉光

给一个场景添加 `UnrealBloomPass`，场景中放置一些 emissive 物体。调整参数观察辉光效果的变化。

### 练习 2：故障艺术

添加 `GlitchPass`，实现周期性触发故障效果。每隔 3 秒触发一次持续 0.5 秒的 glitch。

### 练习 3：复合后处理

叠加多种效果：
1. `UnrealBloomPass` —— 让霓虹灯发光
2. `FilmPass` —— 添加胶片颗粒
3. `DotScreenPass` —— 轻微的点阵效果

调整参数让效果既明显又不至于太过。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1：**
直接用上面的 EffectComposer 代码，注意窗口 resize 时也要更新 composer：
```js
window.addEventListener('resize', () => {
  composer.setSize(window.innerWidth, window.innerHeight);
});
```

**练习 2 提示：**
```js
import { GlitchPass } from 'three/addons/postprocessing/GlitchPass.js';

const glitchPass = new GlitchPass();
glitchPass.enabled = false;
composer.addPass(glitchPass);

setInterval(() => {
  glitchPass.enabled = true;
  setTimeout(() => { glitchPass.enabled = false; }, 500);
}, 3000);
```

**练习 3 提示：**
注意 Pass 的添加顺序会影响最终效果。通常先加 "画质类"（抗锯齿），再加 "风格类"（Bloom、Film、Dot）。

</details>
