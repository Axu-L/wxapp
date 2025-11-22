<template>
  <view class="detail-container">
    <uni-nav-bar left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar color="#333333"
      backgroundColor="#FFFBF5" />

    <view class="swiper-wrapper">
      <swiper class="image-swiper" :autoplay="true" :interval="3000" :duration="500" :indicator-dots="true" :circular="true"
        indicator-color="rgba(0, 0, 0, 0.3)" indicator-active-color="#D9BDA6" @click="previewImage">
        <swiper-item v-for="(item, index) in product.swiper" :key="index">
          <image :src="item.imageUrl" mode="aspectFit" class="swiper-image"></image>
        </swiper-item>
      </swiper>
    </view>

    <view class="info-section">
      <view class="product-header">
        <view class="title">{{ product.name }}</view>
        <view class="divider-line"></view>
      </view>

      <view class="price-box">
        <view class="price-wrapper">
          <text class="price-symbol">¥</text>
          <text class="price-value">{{ product.price }}</text>
        </view>
        <view class="sales-info">已售 {{ product.sales || 0 }} 件</view>
      </view>

      <view class="tags-section">
        <view v-for="(tag, i) in product.tags" :key="i" class="custom-tag">
          {{ tag.name }}
        </view>
      </view>

      <view class="desc-wrapper">
        <view class="desc-title">商品详情</view>
        <view class="desc-content">{{ product.description }}</view>
      </view>
    </view>

    <view class="feature-section">
      <view class="feature-title">商品特色</view>
      <view class="feature-list">
        <view class="feature-item">
          <view class="feature-icon">✓</view>
          <view class="feature-text">匠心设计 · 品质保证</view>
        </view>
        <view class="feature-item">
          <view class="feature-icon">✓</view>
          <view class="feature-text">传统文化 · 现代工艺</view>
        </view>
        <view class="feature-item">
          <view class="feature-icon">✓</view>
          <view class="feature-text">环保材质 · 安全健康</view>
        </view>
      </view>
    </view>

    <view class="recommend-section">
      <view class="section-title">
        <view class="title-line"></view>
        <text class="title-text">相关推荐</text>
        <view class="title-line"></view>
      </view>
      
      <view class="product-list">
        <my-product-card 
          v-for="(item, i) in recommendList" 
          :key="i" 
          :product="item" 
          @click="goToDetail(item)"
          @add-to-cart="handleAddToCart" 
        />
      </view>

      <view class="loading-text">
        <text v-if="isLoading">正在加载中...</text>
        <text v-else-if="recommendList.length >= total && total > 0">—— 我是有底线的 ——</text>
        <text v-else-if="total === 0 && !isLoading">暂无相关推荐</text>
      </view>
    </view>

    <view class="fixed-footer" v-if="!showPopup && !showLogin">
      <view class="footer-icons">
        <view class="icon-item" @click="goToCart">
          <uni-icons type="cart" size="24" color="#8B7355"></uni-icons>
          <text>购物车</text>
        </view>
        <view class="icon-item">
          <uni-icons type="star" size="24" color="#8B7355"></uni-icons>
          <text>收藏</text>
        </view>
      </view>
      <button class="btn-cart" @click="onAddToCart">加入购物车</button>
      <button class="btn-buy" @click="onBuyNow">立即购买</button>
    </view>
    <!-- 规格弹窗：改用 uni-popup -->
    <uni-popup ref="popup" type="bottom" :safe-area="false" @change="onPopupChange">
      <view class="popup-content">
        <!-- 头部信息 -->
        <view class="popup-header">
          <image :src="product.swiper && product.swiper[0] ? product.swiper[0].imageUrl : ''" mode="aspectFill" class="popup-img"></image>
          <view class="popup-info">
            <view class="popup-price">
              <text class="symbol">¥</text>
              <text class="value">{{ product.price }}</text>
            </view>
            <view class="popup-selected">已选: {{ selectedCount }}件</view>
          </view>
          <view class="close-btn" @click="closePopup">
            <uni-icons type="closeempty" size="24" color="#999"></uni-icons>
          </view>
        </view>

        <!-- 规格内容区域 -->
        <view class="popup-body">
          <!-- 这里后续可以遍历规格列表 -->
          <view class="spec-section">
            <view class="spec-title">数量</view>
            <view class="count-selector">
              <view class="count-btn minus" :class="{ disabled: selectedCount <= 1 }" @click="changeCount(-1)">-</view>
              <view class="count-num">{{ selectedCount }}</view>
              <view class="count-btn plus" @click="changeCount(1)">+</view>
            </view>
          </view>
        </view>

        <!-- 底部按钮 -->
        <view class="popup-footer">
          <button class="popup-btn" :class="actionType === 'buy' ? 'btn-buy-now' : 'btn-add-cart'" @click="handlePopupConfirm">
            {{ actionType === 'buy' ? '立即支付' : '确定' }}
          </button>
        </view>
      </view>
    </uni-popup>

    <!-- 登录组件 -->
    <my-loginContainer v-model="showLogin" @success="onLoginSuccess" />
  </view>
