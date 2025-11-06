<template>
	<!-- 添加 page-meta 控制滚动穿透 -->
	<page-meta :page-style="'overflow:' + (popVisible ? 'hidden' : 'visible')"></page-meta>

	<view class="container">
		<uni-nav-bar title="雅物集" fixed="true" :border="false" status-bar />

		<!-- 分类 搜索 -->
		<view class="Tabs">
			<view class="Tabs-left-search">
				<uni-icons type="search" size="30"></uni-icons>
			</view>
			<view class="Tabs-right-cate">
				<view :class="['cate-item', active === -1 ? 'active' : '']" style="flex-shrink: 0;">全部</view>
				<scroll-view class="cate-scroll-view" scroll-x="true" show-scrollbar="false">
					<view class="cate-item">李白</view>
					<view class="cate-item">苏轼</view>
					<view class="cate-item">杜甫</view>
					<view class="cate-item">欧阳修</view>
					<view class="cate-item">李白5</view>
					<view class="cate-item">李白6</view>
					<view class="cate-item">李白7</view>
					<view class="cate-item">李白8</view>
					<view class="cate-item">李白9</view>
					<view class="cate-item">李白10</view>
					<view class="cate-item">李白11</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白12</view>
					<view class="cate-item">李白1723131dfsdffsdfdsf</view>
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
						<image :src="gifSrc" mode="widthFix" />
					</view>

					<!-- 产品展示 -->
					<view class="popup-product"
						:style="{ opacity: !showGif ? 1 : 0, visibility: !showGif ? 'visible' : 'hidden' }">
						<view class="product-img">
							<image src="https://Axu-L.github.io/picx-images-hosting/素材/地生韵.1aperyl3tp.webp" mode="widthFix"></image>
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
	export default {
		data() {
			return {
				active: -1,
				goodsList: [{
						"id": 1,
						"name": "高端蓝牙耳机",
						"price": "299",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["热销", "新品"]
					},
					{
						"id": 2,
						"name": "智能手表 Pro Max",
						"price": "999",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["旗舰", "运动"]
					},
					{
						"id": 3,
						"name": "无线降噪耳机",
						"price": "499",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["降噪", "推荐"]
					},
					{
						"id": 4,
						"name": "便携式蓝牙音箱",
						"price": "199",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["户外", "迷你"]
					},
					{
						"id": 5,
						"name": "Type-C 快充充电宝",
						"price": "159",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["快充", "便携"]
					},
					{
						"id": 6,
						"name": "智能家居中控屏",
						"price": "899",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["智能家居", "新品"]
					},
					{
						"id": 7,
						"name": "4K 超清网络摄像头",
						"price": "359",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["安防", "高清"]
					},
					{
						"id": 8,
						"name": "无线机械键盘",
						"price": "329",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["游戏", "RGB"]
					},
					{
						"id": 9,
						"name": "磁吸无线充电支架",
						"price": "89",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["车载", "便捷"]
					},
					{
						"id": 10,
						"name": "双模降噪头戴耳机",
						"price": "599",
						"image": "https://i0.hdslb.com/bfs/bangumi/image/7e5926127f15c8f38f9bc4b4bb89b3c209b6c39a.jpg",
						"tags": ["头戴", "长续航"]
					}
				],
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
		methods: {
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
				// 不需要手动设置 popVisible = false，等待 onPopChange 回调
			},

			FabClos() {
				if (this.gifTimer) {
					clearTimeout(this.gifTimer);
					this.gifTimer = null;
				}
				this.showGif = false;
				this.$refs.popup.close();
				// 不需要手动设置 popVisible = false，等待 onPopChange 回调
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
					url: '/subpkg/product-detail/product-detail'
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
		height: 100vh;
	}

	/* 分类搜索栏 */
	.Tabs {
		display: flex;
		align-items: center;
		margin: 20rpx 30rpx;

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
				white-space: nowrap;

				/* 隐藏滚动条 */
				::-webkit-scrollbar {
					display: none;
				}

				uni-scroll-view .uni-scroll-view::-webkit-scrollbar {
					display: none
				}
			}

			.cate-scroll-view .cate-item:last-child {
				margin-right: 140rpx;
			}

			.cate-item {
				display: inline-block;
				margin: 0 10rpx;
				padding: 10rpx 20rpx;
				background-color: #e9e5df;
				border-radius: 25rpx;
				font-size: 26rpx;
				color: #333;
			}

			.cate-item.active {
				background-color: aqua;
				color: #fff;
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

	/* 阶段容器：关键！保证高度 */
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