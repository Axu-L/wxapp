# My-3D 页面使用指南

## 概述

My-3D 页面是基于微信小程序 xr-frame 框架实现的 GLTF 3D 模型预览功能，为用户提供沉浸式的三维模型展示体验。

## 功能特性

### 🎯 核心功能
- **3D 几何体预览**：内置立方体、球体、圆柱体、圆锥体，无需外部文件
- **GLTF 模型加载**：支持加载和显示标准的 GLTF/GLB 格式三维模型
- **多模型切换**：内置多个示例模型，支持快速切换预览
- **实时变换控制**：提供缩放、旋转等模型变换控制
- **材质颜色控制**：8 种预设颜色，支持实时材质切换
- **多种视角**：支持正面、侧面、俯视等多种预设视角
- **动画播放**：支持模型自动旋转动画
- **交互响应**：支持点击模型的交互反馈

### 🎨 界面组成

#### 3D 场景区域
- 占据屏幕 70% 的高度
- 支持全屏 3D 渲染
- 包含加载状态和错误处理提示

#### 控制面板
- **模型选择**：横向滚动选择不同的 3D 模型
- **变换控制**：
  - 缩放滑块 (0.1x - 3.0x)
  - 旋转 Y 轴滑块 (-180° - 180°)
- **视角控制**：
  - 正面视图
  - 侧面视图
  - 俯视视图
  - 重置视图
- **动画控制**：
  - 开始/停止自动旋转动画

## 技术实现

### xr-frame 组件架构

```xml
<xr-frame>
  <xr-scene>
    <xr-env />        <!-- 环境和天空盒 -->
    <xr-camera />     <!-- 相机设置 -->
    <xr-light />      <!-- 灯光系统 -->
    <xr-gltf />       <!-- GLTF 模型 -->
  </xr-scene>
</xr-frame>
```

### 关键组件说明

#### xr-gltf 组件
- `model`: GLTF 模型文件的 URL
- `position`: 模型位置 [x, y, z]
- `scale`: 模型缩放 [x, y, z]
- `rotation`: 模型旋转 [x, y, z] (弧度制)

#### 事件处理
- `@load`: 模型加载完成事件
- `@error`: 模型加载失败事件
- `@click`: 模型点击事件

## 使用方法

### 1. 进入页面
通过小程序导航进入 `subpkg/My-3D/My-3D` 页面

### 2. 模型选择
- 在"模型选择"区域点击不同的模型缩略图
- 系统会自动加载并显示选中的 3D 模型

### 3. 变换控制
- **缩放**：拖动缩放滑块调整模型大小 (0.1x - 3.0x)
- **旋转**：拖动旋转滑块调整 Y 轴旋转角度 (-180° - 180°)

### 4. 材质控制
- **颜色选择**：点击颜色调色板中的任意颜色
- **实时预览**：选择的颜色会立即应用到 3D 模型上
- **8 种预设颜色**：包括经典橙、深木色、瓷白色、青花蓝、古铜色、翡翠绿、朱砂红、鎏金色

### 5. 视角切换
点击视角控制按钮快速切换到预设视图：
- **正面**：从前方观察模型
- **侧面**：从侧方观察模型
- **俯视**：从上方观察模型
- **重置**：恢复默认视角和变换

### 6. 动画播放
- 点击"开始动画"按钮启动自动旋转
- 点击"停止动画"按钮停止旋转
- 动画速度：每 50ms 旋转 2°

### 7. 交互操作
- 点击 3D 模型会显示交互提示
- 支持触摸手势进行基础交互

## 示例模型

当前内置的示例模型包括：

### 内置几何体（无需外部文件）
1. **立方体**
   - 基础的正方体几何体
   - 支持实时材质颜色切换

2. **球体**
   - 光滑的球形几何体
   - 适合展示光影效果

3. **圆柱体**
   - 标准的圆柱形状
   - 包含顶面和底面

4. **圆锥体**
   - 锥形几何体
   - 从圆形底部逐渐收缩到顶点

### GLTF 模型（需要网络连接）
如需加载外部 GLTF 文件，可以替换模型列表中的 URL：

```javascript
{
  name: '自定义模型',
  url: 'https://your-domain.com/model.gltf',
  thumbnail: '/static/thumbnails/custom.png'
}
```

## 技术要求

### 设备兼容性
- **iOS**: iOS 12.0+
- **Android**: Android 7.0+
- **微信版本**: 8.0.20+

### 网络要求
- **内置几何体模式**：完全离线使用，无需网络
- **GLTF 模型模式**：需要网络连接加载外部模型文件
- 支持 HTTPS 协议的模型资源

### 性能考虑
- 推荐在较新设备上使用
- 复杂模型可能需要较长时间加载
- 大文件模型建议优化压缩

## 故障排除

### 常见问题

#### 1. 模型加载失败
**现象**: 显示"模型加载失败，请检查网络连接"
**解决方案**:
- 检查网络连接
- 确认模型 URL 可访问
- 点击"重新加载"按钮重试

