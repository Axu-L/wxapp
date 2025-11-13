<template>
	<view class="order-container">
		<uni-nav-bar title="我的订单" fixed="true" :border="false" status-bar left-icon="back" @clickLeft="goBack" />

		<!-- 修改：订单状态tabs - 平分空间 -->
		<view class="order-tabs">
			<view v-for="(tab, index) in tabs" :key="index" 
				:class="['tab-item', activeTab === index ? 'active' : '']"
				@click="changeTab(index)">
				<text>{{ tab.name }}</text>
				<view v-if="activeTab === index" class="tab-indicator"></view>
			</view>
		</view>

		<!-- 订单列表 -->
		<scroll-view scroll-y="true" class="order-list" @scrolltolower="loadMore">
			<view class="order-list-wrapper">
				<view v-if="orderList.length === 0" class="empty-order">
					<uni-icons type="list" size="200" color="#d5d5d5"></uni-icons>
					<text class="empty-text">暂无订单</text>
				</view>

				<view v-else>
					<view class="order-item" v-for="order in orderList" :key="order.id">
						<!-- 订单头部 -->
						<view class="order-header">
							<text class="order-no">订单号：{{ order.orderNo }}</text>
							<text :class="['order-status', 'status-' + order.status]">{{ order.statusText }}</text>
						</view>

						<!-- 商品列表 -->
						<view class="order-goods">
							<view class="goods-item" v-for="(goods, gIndex) in order.goodsList" :key="gIndex"
								@click="gotoDetail(goods.id)">
								<image :src="goods.image" mode="aspectFill" class="goods-image"></image>
								<view class="goods-info">
									<text class="goods-name">{{ goods.name }}</text>
									<text class="goods-spec">{{ goods.spec }}</text>
									<view class="goods-footer">
										<text class="goods-price">¥{{ goods.price }}</text>
										<text class="goods-quantity">x{{ goods.quantity }}</text>
									</view>
								</view>
							</view>
						</view>

						<!-- 订单信息 -->
						<view class="order-info">
							<text class="order-time">下单时间：{{ order.createTime }}</text>
							<text class="order-total">共{{ order.totalQuantity }}件商品 合计：<text class="total-price">¥{{ order.totalPrice }}</text></text>
						</view>

						<!-- 订单操作 -->
						<view class="order-actions">
							<view v-if="order.status !== 4" class="action-btn btn-text" @click="deleteOrder(order.id)">
								<text>删除订单</text>
							</view>
							<view class="action-btn btn-outline" @click="buyAgain(order.id)">
								<text>再次购买</text>
							</view>
							<view v-if="order.status === 1" class="action-btn btn-primary" @click="goPay(order.id)">
								<text>去支付</text>
							</view>
							<view v-if="order.status === 3" class="action-btn btn-primary" @click="confirmReceipt(order.id)">
								<text>确认收货</text>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 传统纹样装饰 -->
		<view class="decoration-pattern"></view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			activeTab: 0,
			tabs: [
				{ name: '全部', status: '' },
				{ name: '待付款', status: 1 },
				{ name: '待发货', status: 2 },
				{ name: '待收货', status: 3 },
				{ name: '已完成', status: 4 }
			],
			orderList: [
				{
					id: 1,
					orderNo: '202401150001234567',
					status: 1,
					statusText: '待付款',
					createTime: '2024-01-15 14:30:25',
					totalQuantity: 2,
					totalPrice: '264.00',
					goodsList: [
						{
							id: 1,
							name: '李白诗词马克杯',
							spec: '白色/500ml',
							price: 68.00,
							quantity: 1,
							image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
						},
						{
							id: 2,
							name: '水墨山水帆布包',
							spec: '经典款',
							price: 128.00,
							quantity: 2,
							image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
						}
					]
				},
				{
					id: 2,
					orderNo: '202401140009876543',
					status: 4,
					statusText: '已完成',
					createTime: '2024-01-14 10:20:15',
					totalQuantity: 1,
					totalPrice: '88.00',
					goodsList: [
						{
							id: 3,
							name: '青花瓷书签套装',
							spec: '5枚装',
							price: 88.00,
							quantity: 1,
							image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
						}
					]
				}
			]
		};
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		changeTab(index) {
			this.activeTab = index;
		},
		loadMore() {},
		deleteOrder(id) {
			uni.showModal({
				title: '提示',
				content: '确定删除该订单吗？',
				success: (res) => {
					if (res.confirm) {
						this.orderList = this.orderList.filter(item => item.id !== id);
						uni.showToast({
							title: '删除成功',
							icon: 'success'
						});
					}
				}
			});
		},
		buyAgain(id) {
			uni.showToast({
				title: '已加入购物车',
				icon: 'success'
			});
		},
		goPay(id) {
			uni.showToast({
				title: '跳转支付页面（预留）',
				icon: 'none'
			});
		},
		confirmReceipt(id) {
			uni.showModal({
				title: '提示',
				content: '确认已收到货物吗？',
				success: (res) => {
					if (res.confirm) {
						uni.showToast({
							title: '确认收货成功',
							icon: 'success'
						});
					}
				}
			});
		},
		gotoDetail(id) {
			uni.navigateTo({
				url: `/subpkg/product-detail/product-detail?id=${id}`
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.order-container {
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	position: relative;
}

.decoration-pattern {
	position: fixed;
	top: 180rpx;
	right: 0;
	width: 200rpx;
	height: 200rpx;
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="%23C9A063" stroke-width="0.5" opacity="0.2"/><circle cx="50" cy="50" r="30" fill="none" stroke="%23C9A063" stroke-width="0.5" opacity="0.2"/></svg>');
	background-size: contain;
	pointer-events: none;
	opacity: 0.3;
}

/* 修改：订单状态tabs - 平分空间 */
.order-tabs {
	display: flex;
	background: #fff;
	padding: 20rpx 0;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

	.tab-item {
		flex: 1; /* 平分空间 */
		text-align: center;
		padding: 20rpx 0;
		font-size: 28rpx;
		color: #666;
		position: relative;
		transition: all 0.3s;

		&.active {
			color: #C9A063;
			font-weight: 600;

			.tab-indicator {
				position: absolute;
				bottom: 0;
				left: 50%;
				transform: translateX(-50%);
				width: 60rpx;
				height: 6rpx;
				background: linear-gradient(to right, #C9A063, #A67C52);
				border-radius: 3rpx;
			}
		}
	}
}

.order-list {
	height: calc(100vh - 88rpx - 100rpx);
	
	.order-list-wrapper {
		padding: 20rpx 30rpx;
	}

	.empty-order {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-top: 200rpx;

		.empty-text {
			font-size: 28rpx;
			color: #999;
			margin-top: 40rpx;
		}
	}

	.order-item {
		background: #fff;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

		.order-header {
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 24rpx 30rpx;
			background: linear-gradient(to right, #faf8f5, #fff);
			border-bottom: 1rpx solid #f0f0f0;

			.order-no {
				font-size: 26rpx;
				color: #666;
			}

			.order-status {
				font-size: 28rpx;
				font-weight: 600;

				&.status-1 { color: #ff6b6b; }
				&.status-2 { color: #4ecb73; }
				&.status-3 { color: #3498db; }
				&.status-4 { color: #999; }
			}
		}

		.order-goods {
			padding: 20rpx 30rpx;

			.goods-item {
				display: flex;
				margin-bottom: 20rpx;

				&:last-child {
					margin-bottom: 0;
				}

				.goods-image {
					width: 160rpx;
					height: 160rpx;
					border-radius: 12rpx;
					margin-right: 20rpx;
				}

				.goods-info {
					flex: 1;
					display: flex;
					flex-direction: column;
					justify-content: space-between;

					.goods-name {
						font-size: 28rpx;
						color: #333;
						font-weight: 600;
					}

					.goods-spec {
						font-size: 24rpx;
						color: #999;
					}

					.goods-footer {
						display: flex;
						justify-content: space-between;
						align-items: center;

						.goods-price {
							font-size: 30rpx;
							color: #C9A063;
							font-weight: bold;
						}

						.goods-quantity {
							font-size: 26rpx;
							color: #999;
						}
					}
				}
			}
		}

		.order-info {
			display: flex;
			justify-content: space-between;
			padding: 20rpx 30rpx;
			background: #fafafa;
			border-top: 1rpx solid #f0f0f0;
			font-size: 24rpx;
			color: #666;

			.order-total {
				.total-price {
					color: #C9A063;
					font-size: 28rpx;
					font-weight: bold;
				}
			}
		}

		.order-actions {
			display: flex;
			justify-content: flex-end;
			align-items: center;
			padding: 20rpx 30rpx;
			border-top: 1rpx solid #f0f0f0;
			gap: 16rpx;

			.action-btn {
				padding: 10rpx 28rpx;
				border-radius: 32rpx;
				font-size: 24rpx;
				display: flex;
				align-items: center;
				justify-content: center;
				transition: all 0.3s;
				
				&.btn-text {
					background: transparent;
					color: #999;
					
					&:active {
						color: #666;
					}
				}
				
				&.btn-outline {
					background: #fff;
					border: 1rpx solid #C9A063;
					color: #C9A063;
					
					&:active {
						background: #faf8f5;
					}
				}
				
				&.btn-primary {
					background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
					color: #fff;
					box-shadow: 0 4rpx 12rpx rgba(201, 160, 99, 0.3);
					
					&:active {
						opacity: 0.9;
					}
				}
			}
		}
	}
}
</style>