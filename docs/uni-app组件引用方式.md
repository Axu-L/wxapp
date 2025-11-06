# uni-app 组件定义和引用方式

本文档介绍 uni-app 项目中组件的定义和引用方式。

## 🎯 组件存放位置

### 1. 全局组件
```
components/
├── my-product-card/           # 全局组件
│   └── my-product-card.vue
└── ...

wxcomponents/
├── my-3d-preview/             # 3D预览组件（微信小程序格式）
│   ├── my-3d-preview.wxml
│   ├── my-3d-preview.js
│   ├── my-3d-preview.wxss
│   └── my-3d-preview.json
└── ...
```

### 2. 页面级组件
```
pages/product/
├── product.vue
└── components/               # 页面私有组件
    └── product-item.vue

subpkg/My-3D/
├── My-3D.vue
└── components/               # 子包页面私有组件
    └── custom-control.vue
```

## 📋 组件引用方式

### 方式一：easycom 自动导入（推荐）

在 `pages.json` 中配置：

```json
{
  "easycom": {
    "autoscan": true,
    "custom": {
      "my-(.*)": "@/components/my-$1/my-$1.vue"
    }
  }
}
```

使用方式：
```vue
<template>
  <view>
    <!-- 直接使用，自动匹配 -->
    <my-product-card />
    <my-3d-preview />
  </view>
</template>
```

### 方式二：页面级手动配置

在页面的 `.json` 文件中配置：

```json
{
  "usingComponents": {
    "my-product-card": "/components/my-product-card/my-product-card",
    "custom-component": "./components/custom-component"
  }
}
```

使用方式：
```vue
<template>
  <view>
    <!-- 需要手动配置后使用 -->
    <my-product-card />
    <custom-component />
  </view>
</template>
```

### 方式三：全局注册（main.js）

在 `main.js` 中注册：

```javascript
import MyComponent from '@/components/my-component/my-component.vue'

Vue.component('my-component', MyComponent)
```

## 🔧 当前项目配置

### easycom 配置
```json
// pages.json
"easycom": {
  "autoscan": true,
  "custom": {
    "my-3d-preview": "@/wxcomponents/my-3d-preview/index",
    "my-(.*)": "@/components/my-$1/my-$1.vue"
  }
}
```

### 现有组件
- `my-product-card` - 产品卡片组件（全局）
- `my-3d-preview` - 3D预览组件（微信小程序格式）

## 🔧 xr-frame 实现方式

### ✅ 推荐方式：组件封装

对于 xr-frame 功能，**推荐封装成组件**，这样可以：

- 复用3D功能
- 更好的代码组织
- 组件级配置管理

```vue
<!-- My-3D.vue -->
<template>
  <view class="container">
    <!-- 使用3D预览组件 -->
    <my-3d-preview />
  </view>
</template>
```

组件实现：
```vue
<!-- components/my-3d-preview/my-3d-preview.vue -->
<template>
  <view class="my-3d-preview">
    <xr-scene bind:ready="handleReady">
      <!-- xr-frame 组件在这里使用 -->
    </xr-scene>
  </view>
</template>
```

组件配置：
```json
{
  "component": true,
  "usingComponents": {
    "xr-scene": "xr-frame",
    "xr-assets": "xr-frame",
    "xr-asset-material": "xr-frame",
    "xr-node": "xr-frame",
    "xr-mesh": "xr-frame",
    "xr-camera": "xr-frame",
    "xr-light": "xr-frame"
  },
  "renderer": "xr-frame"
}
```

组件配置（wxcomponents/my-3d-preview/index.json）：
```json
{
  "component": true,
  "usingComponents": {},
  "renderer": "xr-frame"
}
```

## 📝 使用建议

1. **常用组件** → 使用 easycom 全局自动导入
2. **页面专用组件** → 放在页面 components/ 目录，使用相对路径
3. **复杂组件** → 需要单独配置文件时使用页面级配置
4. **xr-frame 功能** → 封装成组件，便于复用和管理

## 🚀 开发服务器

运行开发服务器测试组件：

```bash
npm run dev
```

然后在微信开发者工具中查看效果。
