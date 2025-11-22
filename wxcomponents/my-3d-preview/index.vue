<template>
<uni-shadow-root class="my-3d-preview-index"><xr-scene id="xr-scene" @ready="handleReady" :disable-scroll="disableScroll" :width="width" :height="height">
  
  <xr-assets @progress="handleAssetsProgress" @loaded="handleAssetsLoaded">
    
    <xr-asset-load type="env-data" asset-id="env1" src="https://mmbizwxaminiprogram-1258344707.cos.ap-guangzhou.myqcloud.com/xr-frame/demo/env-test.bin"></xr-asset-load>
    
    <xr-asset-load type="gltf" asset-id="gltf-damageHelmet" src="https://mmbizwxaminiprogram-1258344707.cos.ap-guangzhou.myqcloud.com/xr-frame/demo/damage-helmet/index.gltf"></xr-asset-load>
  </xr-assets>

  
  <xr-env env-data="env1"></xr-env>

  
  <xr-node>
    
    <xr-node node-id="camera-target" position="0 0 0"></xr-node>

    
    <xr-gltf node-id="gltf-damageHelmet" position="0 0 0" rotation="0 0 0" scale="1.2 1.2 1.2" model="gltf-damageHelmet"></xr-gltf>

    
    <xr-camera id="camera" node-id="camera" position="0 0 3" clear-color="0.925 0.925 0.925 1" near="0.1" far="2000" target="camera-target" background="skybox" camera-orbit-control></xr-camera>
  </xr-node>

  
  <xr-node node-id="lights">
    <xr-light type="ambient" color="1 1 1" intensity="0.3"></xr-light>
    <xr-light type="directional" rotation="40 180 0" color="1 1 1" intensity="2"></xr-light>
  </xr-node>
</xr-scene></uni-shadow-root>
</template>

<script>

global['__wxVueOptions'] = {components:{}}

global['__wxRoute'] = 'my-3d-preview/index'
// 3D场景预览组件 - 参照XR-FRAME官方指南实现
Component({
  properties: {
    // 示例属性（按官方demo保留）
    a: Number,
    // 尺寸控制属性
    width: Number,
    height: Number,
    // 滚动控制
    disableScroll: {
      type: Boolean,
      value: true
    }
  },

  data: {
    loaded: false
  },

  lifetimes: {
    attached() {
      console.log('data.a', this.data.a); // 按官方demo输出
    }
  },

  methods: {
    // XR场景就绪事件
    handleReady({detail}) {
      this.scene = detail.value;
      console.log('scene', detail.value);
    },

    // 资源加载进度
    handleAssetsProgress({detail}) {
      console.log('assets progress', detail.value);
    },

    // 资源加载完成
    handleAssetsLoaded({detail}) {
      console.log('assets loaded', detail.value);
      this.setData({loaded: true});
    }
  }
});
export default global['__wxComponents']['my-3d-preview/index']
</script>
<style platform="mp-weixin">
/* 3D场景预览组件样式 */
</style>