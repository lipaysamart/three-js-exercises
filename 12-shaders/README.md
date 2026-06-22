# 12 - Shaders

着色器（Shader）是直接运行在 GPU 上的小程序，是 Three.js 最强大的功能之一。掌握 Shader 意味着你可以创造任何视觉效果。

## 知识点

### 1. Shader 是什么

GPU 渲染每个像素时会运行两个程序：
- **Vertex Shader**：处理顶点位置（决定物体在哪里）
- **Fragment Shader**：处理像素颜色（决定每个像素是什么颜色）

### 2. ShaderMaterial

```js
const material = new THREE.ShaderMaterial({
  vertexShader: `
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    void main() {
      gl_FragColor = vec4(1.0, 0.0, 0.0, 1.0);  // 纯红色
    }
  `,
});
```

### 3. Uniform —— 从 JavaScript 传数据到 Shader

```js
const material = new THREE.ShaderMaterial({
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color(0xff0000) },
  },
  vertexShader: `...`,
  fragmentShader: `...`,
});

// 在动画循环中更新
material.uniforms.uTime.value = performance.now() * 0.001;
```

### 4. 常用内置变量

Vertex Shader 中可用：
- `position` —— 顶点局部坐标
- `modelMatrix` —— 模型变换矩阵
- `viewMatrix` —— 视图变换矩阵
- `projectionMatrix` —— 投影矩阵
- `normal` —— 顶点法线
- `uv` —— UV 坐标

Fragment Shader 中可用：
- `gl_FragColor` —— 输出颜色
- `gl_FragCoord` —— 屏幕坐标

### 5. 简单波浪效果（Vertex Shader）

```glsl
uniform float uTime;
varying vec2 vUv;

void main() {
  vUv = uv;
  vec3 newPosition = position;
  newPosition.z += sin(position.x * 2.0 + uTime) * 0.3;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
}
```

### 6. 渐变颜色（Fragment Shader）

```glsl
varying vec2 vUv;

void main() {
  gl_FragColor = vec4(vUv.x, vUv.y, 0.5, 1.0);
}
```

## 练习题

### 练习 1：颜色渐变平面

创建一个平面，使用 ShaderMaterial 实现从左到右的红→蓝渐变。

### 练习 2：波浪起伏

创建一个细分度较高的平面（如 `PlaneGeometry(10, 10, 64, 64)`），用 Vertex Shader 实现正弦波浪动画。

### 练习 3：脉冲光环

创建一个平面，Fragment Shader 实现从中心向外扩散的脉冲光环效果：
1. 计算每个像素到中心的距离
2. 用 sin 函数制造周期性脉冲
3. 用 smoothstep 制造柔和边缘
4. 脉冲颜色随时间变化

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1：**
```glsl
// Vertex
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}

// Fragment
varying vec2 vUv;
void main() {
  vec3 color = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, 1.0), vUv.x);
  gl_FragColor = vec4(color, 1.0);
}
```

**练习 2：**
```glsl
uniform float uTime;
void main() {
  vec3 pos = position;
  pos.z = sin(pos.x * 2.0 + uTime) * cos(pos.y * 2.0 + uTime) * 0.5;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```

**练习 3：**
```glsl
uniform float uTime;
varying vec2 vUv;

void main() {
  float dist = distance(vUv, vec2(0.5));
  float pulse = sin(dist * 20.0 - uTime * 3.0);
  float ring = smoothstep(0.1, 0.0, abs(pulse - 0.5));
  vec3 color = vec3(0.2 + ring * 0.8, 0.5 + ring * 0.3, 1.0);
  gl_FragColor = vec4(color, 1.0);
}
```

</details>
