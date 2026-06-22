# 05 - Scene Graph

场景图（Scene Graph）是 Three.js 的核心组织方式。理解层级关系是制作复杂 3D 场景的关键。

## 知识点

### 1. Object3D — 所有对象的基类

Scene、Camera、Mesh、Group、Light 等都继承自 `Object3D`，因此它们都有：

```js
object.position   // Vector3 —— 位置
object.rotation   // Euler —— 欧拉角旋转（绕 x/y/z 轴）
object.scale      // Vector3 —— 缩放
object.quaternion // Quaternion —— 四元数旋转（无万向节锁）
```

设置方式：

```js
mesh.position.set(1, 2, 3);      // 直接设置
mesh.position.x = 5;             // 单独设置某轴
mesh.rotation.y = Math.PI / 2;   // 绕 Y 轴旋转 90 度
mesh.scale.set(2, 2, 2);         // 等比放大
mesh.lookAt(0, 0, 0);            // 让物体朝向某点
```

### 2. Group — 层级组织

`Group` 是一个空的容器，用于组织多个子对象：

```js
const group = new THREE.Group();
group.add(mesh1);
group.add(mesh2);
scene.add(group);

// 移动整个组
 group.position.x = 5;  // mesh1 和 mesh2 一起移动
```

### 3. 父子变换的联动

子对象的变换是**相对于父对象**的（局部坐标系）：

```js
const parent = new THREE.Mesh(geometry1, material1);
const child = new THREE.Mesh(geometry2, material2);
parent.add(child);       // child 成为 parent 的子对象

parent.position.x = 10;  // parent 和 child 都向右移动 10
child.position.x = 2;    // child 相对于 parent 再向右 2，绝对位置是 12
parent.rotation.y = Math.PI / 4;  // parent 旋转时 child 跟着旋转
```

### 4. 世界坐标 vs 局部坐标

```js
mesh.position            // 局部坐标（相对于父对象）
mesh.getWorldPosition(new THREE.Vector3());  // 世界坐标
```

### 5. AxesHelper 和 GridHelper

调试时常用辅助器：

```js
scene.add(new THREE.AxesHelper(2));      // 红(X)绿(Y)蓝(Z)三轴
scene.add(new THREE.GridHelper(10, 10)); // 10x10 网格
```

## 练习题

### 练习 1：太阳系雏形

用场景图构建一个简化太阳系：

1. 一个黄色太阳（自转）
2. 一个地球组（包含地球 mesh + 月球 mesh）
3. 地球组绕太阳公转，同时地球自转，月球绕地球公转

> 关键：月球应该是地球的子对象，地球组应该是太阳的子对象（或同级但独立控制）。

### 练习 2：机械臂

构建一个三层机械臂：

1. **底座**（Base）：固定在地面，可以绕 Y 轴旋转
2. **大臂**（Arm1）：连接在底座上，可以绕 Z 轴上下摆动
3. **小臂**（Arm2）：连接在大臂末端，可以绕 Z 轴摆动
4. **抓手**（Claw）：连接在小臂末端，可以开合

每个关节用一个 `Group` 控制，体验层级联动的效果。

### 练习 3：复制的花

创建一个"花"的 Group（花茎 + 花瓣 + 花蕊），然后复制出 5 朵花，每朵有不同的：
- 位置（散布在地面）
- 缩放（大小不同）
- 旋转（朝向略有不同）

用 `flower.clone()` 复制整个组。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
```js
const sun = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 32), new THREE.MeshBasicMaterial({ color: 0xffff00 }));
scene.add(sun);

const earthOrbit = new THREE.Group();
scene.add(earthOrbit);

const earth = new THREE.Mesh(new THREE.SphereGeometry(0.4, 32, 32), new THREE.MeshStandardMaterial({ color: 0x2233ff }));
earthOrbit.add(earth);
earth.position.x = 4;

const moon = new THREE.Mesh(new THREE.SphereGeometry(0.15, 32, 32), new THREE.MeshStandardMaterial({ color: 0x888888 }));
earth.add(moon);  // 月球是地球的子对象
moon.position.x = 0.8;

// 动画中
sun.rotation.y += 0.005;
earthOrbit.rotation.y += 0.01;  // 公转
earth.rotation.y += 0.02;       // 自转
```

**练习 2 提示：**
每个关节的结构：`Group`（控制旋转）→ `Mesh`（可见部分）→ 下一个 `Group`（子关节）。

**练习 3 提示：**
```js
function createFlower() {
  const flower = new THREE.Group();
  // ... 构建花
  return flower;
}
for (let i = 0; i < 5; i++) {
  const f = createFlower();
  f.position.set(Math.random() * 10 - 5, 0, Math.random() * 10 - 5);
  f.scale.setScalar(0.5 + Math.random() * 0.5);
  scene.add(f);
}
```

</details>