</template>

<script>
  import {
    getGoodsDetail,
    getRecommend
  } from '../../api/api.js';
  import { mapGetters } from 'vuex';

  export default {
    data() {
      return {
        // 分页参数
        params: {
          page: 1,
          pageSize: 6,
          productId: '', // 当前商品ID
          categoryId: '' // 当前分类ID
        },
        total: 0, // 推荐商品总数
        isLoading: false, // 加载锁
        
        // 当前商品详情
        product: {},
        // 推荐商品列表 (动态获取)
        recommendList: [],
        
        // 规格弹窗相关
        showPopup: false,
        actionType: '', // 'cart' 或 'buy'
        selectedCount: 1,
        
        // 登录弹窗
        showLogin: false
      };
    },
    onLoad(option) {
      // 获取页面参数中的 ID
      if(option.id) {
        this.fetchPageData(option.id);
      }
    },
    // 核心：监听触底事件
    onReachBottom() {
      // 1. 如果已经加载完所有数据，直接返回
      if (this.recommendList.length >= this.total) return;
      // 2. 如果正在请求中，防止重复触发
      if (this.isLoading) return;
      
      // 3. 页码增加并请求下一页
      this.params.page++;
      this.getRecommendList();
    },

    computed: {
      ...mapGetters(['isLoggedIn'])
    },
    methods: {
      // 初始化页面所有数据
      async fetchPageData(productId) {
        uni.showLoading({
          title: '加载中...'
        });
        try {
          // 1. 获取商品详情
          this.product = await getGoodsDetail(productId);
          
          // 2. 初始化推荐列表参数
          this.params.productId = productId;
          // 确保 product.categoryId 存在，如果没有则不传或传默认值
          this.params.categoryId = this.product.categoryId || ''; 
          this.params.page = 1;
          
          // 3. 获取第一页推荐数据 (传入 true 表示是刷新/初始化)
          await this.getRecommendList(true);
          
        } catch (error) {
          console.error("加载数据失败:", error);
          uni.showToast({
            title: '加载失败',
            icon: 'none'
          });
        } finally {
          uni.hideLoading();
        }
      },

      // 获取推荐列表核心方法
      async getRecommendList(isRefresh = false) {
        this.isLoading = true;
        try {
          const res = await getRecommend(this.params);
          
          // 适配接口返回结构，假设结构为 res.data.goodsList
          const newItems = res.goodsList || [];
          this.total = res.total || 0;

          if (isRefresh) {
            // 如果是第一页，直接覆盖
            this.recommendList = newItems;
          } else {
            // 如果是翻页，追加到数组后面
            this.recommendList = [...this.recommendList, ...newItems];
          }
        } catch (err) {
          console.error("获取推荐失败", err);
          // 如果请求失败且是翻页，建议把 page 减回去
          if (!isRefresh) this.params.page--;
        } finally {
          this.isLoading = false;
        }
      },

      back() {
        uni.navigateBack({
          delta: 1,
        });
      },
      
      // 点击轮播图预览大图
      previewImage() {
        if (this.product.images && this.product.images.length) {
          uni.previewImage({
            urls: this.product.images,
            current: 0
          });
        }
      },

      // 跳转到其他商品详情
      goToDetail(product) {
        // 跳转时，页面会重新加载，onLoad 会再次触发
        uni.navigateTo({
          url: `/subpkg-home/product-detail/product-detail?id=${product.id}`
        });
      },

      // 跳转到购物车
      goToCart() {
        if (!this.isLoggedIn) {
          this.showLogin = true;
          return;
        }
        uni.navigateTo({
          url: '/subpkg-user/cart/cart'
        });
      },

      // 加入购物车 - 打开弹窗
      onAddToCart() {
        this.actionType = 'cart';
        this.$refs.popup.open();
      },

      // 立刻购买 - 打开弹窗
      onBuyNow() {
        this.actionType = 'buy';
        this.$refs.popup.open();
      },

      // 监听弹窗状态变化 (点击遮罩关闭时触发)
      onPopupChange(e) {
        this.showPopup = e.show;
      },

      // 关闭弹窗
      closePopup() {
        this.$refs.popup.close();
      },

      // 修改数量
      changeCount(delta) {
        const newCount = this.selectedCount + delta;
        if (newCount >= 1) {
          this.selectedCount = newCount;
        }
      },

      // 弹窗确认按钮
      handlePopupConfirm() {
        // 1. 验证登录
        if (!this.isLoggedIn) {
          this.$refs.popup.close(); // 先关闭规格弹窗
          // 延迟一点打开登录弹窗，确保动画不冲突
          setTimeout(() => {
            this.showLogin = true;
          }, 300);
          return;
        }

        if (this.actionType === 'cart') {
          // 执行加入购物车逻辑
          uni.showToast({
            title: `已加入 ${this.selectedCount} 件到购物车`,
            icon: 'success'
          });
          this.$emit && this.$emit('add-to-cart', { ...this.product, count: this.selectedCount });
          this.closePopup();
        } else if (this.actionType === 'buy') {
          // 执行立即购买逻辑
          uni.showToast({
            title: '正在跳转支付',
            icon: 'loading'
          });
          setTimeout(() => {
            uni.hideToast();
            uni.navigateTo({
              url: `/pages/order/confirm?id=${this.product.id}&count=${this.selectedCount}`
            });
            this.closePopup();
          }, 1000);
        }
      },

      // 处理子组件卡片上的加入购物车事件
      handleAddToCart(product) {
        uni.showToast({
          title: `已添加 ${product.name} 到购物车`,
          icon: 'success',
          duration: 1500
        });
      },

      // 登录成功回调
      onLoginSuccess() {
        this.showLogin = false;
        uni.showToast({
          title: '登录成功',
          icon: 'success'
        });
        // 登录成功后，可以考虑自动重新打开规格弹窗，或者让用户重新点击
        // 这里选择让用户重新点击，体验较自然
      }
    }
  };

