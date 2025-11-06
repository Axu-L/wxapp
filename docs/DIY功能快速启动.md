# DIY 功能快速启动指南

## ✅ 当前状态

已完成的功能：
- ✅ DIY 页面框架
- ✅ 360° 序列帧查看器组件
- ✅ 颜色选择功能
- ✅ 图案上传功能
- ✅ 预设图案选择
- ✅ 草稿保存
- ✅ 加入购物车
- ✅ 主页跳转绑定

## 🚀 快速启动（3步）

### 第1步：准备占位图片（可选）

**临时测试方案**：

在 `cup-360-viewer.vue` 中，已经设置了占位图：

```javascript
currentFrame() {
  if (this.frames.length > 0) {
    return this.frames[this.currentIndex];
  }
  // 默认占位图
  return '/static/cup-placeholder.png';
}
```

**两种选择**：

#### A. 暂时跳过（推荐，快速测试）
不做任何操作，直接进行第2步。虽然没有马克杯图片，但其他功能都能正常使用。

#### B. 添加占位图
1. 下载一张白色马克杯图片
2. 重命名为 `cup-placeholder.png`
3. 放到 `/static/` 目录

**免费下载地址**：
- https://www.freepik.com/free-psd/white-mug-mockup_1028229.htm
- https://www.pexels.com/search/white%20mug/

---

### 第2步：测试功能

1. **刷新微信开发者工具**
2. **点击主页的"DIY"图标**
3. **测试以下功能**：
   - ✅ 选择不同颜色
   - ✅ 上传图案
   - ✅ 选择预设图案
   - ✅ 保存草稿
   - ✅ 加入购物车

---

### 第3步：配置序列帧（可选）

如果需要真实的 360° 旋转效果，参考 `/docs/如何制作序列帧.md`

---

## 🎯 修改配置

### 1. 修改预设图案

编辑 `My-DIY.vue`:

```javascript
presetPatterns: [
  { name: '李白诗句', url: '/static/c1.png' },
  { name: '杜甫诗句', url: '/static/c2.png' },
  // 添加更多预设图案...
]
```

确保对应的图片文件存在于 `/static/` 目录。

---

### 2. 修改颜色选项

编辑 `My-DIY.vue`:

```javascript
colorOptions: [
  { name: '纯白', value: '#FFFFFF' },
  { name: '米黄', value: '#F5E6D3' },
  // 添加或修改颜色...
]
```

---

### 3. 加载真实序列帧

编辑 `cup-360-viewer.vue` 的 `initFrames` 方法：

```javascript
initFrames() {
  this.frames = [];
  
  // 使用 CDN 上的序列帧
  const baseUrl = 'https://your-cdn.com/cup-frames/white/';
  for (let i = 0; i < this.totalFrames; i++) {
    const frameNumber = i.toString().padStart(2, '0');
    this.frames.push(`${baseUrl}frame_${frameNumber}.png`);
  }
}
```

**步骤**：
1. 制作36张序列帧（参考 `/docs/如何制作序列帧.md`）
2. 上传到腾讯云 COS 或其他 CDN
3. 替换上面的 `baseUrl`

---

## 🐛 常见问题

### Q1: 点击 DIY 没有反应

**检查**：
- 确保 `pages.json` 中已配置 My-DIY 路由
- 查看控制台是否有错误

**解决**：
```json
// pages.json 的 subPackages 中应该有：
{
  "path": "My-DIY/My-DIY",
  "style": {
    "navigationBarTitleText": "DIY定制",
    "navigationStyle": "custom"
  }
}
```

---

### Q2: 图片不显示

**原因**：图片路径不对或文件不存在

**解决**：
1. 检查 `/static/` 目录下是否有对应图片
2. 或临时使用网络图片：
```javascript
currentFrame() {
  return 'https://via.placeholder.com/800x800.png?text=Cup';
}
```

---

### Q3: 上传图片后没有预览

**检查**：`cup-360-viewer.vue` 中的 `design-overlay` 样式

**调整位置**：
```scss
.design-overlay {
  position: absolute;
  top: 50%;
  left: 50%;
  width: 40%;    // 调整图案大小
  height: 40%;
  margin-left: -20%;
  margin-top: -10%;
}
```

---

### Q4: 想要禁用自动旋转

修改 `cup-360-viewer.vue` 的 `mounted`:

```javascript
mounted() {
  this.initFrames();
  // 注释掉自动旋转
  // this.startAutoRotate();
}
```

---

## 📦 无需 npm 安装

**好消息**：当前的序列帧方案完全不需要安装任何 npm 包！

- ❌ 不需要 `three`
- ❌ 不需要 `miniprogram-gl`（此包不存在）
- ❌ 不需要 `threejs-miniprogram`
- ✅ 纯原生实现，零依赖

---

## 🎨 自定义样式

### 修改背景渐变

编辑 `My-DIY.vue`:

```scss
.diy-page {
  background: linear-gradient(to bottom, #FFFBF5, #FFF8EF);
  // 改成你喜欢的颜色
}
```

### 修改按钮颜色

```scss
.buy-btn {
  background: linear-gradient(135deg, #D9A97A 0%, #C89065 100%);
  // 改成你的主题色
}
```

---

## 📱 功能演示路径

```
主页（风雅轩）
  ↓ 点击 "DIY"
DIY 定制页面
  ├── 360° 预览区
  │   ├── 左右拖动旋转
  │   ├── 自动旋转开关
  │   └── 重置视角
  ├── 杯身颜色选择
  │   └── 8种预设颜色
  ├── 设计图案
  │   ├── 上传自定义图案
  │   └── 选择预设图案
  └── 底部操作
      ├── 保存草稿
      └── 加入购物车
```

---

## ✅ 下一步优化建议

1. **制作序列帧**
   - 使用 Spline（最简单）
   - 或 Blender（专业效果）

2. **配置 CDN**
   - 腾讯云 COS
   - 或阿里云 OSS

3. **添加更多产品**
   - 扩展到 T恤、帆布袋等
   - 每个产品一套序列帧

4. **后端集成**
   - 保存用户设计到数据库
   - 实现真实的购物车功能

---

## 🎓 相关文档

- `/docs/如何制作序列帧.md` - 序列帧制作详细教程
- `/docs/3D-preview-setup.md` - 3D预览方案对比
- `/static/README-占位图.md` - 占位图准备说明

---

## 💡 小贴士

- 开发阶段可以先不准备图片，功能测试完全没问题
- 序列帧制作可以慢慢来，先把业务逻辑跑通
- 如果预算有限，单张占位图也能提供不错的体验

---

需要帮助？随时提问！🚀

