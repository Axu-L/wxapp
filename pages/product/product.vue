<template>
	<!-- 添加 page-meta 控制滚动穿透 -->
	<page-meta :page-style="'overflow:' + (popVisible ? 'hidden' : 'visible')"></page-meta>

	<view class="container">
		<!-- 分类 搜索 -->
		<view class="Tabs">
			<view class="Tabs-left-search" @click="gotoSearch">
				<uni-icons type="search" size="30" color="#C9A063"></uni-icons>
			</view>
			<view class="Tabs-right-cate">
				<view :class="['cate-item', active === -1 ? 'active' : '']" style="flex-shrink: 0;"
					@click="handleAllClick">全部</view>
				<scroll-view class="cate-scroll-view" scroll-x="true" :show-scrollbar="false">
					<view class="cate-scroll-content">
						<view :class="['cate-item', active === item.id ? 'active' : '']"
							v-for="(item,i) in categoriesList" :key="i" @click="handleCateClick(item)">
							{{ item.name }}
						</view>
					</view>
				</scroll-view>
			</view>
		</view>

		<!-- 产品列表 -->
		<view class="product-list">
			<my-product-card v-for="(item, i) in goodsList" :key="i" :product="item" :is-logged-in="isLoggedIn"
				@click="gotoDetail(item.id)" @add-to-cart="handleAddToCart"
				@require-login="handleLogin"></my-product-card>
		</view>

		<!-- 悬浮按钮：核心修改，当登录弹窗显示时，隐藏此按钮 -->
		<uni-fab v-show="!showLogin" horizontal="right" vertical="bottom" :pattern="fabConfig"
			@fabClick="handleFabClick"></uni-fab>

		<!-- 居中弹出层 -->
		<uni-popup ref="popup" type="center" @maskClick="FabClos" @change="onPopChange">
			<view class="popup-box-center">
				<view class="stage-container">
					<view class="random-gif"
						:style="{ opacity: showGif ? 1 : 0, visibility: showGif ? 'visible' : 'hidden' }">
						<image src="https://axuxtl.xyz/wxapp-img/%E9%9A%8F%E6%9C%BA.gif" mode="widthFix" />
					</view>
					<view class="popup-product"
						:style="{ opacity: !showGif ? 1 : 0, visibility: !showGif ? 'visible' : 'hidden' }">
						<view class="product-img">
							<image src="https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png" mode="widthFix">
							</image>
						</view>
						<view class="product-name">李白马克杯</view>
						<view class="product-info">产品简单介绍产品简单介绍</view>
						<view class="footer-button">
							<button class="button button-restart" @click="restartProcess"><text>再来一次</text></button>
							<button class="button button-buy"><text>立刻购买</text></button>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>

		<!-- 登录组件 -->
		<my-loginContainer v-model="showLogin" @success="onLoginSuccess" />
	</view>
</template>