</script>

<style lang="scss" scoped>
  $bg-color: #FFFBF5;
  $text-primary: #333;
  $text-secondary: #666;
  $text-price: #C85A3C;
  $primary-color: #D9BDA6;
  $accent-color: #8B7355;
  $border-radius: 20rpx;

  .detail-container {
    min-height: 100vh;
    background: linear-gradient(to bottom, #FFFBF5, #FFF8EF);
    padding-bottom: 140rpx;
    position: relative;
  }

  .swiper-wrapper {
    padding: 20rpx;
    margin-top: 20rpx;
  }

  .image-swiper {
    height: 650rpx;
    width: 100%;
    border-radius: $border-radius;
    overflow: hidden;
    box-shadow: 0 8rpx 30rpx rgba(217, 189, 166, 0.3);

    .swiper-image {
      width: 100%;
      height: 100%;
    }
  }

  .info-section {
    background: linear-gradient(135deg, #FFFFFF 0%, #FFF9F0 100%);
    margin: 20rpx;
    padding: 40rpx 30rpx;
    border-radius: $border-radius;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
    border: 1rpx solid rgba(217, 189, 166, 0.2);

    .product-header {
      margin-bottom: 30rpx;

      .title {
        font-size: 42rpx;
        font-weight: bold;
        color: $text-primary;
        line-height: 1.4;
        margin-bottom: 15rpx;
      }

      .divider-line {
        width: 100rpx;
        height: 4rpx;
        background: linear-gradient(to right, $primary-color, transparent);
        border-radius: 2rpx;
      }
    }

    .price-box {
      display: flex;
      align-items: baseline;
      justify-content: space-between;
      margin-bottom: 30rpx;
      padding: 20rpx 0;
      border-bottom: 1rpx dashed rgba(217, 189, 166, 0.3);

      .price-wrapper {
        display: flex;
        align-items: baseline;

        .price-symbol {
          font-size: 32rpx;
          color: $text-price;
          font-weight: bold;
          margin-right: 4rpx;
        }

        .price-value {
          font-size: 56rpx;
          color: $text-price;
          font-weight: bold;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
      }

      .sales-info {
        font-size: 24rpx;
        color: $text-secondary;
        padding: 8rpx 16rpx;
        background-color: rgba(217, 189, 166, 0.15);
        border-radius: 20rpx;
      }
    }

    .tags-section {
      display: flex;
      flex-wrap: wrap;
      gap: 16rpx;
      margin-bottom: 30rpx;

      .custom-tag {
        padding: 10rpx 24rpx;
        background: linear-gradient(135deg, #FFE8D6 0%, #FFD4B8 100%);
        border: 1rpx solid #F5C9A8;
        border-radius: 30rpx;
        font-size: 24rpx;
        color: #8B5A3C;
        font-weight: 500;
      }
    }

    .desc-wrapper {
      .desc-title {
        font-size: 28rpx;
        color: $accent-color;
        font-weight: bold;
        margin-bottom: 15rpx;
        position: relative;
        padding-left: 20rpx;

        &::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 6rpx;
          height: 20rpx;
          background-color: $primary-color;
          border-radius: 3rpx;
        }
      }

      .desc-content {
        font-size: 28rpx;
        color: $text-secondary;
        line-height: 1.8;
        text-indent: 2em;
      }
    }
  }

  .feature-section {
    background-color: #fff;
    margin: 20rpx;
    padding: 30rpx;
    border-radius: $border-radius;
    box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.04);

    .feature-title {
      font-size: 32rpx;
      font-weight: bold;
      color: $text-primary;
      text-align: center;
      margin-bottom: 25rpx;
    }

    .feature-list {
      .feature-item {
        display: flex;
        align-items: center;
        padding: 15rpx 0;

        .feature-icon {
          width: 40rpx;
          height: 40rpx;
          background: linear-gradient(135deg, $primary-color, #C9A68C);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 24rpx;
          font-weight: bold;
          margin-right: 20rpx;
          flex-shrink: 0;
        }

        .feature-text {
          font-size: 26rpx;
          color: $text-secondary;
        }
      }
    }
  }

  .recommend-section {
    margin: 20rpx;

    .section-title {
      display: flex;
      align-items: center;
      justify-content: center;
      margin: 40rpx 0 30rpx;

      .title-line {
        width: 80rpx;
        height: 2rpx;
        background: linear-gradient(to right, transparent, $primary-color);
      }

      .title-text {
        font-size: 32rpx;
        font-weight: bold;
        color: $text-primary;
        margin: 0 30rpx;
        position: relative;

        &::after {
          content: '';
          position: absolute;
          bottom: -8rpx;
          left: 50%;
          transform: translateX(-50%);
          width: 40rpx;
          height: 4rpx;
          background-color: $primary-color;
          border-radius: 2rpx;
        }
      }

      .title-line:last-child {
        background: linear-gradient(to left, transparent, $primary-color);
      }
    }

    .product-list {
      display: grid;
      // ⭐ 关键：minmax(0, 1fr) 确保卡片内的省略号生效
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 20rpx;
      padding: 0 0 20rpx;
    }

    // 底部加载文字样式
    .loading-text {
      text-align: center;
      padding: 10rpx 0 0;
      color: #999;
      font-size: 24rpx;
    }
  }

  .fixed-footer {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    height: 120rpx;
    display: flex;
    align-items: center;
    background: linear-gradient(to top, #FFFFFF, #FFFCF8);
    box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.08);
    z-index: 999;
    padding: 0 20rpx;
    border-top: 1rpx solid rgba(217, 189, 166, 0.2);

    .footer-icons {
      display: flex;
      gap: 30rpx;
      margin-right: 20rpx;

      .icon-item {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 4rpx;

        text {
          font-size: 20rpx;
          color: $accent-color;
        }
      }
    }

    .btn-cart,
    .btn-buy {
      height: 80rpx;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 30rpx;
      border: none;
      outline: none;
      border-radius: 40rpx;
      font-weight: 500;
      transition: all 0.3s;
    }

    .btn-cart {
      flex: 1;
      background-color: #F5F0E8;
      color: $accent-color;
      border: 2rpx solid $primary-color;
      margin-right: 15rpx;

      &:active {
        background-color: #EBE4D8;
      }
    }

    .btn-buy {
      flex: 1.2;
      background: linear-gradient(135deg, #D9A97A 0%, #C89065 100%);
      color: #fff;
      box-shadow: 0 4rpx 15rpx rgba(201, 144, 101, 0.4);

      &:active {
        background: linear-gradient(135deg, #C89065 0%, #B67F55 100%);
      }
    }
  }

  /* 弹窗样式 */
  .popup-content {
    background-color: #fff;
    border-top-left-radius: 20rpx;
    border-top-right-radius: 20rpx;
    padding: 30rpx;
    padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
    
    .popup-header {
      display: flex;
      margin-bottom: 40rpx;
      position: relative;
      
      .popup-img {
        width: 180rpx;
        height: 180rpx;
        border-radius: 16rpx;
        margin-right: 24rpx;
        background-color: #f5f5f5;
      }
      
      .popup-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        justify-content: flex-end;
        padding-bottom: 10rpx;
        
        .popup-price {
          color: $text-price;
          font-weight: bold;
          margin-bottom: 16rpx;
          
          .symbol { font-size: 28rpx; }
          .value { font-size: 48rpx; }
        }
        
        .popup-selected {
          font-size: 26rpx;
          color: $text-secondary;
        }
      }
      
      .close-btn {
        position: absolute;
        top: 0;
        right: 0;
        padding: 10rpx;
      }
    }
    
    .popup-body {
      margin-bottom: 60rpx;
      
      .spec-section {
        .spec-title {
          font-size: 28rpx;
          color: $text-primary;
          margin-bottom: 20rpx;
          font-weight: bold;
        }
        
        .count-selector {
          display: flex;
          align-items: center;
          
          .count-btn {
            width: 60rpx;
            height: 60rpx;
            background-color: #F5F5F5;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 32rpx;
            color: #333;
            border-radius: 8rpx;
            
            &.disabled {
              color: #ccc;
              background-color: #FAFAFA;
            }
          }
          
          .count-num {
            width: 80rpx;
            text-align: center;
            font-size: 28rpx;
            color: #333;
            font-weight: bold;
          }
        }
      }
    }
    
    .popup-footer {
      .popup-btn {
        height: 88rpx;
        line-height: 88rpx;
        border-radius: 44rpx;
        font-size: 32rpx;
        font-weight: bold;
        color: #fff;
        border: none;
        
        &.btn-add-cart {
          background: linear-gradient(to right, #FFD4B8, #D9BDA6);
          color: #8B5A3C;
        }
        
        &.btn-buy-now {
          background: linear-gradient(135deg, #D9A97A 0%, #C89065 100%);
        }
        
        &:active {
          opacity: 0.9;
        }
      }
    }
  }
</style>