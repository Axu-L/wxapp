# 3D预览功能实现指南

## 方案选择

### 方案一：Three.js（真3D，推荐）⭐

**优点**：
- 真实的3D效果
- 支持手势旋转、缩放
- 可以加载3D模型文件（.gltf, .glb）
- 支持贴图、光照、材质

**缺点**：
- 需要引入 Three.js 库（约 600KB）
- 性能要求较高
- 学习成本较高

**安装步骤**：

```bash
# 方式1：安装 Three.js（原生）
npm install three

# 方式2：安装小程序适配版（推荐）
npm install threejs-miniprogram
```

**注意**: `miniprogram-gl` 包不存在，请使用 `threejs-miniprogram` 代替！

**配置 manifest.json**：

```json
{
  "mp-weixin": {
    "lazyCodeLoading": "requiredComponents",
    "usingComponents": true
  }
}
```

---

### 方案二：序列帧图片（伪3D，简单实用）⭐⭐⭐

**优点**：
- 实现简单，无需复杂库
- 性能好，兼容性强
- 开发成本低

**缺点**：
- 不是真3D，只是预渲染的图片序列
- 图片资源较大（建议使用CDN）
- 旋转角度有限

**实现思路**：

1. **准备序列帧**：
   - 使用 Blender、C4D 等3D软件渲染马克杯的 36 个角度
   - 每个角度旋转 10度（360° / 36 = 10°）
   - 导出为 PNG 或 WebP 格式

2. **代码实现**：