<script>
	import {
		mapGetters
	} from 'vuex';
	import {
		getcategoriesList,
		getgoodsList
	} from '../../api/api.js';

	export default {

		data() {
			return {
				showLogin: false,
				active: -1,
				goodsListParams: {
					page: 1,
					pageSize: 10
				},
				total: 0,
				categoriesList: [],
				goodsList: [],
				isloading: false,
				fabConfig: {
					iconPath: '/static/my-icons/menu.png',
					iconSize: 80,
					buttonColor: 'transparent'
				},
				showGif: true,
				popVisible: false,
				gifTimer: null,
				isRestarting: false
			};
		},
		computed: {
			...mapGetters(['isLoggedIn']),
			hasMore() {
				return this.goodsList.length < this.total;
			}
		},
		onLoad() {
			this.loadCategories();
			this.getGoodsList();
		},
		onReachBottom() {
			if (this.goodsListParams.page * this.goodsListParams.pageSize >= this.total) return uni.showToast({
				title: '数据加载完毕！',
				icon: 'none',
				duration: 1500
			});
			if (this.isloading) return;
			this.goodsListParams.page += 1;
			this.getGoodsList();
		},
		onPullDownRefresh() {
			this.goodsListParams.page = 1;
			this.total = 0;
			this.isloading = false;
			this.goodsList = [];
			Promise.all([this.loadCategories(), this.getGoodsList(() => uni.stopPullDownRefresh())])
				.then(() => uni.showToast({
					title: '刷新成功',
					icon: 'success',
					duration: 1500
				}))
				.catch(() => uni.stopPullDownRefresh());
		},
		methods: {
			handleLogin() {
				this.showLogin = true;
			},
			onLoginSuccess() {
				uni.showToast({
					title: '登录成功，请再次操作',
					icon: 'none'
				});
			},
			handleAddToCart(productObject) {
				console.log(`已登录，准备将商品加入购物车，商品对象为:`, productObject);
				uni.showToast({
					title: '添加成功',
					icon: 'success'
				});
			},
			async loadCategories() {
				try {
					const res = await getcategoriesList();
					this.categoriesList = res.data;
				} catch (err) {
					console.error('❌ 加载分类失败:', err);
				}
			},
			async getGoodsList(cb) {
				this.isloading = true;
				const params = {};
				Object.keys(this.goodsListParams).forEach(key => {
					if (this.goodsListParams[key] !== null && this.goodsListParams[key] !== undefined) params[
						key] = this.goodsListParams[key];
				});
				try {
					const res = await getgoodsList(params);
					this.isloading = false;
					cb && cb();
					if (!res.data || !res.data.goodsList) return uni.showToast({
						title: '没有更多商品了',
						icon: 'none'
					});

					const formattedGoods = res.data.goodsList.map((item, index) => ({
						id: item.id || `mock_id_${Date.now() + index}`,
						image: item.mainImage ||
							'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
						name: item.name || `模拟商品 ${index + 1}`,
						price: item.price || (Math.random() * 100).toFixed(2),
						tags: item.tags || ['标签一', '标签二']
					}));
					this.goodsList = [...this.goodsList, ...formattedGoods];
					this.total = res.data.total || 0;
				} catch (err) {
					this.isloading = false;
					cb && cb();
					uni.showToast({
						title: '加载失败，请重试',
						icon: 'none'
					});
				}
			},
			handleAllClick() {
				if (this.active === -1) return;
				this.active = -1;
				delete this.goodsListParams.categoryId;
				this.goodsListParams.page = 1;
				this.goodsList = [];
				this.total = 0;
				this.getGoodsList();
			},
			handleCateClick(item) {
				if (this.active === item.id) return;
				this.active = item.id;
				this.goodsListParams.categoryId = item.id;
				this.goodsListParams.page = 1;
				this.goodsList = [];
				this.total = 0;
				this.getGoodsList();
			},
			gotoSearch() {
				uni.navigateTo({
					url: '/subpkg-home/My-Search/My-Search'
				});
			},
			handleFabClick() {
				if (this.popVisible) {
					this.FabClos();
					return;
				}
				if (this.isRestarting) return;
				this.popVisible = true;
				this.showGif = true;
				this.$nextTick(() => {
					this.$refs.popup.open();
					if (this.gifTimer) clearTimeout(this.gifTimer);
					this.gifTimer = setTimeout(() => {
						if (this.showGif) this.showGif = false;
					}, 1300);
				});
			},
			restartProcess() {
				if (this.gifTimer) clearTimeout(this.gifTimer);
				this.isRestarting = true;
				this.$refs.popup.close();
			},
			FabClos() {
				if (this.gifTimer) clearTimeout(this.gifTimer);
				this.showGif = false;
				this.$refs.popup.close();
			},
			onPopChange(e) {
				this.popVisible = e.show;
				if (!e.show) {
					if (this.gifTimer) clearTimeout(this.gifTimer);
					if (this.isRestarting) {
						setTimeout(() => {
							this.isRestarting = false;
							this.showGif = true;
							this.handleFabClick();
						}, 350);
					}
				}
			},
			gotoDetail(id) {
				uni.navigateTo({
					url: `/subpkg-home/product-detail/product-detail?id=${id}`
				});
			}
		}
	};
