<template>
  <view class="product-card" @click="productBoxHandler">
    <!-- 图片 -->
    <view class="img-box">
      <image 
        :src="product.image || 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'" 
        mode="aspectFill" 
        class="card-image"
      ></image>
    </view>
    <view class="info-box">
      <!-- 标题 -->
      <view class="title">{{ product.name }}</view>
      <view class="cate-tag">
        <view class="tag-view" v-for="(item,i) in product.tags" :key="i">
          <uni-tag :circle="true" :text="item" size="mini" custom-style="background-color: #FFE3CD; border-color: #FFB97D; color: #C58A60; font-size: 18rpx"/>
        </view>
      </view>
      <view class="footer">
        <view class="price">￥{{ product.price }}</view>
        <view class="cart-button" @click.stop="onCartButtonClick">
          加入购物车
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  props: {
    product: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
    };
  },
  methods: {
    productBoxHandler() {
      this.$emit('click');
    },
    onCartButtonClick() {
      this.$emit('add-to-cart', this.product);
    }
  },
};
</script>

<style lang="scss">
.product-card {
  display: flex;
  flex-direction: column;
  background-color: #fff;
  overflow: hidden; 
  width: 100%;
  max-width: 350rpx;
  border-radius: 25rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.2);

  .img-box {
    width: 100%;
    height: 300rpx;
    display: flex;
    justify-content: center;
    align-items: center;
    overflow: hidden;
    border-radius: 25rpx;

    .card-image {
      width: 100%;
      height: 100%;
    }
  }

  .info-box {
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    margin: 0 20rpx;
    margin-top: 10rpx;
    width: calc(100% - 40rpx);
    overflow: hidden;

    .title {
      padding-bottom: 5rpx;
      width: 100%;
      font-weight: bold;
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
      flex-shrink: 0;
    }

    .cate-tag {
      display: flex;
      padding-bottom: 10rpx;
      .tag-view {
        padding-right: 10rpx;
      }
    }

    .footer {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding-bottom: 20rpx;
    }

    .price {
      color: #E27B50;
      font-weight: bold;
      min-width: 80rpx;
    }

    .cart-button {
      margin-left: auto;
      padding: 10rpx 20rpx;
      background-color: #578AFB;
      border-radius: 10rpx;
      color: #fff;
      font-size: 26rpx;
      white-space: nowrap;
    }
  }
}
</style>