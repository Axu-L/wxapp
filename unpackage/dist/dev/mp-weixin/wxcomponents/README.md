# 微信小程序组件库

## my-3d-preview 组件

### 功能描述
3D场景预览组件，完全参照微信小程序XR-FRAME官方开发指南实现。展示金属头盔GLTF模型，包含完整的PBR材质渲染和环境光照效果。

### 使用方法

1. **页面配置**（pages.json）：
```json
{
  "path": "My-3D/My-3D",
  "usingComponents": {
    "my-3d-preview": "wxcomponents/my-3d-preview"
  },
  "renderer": "xr-frame"
}
```

2. **页面使用**：
```xml
<!-- My-3D.vue -->
<template>
  <view class="container">
    <!-- 3D预览组件 - 参照XR-FRAME官方指南使用 -->
    <my-3d-preview a="{{123}}" />
  </view>
</template>
```

### 组件特性
- ✅ **GLTF模型加载**：金属头盔3D模型（完整PBR材质）
- ✅ **环境渲染**：HDR环境光照 + 天空盒背景
- ✅ **相机控制**：轨道控制器（拖拽旋转视角）
- ✅ **专业灯光**：环境光 + 方向光双重照明
- ✅ **资源管理**：自动加载进度和错误处理
- ✅ **标准实现**：完全遵循XR-FRAME官方指南

### 技术架构

**组件结构**（按XR-FRAME官方指南）：
```xml
<xr-scene id="xr-scene" bind:ready="handleReady">
  <xr-assets bind:loaded="handleAssetsLoaded">
    <xr-asset-load type="env-data" asset-id="env1" src="..." />
    <xr-asset-load type="gltf" asset-id="gltf-damageHelmet" src="..." />
  </xr-assets>

  <xr-env env-data="env1" />

  <xr-node>
    <xr-gltf model="gltf-damageHelmet" />
    <xr-camera camera-orbit-control="" />
  </xr-node>

  <xr-node node-id="lights">
    <xr-light type="ambient" />
    <xr-light type="directional" />
  </xr-node>
</xr-scene>
```

**事件处理**：
- `handleReady`：场景初始化完成
- `handleAssetsProgress`：资源加载进度
- `handleAssetsLoaded`：资源加载完成

### 开发指南对照

本组件完全按照[XR-FRAME官方开发指南](https://developers.weixin.qq.com/miniprogram/dev/framework/xr-frame/#新建一个XR组件)实现：

1. ✅ **新建XR组件**：使用标准组件结构
2. ✅ **在页面中使用**：正确配置renderer和usingComponents
3. ✅ **添加物体**：GLTF模型加载和渲染
4. ✅ **来点颜色和灯光**：环境光照和方向光
5. ✅ **有点寡淡，加上图像**：环境数据和天空盒
6. ✅ **让场景更丰富，环境数据**：完整的环境渲染

### 注意事项
- 需要在微信开发者工具中开启3D支持
- 确保小程序基础库版本 >= 2.32.0
- 页面必须配置 `"renderer": "xr-frame"`
- 模型资源从腾讯云COS公共资源加载

### 文件结构
```
wxcomponents/my-3d-preview/
├── index.wxml    # XR场景模板（参照官方指南）
├── index.js      # 组件逻辑（标准事件处理）
├── index.wxss    # 样式文件（最小化）
└── index.json    # 配置（renderer: xr-frame）
```

### 官方资源
- **开发指南**: https://developers.weixin.qq.com/miniprogram/dev/framework/xr-frame/
- **GLTF模型**: 腾讯云COS金属头盔模型
- **环境数据**: 测试用HDR环境数据
