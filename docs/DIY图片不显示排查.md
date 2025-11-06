# DIY 图片不显示问题排查

## ✅ 已完成的修复

1. ✅ 修复了 `initFrames()` 逻辑冲突
2. ✅ 禁用了单张图片时的自动旋转
3. ✅ 优化了 `currentFrame` 索引越界处理
4. ✅ 添加了调试日志

## 🔍 排查步骤

### 第1步：检查控制台日志

打开微信开发者工具的**控制台（Console）**，查看是否有以下输出：

```
初始化序列帧: {
  frames: ["/static/cup-white.png"],
  totalFrames: 1,
  firstFrame: "/static/cup-white.png"
}
```

**如果看到这个日志**：说明组件已经正确加载。

**如果没有看到**：说明组件没有被正确挂载，检查页面路由。

---

### 第2步：检查图片是否加载成功

在控制台的 **Network（网络）** 标签中：

1. 刷新页面
2. 查找 `cup-white.png` 请求
3. 检查状态码是否为 `200`

**如果找不到请求**：
- 组件可能没有渲染
- 或者路径写错了

**如果状态码是 404**：
- 图片文件不存在或路径错误

---

### 第3步：检查图片路径

确认文件路径：
```
项目根目录/static/cup-white.png
```

**正确的路径**：`/static/cup-white.png`（注意开头有斜杠 `/`）

**错误的路径**：
- ❌ `static/cup-white.png`（缺少开头斜杠）
- ❌ `/static/cup-placeholder.png`（文件名错误）
- ❌ `./static/cup-white.png`（不要用相对路径）

---

### 第4步：查看元素样式

在开发者工具中：

1. 点击左上角的 **调试器（Wxml）** 标签
2. 找到 `<image class="cup-image">`
3. 查看右侧的样式面板

**应该看到**：
```scss
.cup-image {
  width: 90%;
  height: 90%;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
```

**检查**：
- width 和 height 是否有值
- 父容器 `.viewer-container` 的 height 是否为 650rpx

---

### 第5步：简化测试

临时修改组件，使用**固定的网络图片**测试：

#### 修改 `cup-360-viewer.vue`：

```javascript
initFrames() {
  // 使用一个网络图片测试
  this.frames = ['https://via.placeholder.com/800x800.png?text=Test+Cup'];
  this.totalFrames = 1;
  
  console.log('测试图片:', this.frames[0]);
}
```

**如果网络图片能显示**：说明是本地图片路径问题。

**如果网络图片也不显示**：说明是组件或样式问题。

---

## 🛠️ 常见解决方案

### 方案1：使用绝对路径（推荐）

```javascript
initFrames() {
  this.frames = ['/static/cup-white.png'];
  this.totalFrames = 1;
}
```

### 方案2：使用 require（适用于本地图片）

```javascript
initFrames() {
  this.frames = [require('@/static/cup-white.png')];
  this.totalFrames = 1;
}
```

### 方案3：检查图片格式

确保图片：
- ✅ 格式：PNG 或 JPG
- ✅ 大小：不超过 2MB
- ✅ 尺寸：建议 800x800px
- ✅ 文件名：不包含中文或特殊字符

---

## 🎯 快速测试代码

### 临时替换组件内容测试

在 `cup-360-viewer.vue` 的 `<template>` 中临时添加：

```vue
<template>
  <view class="cup-360-viewer">
    <!-- 直接显示图片测试 -->
    <image 
      class="cup-image" 
      src="/static/cup-white.png" 
      mode="aspectFit"
    />
    
    <!-- 显示调试信息 -->
    <view class="debug-info">
      <text>frames数量: {{ frames.length }}</text>
      <text>当前帧: {{ currentFrame }}</text>
    </view>
    
    <!-- 原有内容... -->
  </view>
</template>

<style>
.debug-info {
  position: absolute;
  top: 10rpx;
  left: 10rpx;
  background: rgba(0,0,0,0.7);
  color: white;
  padding: 10rpx;
  font-size: 20rpx;
  display: flex;
  flex-direction: column;
  gap: 5rpx;
  z-index: 999;
}
</style>
```

**如果直接写死的图片能显示**：说明动态绑定有问题。

---

## 💡 其他可能的原因

### 1. 页面没有正确导航到 DIY 页面

检查主页的跳转代码：

```javascript
// pages/culturalTour/culturalTour.vue
gotoDIY(){
  uni.navigateTo({
    url: '/subpkg/My-DIY/My-DIY'  // 确保路径正确
  })
}
```

### 2. 组件没有正确注册

检查 `My-DIY.vue`：

```vue
<script>
import Cup360Viewer from './components/cup-360-viewer.vue';

export default {
  components: {
    Cup360Viewer  // 注意大小写
  },
  // ...
}
</script>
```

### 3. uni-icons 图标库未安装

如果提示 `uni-icons` 找不到：

```bash
npm install @dcloudio/uni-ui
```

---

## 📸 预期效果截图

正常显示时应该看到：

```
┌─────────────────────────────┐
│        360° 预览            │
│  ┌───────────────────────┐  │
│  │                       │  │
│  │   [马克杯图片显示]    │  │
│  │                       │  │
│  │    [自动旋转按钮]     │  │
│  └───────────────────────┘  │
└─────────────────────────────┘
```

---

## 🆘 如果都不行

1. **清除缓存**：
   - 微信开发者工具 → 工具 → 清除缓存 → 清除全部缓存
   - 重启开发者工具

2. **重新编译**：
   - 修改任意代码触发热更新
   - 或点击 "编译" 按钮

3. **检查基础库版本**：
   - 确保基础库版本 ≥ 2.0.0
   - 在 project.config.json 中查看

4. **提供具体错误信息**：
   - 控制台的完整报错
   - Network 标签的请求状态
   - 调试器中的元素结构截图

---

## ✅ 成功标志

当问题解决后，你应该能看到：

- ✅ 马克杯图片正常显示
- ✅ 控制台有 "初始化序列帧" 日志
- ✅ Network 中 cup-white.png 状态为 200
- ✅ 点击上传图案后，图案能叠加显示
- ✅ 颜色选择功能正常

如果还有问题，请提供：
1. 控制台截图
2. Network 标签截图  
3. Wxml 结构截图

我会进一步帮你排查！🚀

