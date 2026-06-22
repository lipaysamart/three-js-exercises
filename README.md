# Three.js 练习仓库

用渐进式练习掌握 Three.js，从旋转立方体到完整的 3D 太阳系。

## 快速开始

无需 npm，无需构建工具。每个练习都是独立的 HTML + JS，直接用浏览器打开即可。

```bash
# 用任意静态服务器启动（推荐）
python -m http.server 8080
```

然后在浏览器访问 `http://localhost:8080/`。

## 目录结构

每个模块包含三个部分：

| 目录 | 用途 |
|------|------|
| `xx-topic/README.md` | 知识点讲解 + 练习题 + 参考答案提示 |
| `xx-topic/lecture/` | **完整实现**，可直接运行查看最终效果 |
| `xx-topic/exercise/` | **骨架代码**，留给动手练习（内含 TODO 标记） |

**建议的学习流程：**
1. 阅读模块根目录的 `README.md` 学习知识点
2. 打开 `exercise/main.js` 查看 TODO 任务
3. 动手补全代码，刷新浏览器看效果
4. 卡住时参考 README 底部的提示，或对比 `lecture/main.js`

> 注意：由于使用了 ES Module 和 importmap，直接用 `file://` 协议打开某些浏览器可能会有限制，建议总是通过本地服务器访问。

## 学习路径

| 顺序 | 练习 | 知识点 | 难度 |
|------|------|--------|------|
| 01 | [Hello Cube](01-hello-cube/) | Scene, Camera, Renderer, Mesh, 动画循环 | ⭐ |
| | → [开始练习](01-hello-cube/exercise/) · [查看答案](01-hello-cube/lecture/) | | |
| 02 | [Geometries](02-geometries/) | 内置几何体、BufferGeometry | ⭐ |
| | → [开始练习](02-geometries/exercise/) · [查看答案](02-geometries/lecture/) | | |
| 03 | [Materials](03-materials/) | 材质类型、光照响应 | ⭐ |
| | → [开始练习](03-materials/exercise/) · [查看答案](03-materials/lecture/) | | |
| 04 | [Lights & Shadows](04-lights-shadows/) | 灯光类型、阴影 | ⭐⭐ |
| | → [开始练习](04-lights-shadows/exercise/) · [查看答案](04-lights-shadows/lecture/) | | |
| 05 | [Scene Graph](05-scene-graph/) | 层级关系、Group、坐标变换 | ⭐⭐ |
| | → [开始练习](05-scene-graph/exercise/) · [查看答案](05-scene-graph/lecture/) | | |
| 06 | [Textures](06-textures/) | 纹理加载、UV、环境贴图 | ⭐⭐ |
| | → [开始练习](06-textures/exercise/) · [查看答案](06-textures/lecture/) | | |
| 07 | [Camera Controls](07-camera-controls/) | OrbitControls、交互 | ⭐⭐ |
| | → [开始练习](07-camera-controls/exercise/) · [查看答案](07-camera-controls/lecture/) | | |
| 08 | [Loading Models](08-loading-models/) | GLTFLoader、模型动画 | ⭐⭐⭐ |
| | → [开始练习](08-loading-models/exercise/) · [查看答案](08-loading-models/lecture/) | | |
| 09 | [Raycaster](09-raycaster/) | 射线检测、鼠标拾取 | ⭐⭐⭐ |
| | → [开始练习](09-raycaster/exercise/) · [查看答案](09-raycaster/lecture/) | | |
| 10 | [Particles](10-particles/) | 粒子系统 | ⭐⭐⭐ |
| | → [开始练习](10-particles/exercise/) · [查看答案](10-particles/lecture/) | | |
| 11 | [Post Processing](11-post-processing/) | 后处理效果 | ⭐⭐⭐ |
| | → [开始练习](11-post-processing/exercise/) · [查看答案](11-post-processing/lecture/) | | |
| 12 | [Shaders](12-shaders/) | 自定义 GLSL 着色器 | ⭐⭐⭐⭐ |
| | → [开始练习](12-shaders/exercise/) · [查看答案](12-shaders/lecture/) | | |
| 13 | [Performance](13-performance/) | Instancing、LOD、优化 | ⭐⭐⭐⭐ |
| | → [开始练习](13-performance/exercise/) · [查看答案](13-performance/lecture/) | | |
| 14 | [Solar System](14-solar-system/) | 综合实战 | ⭐⭐⭐⭐ |
| | → [开始练习](14-solar-system/exercise/) · [查看答案](14-solar-system/lecture/) | | |

## 前置要求

- JavaScript 基础（ES6+）：变量、函数、对象、数组、箭头函数、模块导入
- HTML/CSS 基础
- 无需 3D 数学基础，学习中会逐步涉及

## 资源

- [Three.js 官方文档](https://threejs.org/docs/)
- [Three.js 官方教程 (Manual)](https://threejs.org/manual/)
- [Three.js 官方示例](https://threejs.org/examples/)