```vue
<template>
  <view class="viewer-360">
    <image 
      :src="currentFrame" 
      mode="aspectFit"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
    />
    <view class="angle-indicator">{{ currentAngle }}°</view>
  </view>
</template>

<script>
export default {
  data() {
    return {
      frames: [], // 36张序列帧图片URL
      currentIndex: 0,
      touchStartX: 0
    };
  },
  computed: {
    currentFrame() {
      return this.frames[this.currentIndex];
    },
    currentAngle() {
      return this.currentIndex * 10;
    }
  },
  mounted() {
    // 加载序列帧
    for (let i = 0; i < 36; i++) {
      this.frames.push(`https://cdn.example.com/cup/frame_${i}.png`);
    }
  },
  methods: {
    onTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
    },
    onTouchMove(e) {
      const delta = e.touches[0].clientX - this.touchStartX;
      const step = Math.floor(delta / 20); // 每移动20px切换一帧
      
      if (step !== 0) {
        this.currentIndex = (this.currentIndex + step + 36) % 36;
        this.touchStartX = e.touches[0].clientX;
      }
    }
  }
};
</script>
```

---

### 方案三：使用第三方3D查看服务

**推荐服务**：
- **Sketchfab API**：专业3D模型展示平台
- **云展3D**：国内3D展示服务
- **微信 XR-Frame**：微信官方XR框架（新）

**优点**：
- 专业稳定
- 功能强大
- 节省开发时间

**缺点**：
- 需要付费（部分）
- 依赖第三方服务

---

## 推荐的实现方案（序列帧）

考虑到小程序的性能和开发成本，**推荐使用序列帧方案**：

### 完整实现代码

创建 `cup-360-viewer.vue`：

```vue
<template>
  <view class="cup-360-viewer">
    <image 
      class="cup-image" 
      :src="currentFrame" 
      mode="aspectFit"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
    />
    
    <!-- 提示 -->
    <view v-if="showHint" class="hint">
      <uni-icons type="hand-up" size="30" color="#D9BDA6"></uni-icons>
      <text>左右拖动查看</text>
    </view>
    
    <!-- 角度指示器 -->
    <view class="angle-indicator">
      <text>{{ currentAngle }}°</text>
    </view>
    
    <!-- 自动旋转控制 -->
    <view class="control-btn" @click="toggleAutoRotate">
      <uni-icons 
        :type="autoRotate ? 'loop' : 'loop'" 
        size="24" 
        :color="autoRotate ? '#D9BDA6' : '#999'"
      ></uni-icons>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    // 序列帧图片数组
    frames: {
      type: Array,
      default: () => []
    },
    // 总帧数
    totalFrames: {
      type: Number,
      default: 36
    }
  },
  data() {
    return {
      currentIndex: 0,
      touchStartX: 0,
      isDragging: false,
      autoRotate: false,
      rotateTimer: null,
      showHint: true
    };
  },
  computed: {
    currentFrame() {
      if (this.frames.length > 0) {
        return this.frames[this.currentIndex];
      }
      // 默认图片
      return '/static/cup-default.png';
    },
    currentAngle() {
      return Math.round((this.currentIndex / this.totalFrames) * 360);
    }
  },
  mounted() {
    // 3秒后隐藏提示
    setTimeout(() => {
      this.showHint = false;
    }, 3000);
  },
  beforeDestroy() {
    this.stopAutoRotate();
  },
  methods: {
    onTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.isDragging = true;
      this.stopAutoRotate();
      this.showHint = false;
    },
    
    onTouchMove(e) {
      if (!this.isDragging) return;
      
      const delta = e.touches[0].clientX - this.touchStartX;
      const sensitivity = 15; // 灵敏度：每移动15px切换一帧
      const step = Math.floor(delta / sensitivity);
      
      if (step !== 0) {
        this.currentIndex = (this.currentIndex - step + this.totalFrames) % this.totalFrames;
        this.touchStartX = e.touches[0].clientX;
      }
    },
    
    onTouchEnd() {
      this.isDragging = false;
    },
    
    // 切换自动旋转
    toggleAutoRotate() {
      this.autoRotate = !this.autoRotate;
      
      if (this.autoRotate) {
        this.startAutoRotate();
      } else {
        this.stopAutoRotate();
      }
    },
    
    // 开始自动旋转
    startAutoRotate() {
      this.stopAutoRotate();
      this.rotateTimer = setInterval(() => {
        this.currentIndex = (this.currentIndex + 1) % this.totalFrames;
      }, 50); // 每50ms切换一帧
    },
    
    // 停止自动旋转
    stopAutoRotate() {
      if (this.rotateTimer) {
        clearInterval(this.rotateTimer);
        this.rotateTimer = null;
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.cup-360-viewer {
  position: relative;
  width: 100%;
  height: 100%;
  background: linear-gradient(to bottom, #F5F0E8, #EBE4D8);
  border-radius: 20rpx;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cup-image {
  width: 100%;
  height: 100%;
}

.hint {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15rpx;
  padding: 30rpx;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 20rpx;
  animation: fadeIn 0.5s;
  
  text {
    font-size: 24rpx;
    color: #8B7355;
  }
}

.angle-indicator {
  position: absolute;
  top: 20rpx;
  right: 20rpx;
  padding: 10rpx 20rpx;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 30rpx;
  backdrop-filter: blur(10rpx);
  
  text {
    font-size: 24rpx;
    color: #8B7355;
    font-weight: bold;
  }
}

.control-btn {
  position: absolute;
  bottom: 20rpx;
  right: 20rpx;
  width: 80rpx;
  height: 80rpx;
  background: rgba(255, 255, 255, 0.9);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4rpx 15rpx rgba(0, 0, 0, 0.1);
  
  &:active {
    transform: scale(0.95);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translate(-50%, -60%);
  }
  to {
    opacity: 1;
    transform: translate(-50%, -50%);
  }
}
</style>
```

### 使用方法

```vue
<template>
  <view class="diy-page">
    <cup-360-viewer :frames="cupFrames" />
  </view>
</template>

<script>
import Cup360Viewer from './components/cup-360-viewer.vue';

export default {
  components: { Cup360Viewer },
  data() {
    return {
      cupFrames: []
    };
  },
  mounted() {
    // 加载序列帧
    this.loadFrames();
  },
  methods: {
    loadFrames() {
      const baseUrl = 'https://your-cdn.com/cup/';
      for (let i = 0; i < 36; i++) {
        this.cupFrames.push(`${baseUrl}frame_${i.toString().padStart(2, '0')}.png`);
      }
    }
  }
};
</script>
```

---

## 序列帧制作工具

### 1. 在线工具
- **Spline**：https://spline.design （免费，易用）
- **Vectary**：https://www.vectary.com （在线3D建模）

### 2. 专业软件
- **Blender**（免费）：
  1. 导入马克杯模型
  2. 设置相机环绕动画（36帧）
  3. 批量渲染输出

### 3. AI生成
- **Luma AI**：用照片生成3D模型
- **Polycam**：手机扫描生成3D

---

## 性能优化建议

1. **图片优化**：
   - 使用 WebP 格式（比 PNG 小 30%）
   - 压缩质量 80-90%
   - 尺寸建议：800x800px

2. **懒加载**：
   - 预加载前3帧
   - 其他帧按需加载

3. **CDN加速**：
   - 使用腾讯云/阿里云 CDN
   - 配置图片压缩

4. **缓存策略**：
   - 将序列帧缓存到本地
   - 下次访问直接读取

---

## 总结

- **简单快速**：序列帧方案（推荐）
- **专业效果**：Three.js 方案
- **省心省力**：第三方服务

根据你的项目需求和团队技术栈选择合适的方案！