#### 2. 3D 场景不显示
**现象**: 场景区域空白或显示错误
**解决方案**:
- 检查设备是否支持 xr-frame
- 更新微信到最新版本
- 重启小程序

#### 3. 控制无效
**现象**: 滑块和按钮操作无响应
**解决方案**:
- 确认模型已完全加载完成
- 检查控制面板是否正确显示

### 调试信息
控制台会输出以下关键信息：
- `XR场景已就绪`: xr-frame 初始化成功
- `3D模型加载完成`: 模型加载成功
- `开始旋转动画/停止动画`: 动画状态变化

## 扩展开发

### 添加新模型
在 `modelList` 数组中添加新模型配置：

```javascript
{
  name: '新模型名称',
  url: 'https://example.com/model.gltf',
  thumbnail: '/static/thumbnails/model.png'
}
```

### 自定义控制
扩展变换控制，支持更多变换类型：
- X/Y/Z 轴独立旋转
- 位置移动
- 材质属性调整

### 高级功能
- 模型动画控制
- 多模型场景
- AR 增强现实
- 模型导出分享

## 参考资料

- [微信小程序 xr-frame 官方文档](https://developers.weixin.qq.com/miniprogram/dev/component/xr-frame/)
- [GLTF 格式规范](https://github.com/KhronosGroup/glTF)
- [Three.js GLTF 加载器](https://threejs.org/docs/#examples/en/loaders/GLTFLoader)

---

## 更新日志

### v2.0.0 (2025-01-04)
- ✅ **完全重构**：基于 xr-frame-demo 正确实现方式
- ✅ **组件架构**：使用微信小程序原生组件架构 (Component)
- ✅ **渲染器配置**：正确配置 `"renderer": "xr-frame"`
- ✅ **标准结构**：使用 xr-scene、xr-assets、xr-node 标准结构
- ✅ **资源管理**：使用 xr-assets 进行材质和资源管理
- ✅ **事件处理**：使用微信小程序标准事件处理方式
- ✅ **生命周期**：使用 Component lifetimes 而非 Vue 生命周期
- ✅ **PBR材质**：支持基于物理的渲染材质
- ✅ **阴影系统**：cast-shadow 和 receive-shadow 阴影效果
- ✅ **轨道控制**：camera-orbit-control 相机轨道控制
- ✅ **事件绑定修复**：修复 Component 中的事件绑定 (bind:tap, bind:change)

#### 🔧 技术实现详情

##### 组件架构
```javascript
Component({
  behaviors: [],
  properties: { a: Number },
  data: { /* 状态数据 */ },
  lifetimes: {
    attached() { /* 组件挂载 */ },
    detached() { /* 组件卸载 */ }
  },
  methods: {
    handleReady({detail}) { /* xr-scene就绪 */ },
    handleAssetsProgress({detail}) { /* 资源加载进度 */ },
    handleAssetsLoaded({detail}) { /* 资源加载完成 */ }
  }
})
```

##### 场景结构
```xml
<xr-scene bind:ready="handleReady">
  <xr-assets bind:progress="handleAssetsProgress" bind:loaded="handleAssetsLoaded">
    <xr-asset-material asset-id="standard-mat" effect="standard" uniforms="..." />
  </xr-assets>

  <xr-node>
    <!-- 地面 -->
    <xr-mesh geometry="plane" material="standard-mat" receive-shadow />
    <!-- 3D模型 -->
    <xr-mesh :geometry="currentModel" material="standard-mat" cast-shadow />
    <!-- 相机 -->
    <xr-camera camera-orbit-control />
  </xr-node>

  <xr-node node-id="lights">
    <xr-light type="ambient" />
    <xr-light type="directional" cast-shadow />
  </xr-node>
</xr-scene>
```

##### 配置文件
```json
{
  "component": true,
  "usingComponents": {},
  "renderer": "xr-frame"
}
```

##### 关键特性
- **xr-assets**: 统一资源管理系统
- **node-id**: 节点标识，用于场景管理
- **uniforms**: 材质参数传递
- **camera-orbit-control**: 相机轨道控制
- **cast-shadow/receive-shadow**: 阴影系统

##### 事件绑定 (Component)
在微信小程序Component中，事件绑定使用 `bind:` 前缀：
```xml
<!-- 点击事件 -->
bind:tap="handleTap"

<!-- 滑块变化事件 -->
bind:change="handleChange"

<!-- xr-frame事件 -->
bind:ready="handleReady"
bind:progress="handleProgress"
bind:loaded="handleLoaded"
```

### v1.1.0 (2025-01-04)
- ✅ 新增内置几何体预览（立方体、球体、圆柱体、圆锥体）
- ✅ 添加材质颜色控制系统（8种预设颜色）
- ✅ 优化加载逻辑，内置几何体无需网络连接
- ✅ 完善用户界面，增加颜色选择调色板

### v1.0.0 (2025-01-04)
- ✅ 实现基础 xr-frame + GLTF 3D 预览功能
- ✅ 添加模型选择、变换控制、视角切换
- ✅ 支持动画播放和交互反馈
- ✅ 完善的错误处理和加载状态
- ✅ 响应式设计，适配不同屏幕尺寸
