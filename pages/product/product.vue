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
			<my-product-card v-for="(item,i) in goodsList" :key="i" :product="item" @click="gotoDetail"
				@add-to-cart="handleAddToCart"></my-product-card>
		</view>

		<!-- 悬浮按钮 -->
		<uni-fab horizontal="right" vertical="bottom" :pattern="fabConfig" @fabClick="handleFabClick"></uni-fab>

		<!-- 居中弹出层 -->
		<uni-popup ref="popup" type="center" @maskClick="FabClos" @change="onPopChange">
			<view class="popup-box-center">
				<view class="stage-container">
					<!-- 随机动画 -->
					<view class="random-gif"
						:style="{ opacity: showGif ? 1 : 0, visibility: showGif ? 'visible' : 'hidden' }">
						<image src="https://axuxtl.xyz/wxapp-img/%E9%9A%8F%E6%9C%BA.gif" mode="widthFix" />
					</view>

					<!-- 产品展示 -->
					<view class="popup-product"
						:style="{ opacity: !showGif ? 1 : 0, visibility: !showGif ? 'visible' : 'hidden' }">
						<view class="product-img">
							<image src="https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png" mode="widthFix">
							</image>
						</view>
						<view class="product-name">李白马克杯</view>
						<view class="product-info">产品简单介绍产品简单介绍</view>
						<view class="footer-button">
							<button class="button button-restart" @click="restartProcess">
								<text>再来一次</text>
							</button>
							<button class="button button-buy">
								<text>立刻购买</text>
							</button>
						</view>
					</view>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script>
	import {
		getcategoriesList,
		getgoodsList
	} from '../../api/api.js'

	export default {
		data() {
			return {
				active: -1,
				// 请求参数对象
				goodsListParams: {
					page: 1,
					pageSize: 10
				},
				total: 0,
				categoriesList: [],
				goodsList: [],
				isloading: false, // 是否正在请求数据
				fabConfig: {
					iconPath: '/static/my-icons/menu.png',
					iconSize: 80,
					buttonColor: 'transparent'
				},
				showGif: true,
				popVisible: false,
				gifTimer: null,
				gifSrc: require('@/static/my-icons/随机.gif'),
				isRestarting: false
			};
		},
		computed: {
			// 是否还有更多数据
			hasMore() {
				return this.goodsList.length < this.total;
			}
		},
		onLoad() {
			this.loadCategories();
			this.getGoodsList();
		},
		// 原生触底加载
		onReachBottom() {
			console.log('🔔 触发触底加载');

			// 判断是否已加载完所有数据
			if (this.goodsListParams.page * this.goodsListParams.pageSize >= this.total) {
				return uni.showToast({
					title: '数据加载完毕！',
					icon: 'none',
					duration: 1500
				});
			}

			// 判断是否正在请求数据
			if (this.isloading) {
				return;
			}

			// 页码值 +1
			this.goodsListParams.page += 1;

			// 重新请求数据
			this.getGoodsList();
		},
		// 原生下拉刷新
		onPullDownRefresh() {

			// 重置关键数据
			this.goodsListParams.page = 1;
			this.goodsListParams.pageSize = 10;
			this.total = 0;
			this.isloading = false;
			this.goodsList = [];

			// 同时刷新分类和商品数据
			Promise.all([
				this.loadCategories(),
				this.getGoodsList(() => uni.stopPullDownRefresh())
			]).then(() => {
				uni.showToast({
					title: '刷新成功',
					icon: 'success',
					duration: 1500
				});
			}).catch(() => {
				uni.stopPullDownRefresh();
			});
		},
		methods: {
			// 加载分类列表
			async loadCategories() {
				try {
					const res = await getcategoriesList();
					this.categoriesList = res.data;
					console.log('✅ 分类加载成功:', this.categoriesList.length);
				} catch (err) {
					console.error('❌ 加载分类失败:', err);
				}
			},

			// 加载商品列表
			async getGoodsList(cb) {
				// 开启加载状态
				this.isloading = true;

				// 过滤掉 null 和 undefined 的参数
				const params = {};
				Object.keys(this.goodsListParams).forEach(key => {
					if (this.goodsListParams[key] !== null && this.goodsListParams[key] !== undefined) {
						params[key] = this.goodsListParams[key];
					}
				});

				try {
					const res = await getgoodsList(params);

					// 关闭加载状态
					this.isloading = false;

					// 只要数据请求完毕，就立即按需调用 cb 回调函数
					cb && cb();

					if (!res.data) {
						return uni.showToast({
							title: '加载失败，请重试',
							icon: 'none'
						});
					}

					// 为商品列表追加数据（不是替换）
					this.goodsList = [...this.goodsList, ...(res.data.goodsList || [])];
					this.total = res.data.total || 0;

				} catch (err) {
					// 关闭加载状态
					this.isloading = false;

					// 执行回调（用于停止下拉刷新）
					cb && cb();

					uni.showToast({
						title: '加载失败，请重试',
						icon: 'none'
					});
				}
			},

			// 全部分类点击事件
			handleAllClick() {
				if (this.active === -1) return;

				this.active = -1;
				delete this.goodsListParams.categoryId;

				// 重置数据
				this.goodsListParams.page = 1;
				this.goodsList = [];
				this.total = 0;

				this.getGoodsList();
			},

			// 分类点击事件
			handleCateClick(item) {
				if (this.active === item.id) return;

				this.active = item.id;
				this.goodsListParams.categoryId = item.id;

				// 重置数据
				this.goodsListParams.page = 1;
				this.goodsList = [];
				this.total = 0;

				this.getGoodsList();
			},
			
			gotoSearch(){
				uni.navigateTo({
					url: '/subpkg-home/My-Search/My-Search'
				})
			},

			/* 改进的悬浮按钮点击处理 */
			handleFabClick() {
				// 如果弹出层已打开，则关闭它
				if (this.popVisible) {
					this.FabClos();
					return;
				}

				// 如果正在重启，防止重复点击
				if (this.isRestarting) return;

				// 打开弹出层
				this.popVisible = true;
				this.showGif = true;

				this.$nextTick(() => {
					this.$refs.popup.open();

					if (this.gifTimer) {
						clearTimeout(this.gifTimer);
						this.gifTimer = null;
					}

					this.gifTimer = setTimeout(() => {
						if (this.showGif) {
							this.showGif = false;
						}
					}, 1300);
				});
			},

			/* 重启动画流程 */
			restartProcess() {
				if (this.gifTimer) {
					clearTimeout(this.gifTimer);
					this.gifTimer = null;
				}

				// 标记为重启操作
				this.isRestarting = true;

				this.$refs.popup.close();
			},

			FabClos() {
				if (this.gifTimer) {
					clearTimeout(this.gifTimer);
					this.gifTimer = null;
				}
				this.showGif = false;
				this.$refs.popup.close();
			},

			/* 改进的弹窗状态监听 */
			onPopChange(e) {
				// 使用 e.show 来更新 popVisible，确保状态同步
				this.popVisible = e.show;

				if (!e.show) {
					// 弹窗关闭时的清理逻辑
					if (this.gifTimer) {
						clearTimeout(this.gifTimer);
						this.gifTimer = null;
					}

					// 如果是重启操作，重新开始流程
					if (this.isRestarting) {
						// 增加延时时间，确保弹窗完全关闭
						setTimeout(() => {
							// 重置标记
							this.isRestarting = false;
							// 重置 showGif 状态
							this.showGif = true;
							// 重新开始流程
							this.handleFabClick();
						}, 350); // 延时 350ms，确保关闭动画完成
					}
				}
			},

			// 跳转商品详情
			gotoDetail() {
				uni.navigateTo({
					url: '/subpkg-home/product-detail/product-detail'
				})
			},

			// 添加购物车
			handleAddToCart(index) {
				console.log(index)
			}
		}
	};
</script>

<style lang="scss">
	/* 页面容器 */
	.container {
		position: relative;
		min-height: 100vh;
		padding-bottom: 120rpx;
		padding: 30rpx 0 120rpx;
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
		/* 底部留白，避免被悬浮按钮遮挡 */
	}

	/* 分类搜索栏 */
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
				margin: 10rpx 10rpx;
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

	/* 产品列表 */
	.product-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20rpx;
		padding: 20rpx 10rpx;
	}

	/* 居中弹窗 */
	.popup-box-center {
		width: 80vw;
		max-width: 600rpx;
		background-color: #fff;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);
	}

	/* 阶段容器 */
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

	/* 产品样式 */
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