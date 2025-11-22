<template>
  <view class="product-card" @click="productBoxHandler">
    <view class="img-box">
      <image 
        :src="product.image || 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'" 
        mode="aspectFit" 
        class="card-image"
      ></image>
    </view>
    
    <view class="info-box">
      <view class="title">{{ product.name }}</view>
      
      <view class="cate-tag">
        <view class="tag-view" v-for="(item, i) in product.tags.slice(0, 4)" :key="i">
          <uni-tag 
            :circle="true" 
            :text="item.name" 
            size="mini" 
            :custom-style="`background-color: ${item.color}; border-color: ${item.color}; color: #fff; font-size: 18rpx`"
          />
        </view>
      </view>
      
      <view class="footer">
        <view class="price">￥{{ product.price }}</view>
        <view class="cart-button" @click.stop="onCartButtonClick">
          +购物车
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: "my-product-card",
  props: {
    product: {
      type: Object,
      required: true
    },
    isLoggedIn: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {};
  },
  methods: {
    // 点击整个卡片
    productBoxHandler() {
      this.$emit('click');
    },
    
    // 点击 "加入购物车" 按钮
    onCartButtonClick() {
      if (this.isLoggedIn) {
        this.$emit('add-to-cart', this.product);
      } else {
        this.$emit('require-login');
      }
    }
  }
};
</script>

<style lang="scss" scoped>
.product-card {
  display: flex;
  flex-direction: column;
  background-color: #fff;
  overflow: hidden; 
  width: 100%;
  min-width: 0; 
  border-radius: 25rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;

  &:active {
    transform: translateY(-4rpx);
    box-shadow: 0 8rpx 25rpx rgba(0, 0, 0, 0.15);
  }

  .img-box {
    width: 100%;
    height: 300rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    background-color: #f7f7f7;

    .card-image {
      width: 100%;
      height: 100%;
    }
  }

  .info-box {
    display: flex;
    flex-direction: column;
    padding: 15rpx 20rpx;
    flex: 1;
    // ⭐ 关键修改 1：确保父级容器本身也是溢出隐藏的，否则子级 100% 会失效
    overflow: hidden; 
    min-width: 0;

    .title {
      // ⭐ 关键修改 2：明确 block 属性，防止 flex 干扰
      display: block;
      width: 100%;
      padding-bottom: 5rpx;
      font-size: 28rpx;
      font-weight: bold;
      line-height: 1.4;
      
      // 单行省略的标准写法
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .cate-tag {
      display: flex;
      flex-wrap: wrap;
      padding: 10rpx 0;
      min-width: 0;
      
      .tag-view {
        margin-right: 10rpx;
        margin-bottom: 5rpx;
      }
    }

    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-top: 10rpx;
      padding-bottom: 10rpx;
      min-width: 0;
    }

    .price {
      color: #E27B50;
      font-weight: bold;
      font-size: 32rpx;
      flex-shrink: 0; 
    }

    .cart-button {
      padding: 8rpx 12rpx;
      background-color: #C9A063;
      border-radius: 30rpx;
      color: #fff;
      font-size: 24rpx;
      white-space: nowrap;
      flex-shrink: 0; 
      transition: background-color 0.2s;
      
      &:active {
        background-color: #b8925a;
      }
    }
  }
}
</style>