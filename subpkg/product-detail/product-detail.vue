<template>
	<view class="detail-container">
		<uni-nav-bar left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar 
			color="#333333" backgroundColor="#FFFBF5" />
		
		<!-- 顶部：图片轮播 -->
		<view class="swiper-wrapper">
			<swiper class="image-swiper" :autoplay="true" :interval="3000" :duration="500" 
				:indicator-dots="true" indicator-color="rgba(0, 0, 0, 0.3)" 
				indicator-active-color="#D9BDA6" @click="previewImage">
				<swiper-item v-for="(img, index) in product.images" :key="index">
					<image :src="img" mode="aspectFill" class="swiper-image"></image>
				</swiper-item>
			</swiper>
		</view>

		<!-- 商品信息区域 -->
		<view class="info-section">
			<!-- 商品名称 -->
			<view class="product-header">
				<view class="title">{{ product.name }}</view>
				<view class="divider-line"></view>
			</view>
			
			<!-- 价格区域 -->
			<view class="price-box">
				<view class="price-wrapper">
					<text class="price-symbol">¥</text>
					<text class="price-value">{{ product.price }}</text>
				</view>
				<view class="sales-info">已售 {{ product.sales || 128 }} 件</view>
			</view>

			<!-- 标签 -->
			<view class="tags-section">
				<view v-for="(tag, i) in product.tags" :key="i" class="custom-tag">
					{{ tag }}
				</view>
			</view>
			
			<!-- 商品描述 -->
			<view class="desc-wrapper">
				<view class="desc-title">商品详情</view>
				<view class="desc-content">{{ product.description }}</view>
			</view>
		</view>

		<!-- 商品特色（新增） -->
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

		<!-- 相关商品推荐 -->
		<view class="recommend-section">
			<view class="section-title">
				<view class="title-line"></view>
				<text class="title-text">相关推荐</text>
				<view class="title-line"></view>
			</view>
			<view class="product-list">
				<my-product-card v-for="(item,i) in relatedProducts" :key="i" :product="item" @click="goToDetail(item)"
					@add-to-cart="handleAddToCart" />
			</view>
		</view>

		<!-- 固定底部按钮 -->
		<view class="fixed-footer">
			<view class="footer-icons">
				<view class="icon-item">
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
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 当前商品
				product: {
					id: 1,
					name: '青花瓷诗意马克杯',
					price: '99.00',
					sales: 128,
					description: '融合古典诗词与青花瓷纹样，专为文人雅客设计的限量款马克杯，手感温润，适合品茗赏诗。采用景德镇优质陶瓷，釉面光滑细腻，杯身印刻经典诗句，每一处细节都彰显匠心。',
					tags: ['限量款', '国风', '文创'],
					images: [
						'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
						'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png',
						'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'
					]
				},
				// 相关商品列表
				relatedProducts: [{
						id: 2,
						name: '李白诗词书签礼盒',
						price: '38.00',
						tags: ['文创', '礼品'],
						image: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'
					},
					{
						id: 3,
						name: '杜甫主题笔记本',
						price: '45.00',
						tags: ['手账', '国风'],
						image: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'
					},
					{
						id: 4,
						name: '苏轼词意茶具套装',
						price: '199.00',
						tags: ['茶具', '限量'],
						image: 'https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png'
					}
				]
			};
		},
		methods: {
			back() {
				uni.navigateBack({
					delta: 1,
				});
			},
			// 点击轮播图预览大图
			previewImage() {
				uni.previewImage({
					urls: this.product.images,
					current: 0
				});
			},

			// 跳转到其他商品详情
			goToDetail(product) {
				// 模拟跳转，实际中可传参
				uni.showToast({
					title: `查看 ${product.name}`,
					icon: 'none'
				});
			},

			// 加入购物车（可发请求）
			onAddToCart() {
				uni.showToast({
					title: '已加入购物车',
					icon: 'success'
				});
				// 可触发全局事件或调用 API
				this.$emit && this.$emit('add-to-cart', this.product);
			},

			// 立刻购买
			onBuyNow() {
				uni.showToast({
					title: '正在跳转支付',
					icon: 'loading'
				});
				// 实际中跳转订单页
				setTimeout(() => {
					uni.hideToast();
					uni.navigateTo({
						url: '/pages/order/confirm'
					});
				}, 1000);
			},

			// 处理子组件的加入购物车事件
			handleAddToCart(product) {
				uni.showToast({
					title: `已添加 ${product.name} 到购物车`,
					icon: 'success',
					duration: 1500
				});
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

	/* 轮播图容器 */
	.swiper-wrapper {
		padding: 20rpx;
		margin-top: 20rpx;
	}

	/* 图片轮播 */
	.image-swiper {
		height: 650rpx;
		width: 100%;
		border-radius: $border-radius;
		overflow: hidden;
		box-shadow: 0 8rpx 30rpx rgba(217, 189, 166, 0.3);

		.swiper-image {
			width: 100%;
			height: 100%;
			object-fit: cover;
		}
	}

	/* 商品信息区域 */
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

	/* 商品特色 */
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

	/* 相关推荐 */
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
			grid-template-columns: repeat(2, 1fr);
			gap: 20rpx;
			padding: 0 0 20rpx;
		}
	}

	/* 固定底部按钮 */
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
</style>