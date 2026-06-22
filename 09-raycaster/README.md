# 09 - Raycaster

射线检测（Raycasting）是 3D 交互的核心——它让鼠标点击能够"命中"虚拟世界中的物体。

## 知识点

### 1. Raycaster 原理

从相机出发，穿过鼠标在屏幕上的位置，形成一条射线，检测这条射线与哪些物体相交。

```js
const raycaster = new THREE.Raycaster();
const mouse = new THREE.Vector2();

// 鼠标移动时更新坐标
window.addEventListener('mousemove', (event) => {
  // 将屏幕坐标转换为 NDC（归一化设备坐标）
  // 范围：x ∈ [-1, 1]，y ∈ [-1, 1]
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
});

// 在动画循环中检测
raycaster.setFromCamera(mouse, camera);
const intersects = raycaster.intersectObjects(scene.children);

if (intersects.length > 0) {
  const hit = intersects[0];  // 最近的交点
  console.log('命中:', hit.object);
  console.log('交点位置:', hit.point);
  console.log('法线:', hit.face.normal);
}
```

### 2. 交互反馈

```js
// 高亮效果
const originalColor = new THREE.Color();

function onMouseMove(event) {
  mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

  raycaster.setFromCamera(mouse, camera);

  // 恢复之前高亮的物体
  if (hoveredObject) {
    hoveredObject.material.color.copy(originalColor);
    hoveredObject = null;
  }

  const intersects = raycaster.intersectObjects(interactiveObjects);
  if (intersects.length > 0) {
    hoveredObject = intersects[0].object;
    originalColor.copy(hoveredObject.material.color);
    hoveredObject.material.color.set(0xff0000);  // 变红
  }
}
```

### 3. 点击事件

```js
window.addEventListener('click', (event) => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(clickableObjects);
  if (intersects.length > 0) {
    const object = intersects[0].object;
    // 处理点击...
  }
});
```

### 4. 拖拽物体

结合射线检测和物体位置更新实现拖拽：

```js
let draggedObject = null;
const dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);  // 水平拖拽平面

window.addEventListener('mousedown', (e) => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(draggableObjects);
  if (intersects.length > 0) {
    draggedObject = intersects[0].object;
  }
});

window.addEventListener('mousemove', (e) => {
  if (draggedObject) {
    raycaster.setFromCamera(mouse, camera);
    const intersection = new THREE.Vector3();
    raycaster.ray.intersectPlane(dragPlane, intersection);
    draggedObject.position.copy(intersection);
  }
});
```

## 练习题

### 练习 1：悬停高亮

创建一个包含多个彩色立方体的场景。当鼠标悬停在某个立方体上时，该立方体变为高亮颜色；鼠标移开后恢复。

### 练习 2：点击变色

点击某个立方体时，它随机切换一种颜色。连续点击同一个立方体会不断变色。

### 练习 3：拖拽方块

实现拖拽功能：按住鼠标可以拖动场景中的方块，方块只能在地面上移动（Y 轴固定为 0.5）。

## 参考答案提示

<details>
<summary>点击查看提示</summary>

**练习 1 提示：**
在 mousemove 事件中用 raycaster 检测，保存原色后修改 material.color，下次检测前先恢复原色。

**练习 2 提示：**
```js
window.addEventListener('click', () => {
  raycaster.setFromCamera(mouse, camera);
  const intersects = raycaster.intersectObjects(cubes);
  if (intersects.length > 0) {
    intersects[0].object.material.color.set(Math.random() * 0xffffff);
  }
});
```

**练习 3 提示：**
使用 `raycaster.ray.intersectPlane(dragPlane, intersection)` 计算射线与地面的交点，然后将物体位置设为交点（Y 固定）。

</details>
