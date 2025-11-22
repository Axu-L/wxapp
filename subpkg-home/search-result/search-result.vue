<template>
  <view class="container">
    <!-- 顶部搜索栏（可选，方便用户再次搜索，这里先只显示标题或结果提示） -->
    <view class="search-header">
      <view class="search-info">
        <text>搜索结果：</text>
        <text class="keyword">"{{ query }}"</text>
      </view>
    </view>

    <!-- 产品列表 -->
    <view class="product-list">
      <my-product-card 
        v-for="(item, i) in goodsList" 
        :key="i" 
        :product="item" 
        :is-logged-in="isLoggedIn"
        @click="gotoDetail(item.id)" 
        @add-to-cart="handleAddToCart"
        @require-login="handleLogin"
      />
    </view>

    <!-- 空状态 -->
    <view v-if="goodsList.length === 0 && !isloading" class="empty-state">
      <image src="/static/my-icons/empty.png" mode="widthFix" class="empty-img"></image>
      <text>暂无相关商品</text>
    </view>

    <!-- 加载状态 -->
    <view class="loading-text" v-if="goodsList.length > 0">
      <text v-if="isloading">加载中...</text>
      <text v-else-if="!hasMore">—— 我是有底线的 ——</text>
    </view>

    <!-- 登录组件 -->
    <my-loginContainer v-model="showLogin" @success="onLoginSuccess" />
  </view>
</template>

<script>
  import { mapGetters } from 'vuex';
  import { getgoodsList } from '../../api/api.js';

  export default {
    data() {
      return {
        query: '',
        goodsList: [],
        page: 1,
        pageSize: 10,
        total: 0,
        isloading: false,
        showLogin: false
      };
    },
    computed: {
      ...mapGetters(['isLoggedIn']),
      hasMore() {
        return this.goodsList.length < this.total;
      }
    },
    onLoad(options) {
      if (options.query) {
        this.query = options.query;
        uni.setNavigationBarTitle({
          title: `搜索：${this.query}`
        });
        this.getGoodsList();
      }
    },
    onReachBottom() {
      if (!this.hasMore || this.isloading) return;
      this.page++;
      this.getGoodsList();
    },
    methods: {
      async getGoodsList() {
        this.isloading = true;
        try {
          const res = await getgoodsList({
            keyword: this.query,
            page: this.page,
            pageSize: this.pageSize
          });
          
          if (res.code === 1) {
            const newItems = res.data.goodsList || [];
            // 简单的Mock数据填充，防止空数据不好看（实际开发应移除）
            const formattedItems = newItems.map((item, index) => ({
              id: item.id || `search_${Date.now()}_${index}`,
              image: item.mainImage || 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
              name: item.name || item.goods_name || `搜索商品 ${index + 1}`,
              price: item.price || (Math.random() * 100).toFixed(2),
              tags: item.tags || ['热销']
            }));

            if (this.page === 1) {
              this.goodsList = formattedItems;
            } else {
              this.goodsList = [...this.goodsList, ...formattedItems];
            }
            this.total = res.data.total || 0;
          }
        } catch (e) {
          console.error(e);
          uni.showToast({ title: '加载失败', icon: 'none' });
        } finally {
          this.isloading = false;
        }
      },
      
      gotoDetail(id) {
        uni.navigateTo({
          url: `/subpkg-home/product-detail/product-detail?id=${id}`
        });
      },
      
      handleAddToCart(product) {
        uni.showToast({ title: '已加入购物车', icon: 'success' });
      },
      
      handleLogin() {
        this.showLogin = true;
      },
      
      onLoginSuccess() {
        uni.showToast({ title: '登录成功', icon: 'success' });
      }
    }
  }
</script>

<style lang="scss" scoped>
  .container {
    min-height: 100vh;
    background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
    padding-bottom: 40rpx;
  }

  .search-header {
    padding: 20rpx 30rpx;
    background-color: #fff;
    margin-bottom: 20rpx;
    
    .search-info {
      font-size: 30rpx;
      color: #333;
      
      .keyword {
        color: #C9A063;
        font-weight: bold;
        margin-left: 10rpx;
      }
    }
  }

  .product-list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20rpx;
    padding: 0 30rpx;
  }

  .empty-state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding-top: 200rpx;
    
    .empty-img {
      width: 200rpx;
      margin-bottom: 20rpx;
      opacity: 0.5;
    }
    
    text {
      color: #999;
      font-size: 28rpx;
    }
  }

  .loading-text {
    text-align: center;
    padding: 30rpx 0;
    color: #999;
    font-size: 24rpx;
  }
</style>
