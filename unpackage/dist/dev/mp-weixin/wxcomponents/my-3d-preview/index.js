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