</script>

<style lang="scss">
	/* 您的样式保持不变 */
	.container {
		position: relative;
		min-height: 100vh;
		padding: 30rpx 0 20rpx;
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	}

	.Tabs {
		display: flex;
		align-items: center;
		margin: 0rpx 30rpx;

		.Tabs-left-search {
			width: 60rpx;
			height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			margin-right: 15rpx;
		}

		.Tabs-right-cate {
			display: flex;
			overflow-x: hidden;
			align-items: center;
			width: 100%;
			background-color: #fff;
			border-radius: 35rpx;
			padding: 10rpx 0;

			.cate-scroll-view {
				flex: 1;
				min-width: 0;
				height: 100%;
				

				::-webkit-scrollbar {
					display: none;
					width: 0;
					height: 0;
				}
			}

			.cate-scroll-content {
				display: inline-flex;
				white-space: nowrap;
				align-items: center;
			}

			.cate-scroll-content .cate-item:last-child {
				margin-right: 30rpx;
			}

			.cate-item {
				display: inline-block;
				margin: 10rpx;
				padding: 12rpx 24rpx;
				background-color: #e9e5df;
				border-radius: 30rpx;
				font-size: 26rpx;
				color: #666;
				transition: all 0.3s ease;
				position: relative;
				font-weight: 400;
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
				flex-shrink: 0;
				white-space: nowrap;
				width: auto;
			}

			.cate-item.active {
				background-color: #f5c783;
				color: #fff;
				font-weight: 600;
				box-shadow: 0 4rpx 16rpx rgba(226, 186, 55, 0.432);
				transform: scale(1.05);
			}

			.cate-item.active::before {
				content: '';
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				bottom: 0;
				border-radius: 30rpx;
				background: linear-gradient(135deg, rgba(255, 255, 255, 0.2) 0%, rgba(255, 255, 255, 0) 100%);
				pointer-events: none;
			}
		}
	}

	.product-list {
		display: grid;
		// 这样网格才会强行限制内部卡片的宽度，从而触发卡片内部的省略号
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20rpx;
		padding: 20rpx 30rpx;
	}

	.popup-box-center {
		width: 80vw;
		max-width: 600rpx;
		background-color: #fff;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
	}

	.stage-container {
		position: relative;
		min-height: 800rpx;
		padding: 60rpx 0;
		box-sizing: border-box;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.random-gif,
	.popup-product {
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		transition: opacity 0.4s ease-in-out;
	}

	.random-gif image {
		width: 100%;
		max-width: 500rpx;
		height: auto;
	}

	.popup-product {
		.product-img {
			width: 80%;
			max-width: 300rpx;
			text-align: center;

			image {
				width: 100%;
				height: auto;
			}
		}

		.product-name {
			font-size: 40rpx;
			font-weight: bold;
			color: #333;
			margin: 30rpx 0 10rpx;
		}

		.product-info {
			font-size: 28rpx;
			color: #999;
			margin-bottom: 40rpx;
			line-height: 1.5;
		}

		.footer-button {
			display: flex;
			width: 100%;
			padding: 0 40rpx;
			box-sizing: border-box;
		}

		.button {
			flex: 1;
			margin: 0 20rpx;
			border-radius: 50rpx;
			font-size: 30rpx;
			height: 80rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			background-color: #fff;
			border: 1px solid #eee;

			text {
				font-size: 30rpx;
			}

			&.button-buy {
				background-color: #99887B;
				color: #fff;
				border-color: #99887B;
			}
		}
	}
</style>