<template>
	<view class="cart-container">
		<uni-nav-bar title="购物车" fixed="true" :border="false" status-bar left-icon="back" @clickLeft="goBack" />

		<!-- 空购物车 -->
		<view v-if="cartList.length === 0" class="empty-cart">
			<uni-icons type="cart" size="200" color="#d5d5d5"></uni-icons>
			<text class="empty-text">小车空了，加进来看价格更方便</text>
			<button class="go-shopping-btn" @click="goShopping">去逛逛</button>
		</view>

		<!-- 购物车列表 -->
		<view v-else class="cart-content">
			<!-- 商品列表 -->
			<view class="cart-list">
				<view class="cart-item" v-for="(item, index) in cartList" :key="item.id">
					<!-- 选择框 -->
					<view class="item-checkbox" @click="toggleSelect(index)">
						<uni-icons :type="item.selected ? 'checkbox-filled' : 'circle'" 
							:color="item.selected ? '#C9A063' : '#ddd'" size="24"></uni-icons>
					</view>

					<!-- 商品信息 -->
					<view class="item-info" @click="gotoDetail(item.id)">
						<image :src="item.image" mode="aspectFill" class="item-image"></image>
						<view class="item-details">
							<text class="item-name">{{ item.name }}</text>
							<text class="item-spec">{{ item.spec }}</text>
							<view class="item-footer">
								<text class="item-price">¥{{ item.price }}</text>
								<uni-number-box :value="item.quantity" :min="1" :max="99" 
									@change="quantityChange($event, index)"></uni-number-box>
							</view>
						</view>
					</view>
				</view>
			</view>

			<!-- 底部结算栏 -->
			<view class="cart-footer">
				<view class="footer-left">
					<view class="select-all" @click="toggleSelectAll">
						<uni-icons :type="isAllSelected ? 'checkbox-filled' : 'circle'" 
							:color="isAllSelected ? '#C9A063' : '#ddd'" size="24"></uni-icons>
						<text>全选</text>
					</view>
					<!-- 修改：古风边框管理按钮 -->
					<view class="manage-btn" @click="toggleManage">
						<text>{{ isManage ? '完成' : '管理' }}</text>
					</view>
				</view>

				<view class="footer-right">
					<view class="total-info">
						<text class="total-label">合计：</text>
						<text class="total-price">¥{{ totalPrice }}</text>
					</view>
					<button class="settle-btn" @click="handleSettle">
						{{ isManage ? '删除' : '结算' }}({{ selectedCount }})
					</button>
				</view>
			</view>
		</view>

		<!-- 传统纹样装饰 -->
		<view class="decoration-top"></view>
		<view class="decoration-bottom"></view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			isManage: false,
			cartList: [
				{
					id: 1,
					name: '李白诗词马克杯',
					spec: '白色/500ml',
					price: 68.00,
					quantity: 1,
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					selected: false
				},
				{
					id: 2,
					name: '水墨山水帆布包',
					spec: '经典款',
					price: 128.00,
					quantity: 2,
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					selected: false
				}
			]
		};
	},
	computed: {
		isAllSelected() {
			return this.cartList.length > 0 && this.cartList.every(item => item.selected);
		},
		selectedCount() {
			return this.cartList.filter(item => item.selected).length;
		},
		totalPrice() {
			return this.cartList
				.filter(item => item.selected)
				.reduce((total, item) => total + item.price * item.quantity, 0)
				.toFixed(2);
		}
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		goShopping() {
			uni.switchTab({
				url: '/pages/product/product'
			});
		},
		toggleSelect(index) {
			this.cartList[index].selected = !this.cartList[index].selected;
		},
		toggleSelectAll() {
			const allSelected = this.isAllSelected;
			this.cartList.forEach(item => {
				item.selected = !allSelected;
			});
		},
		toggleManage() {
			this.isManage = !this.isManage;
		},
		quantityChange(value, index) {
			this.cartList[index].quantity = value;
		},
		handleSettle() {
			if (this.selectedCount === 0) {
				uni.showToast({
					title: '请选择商品',
					icon: 'none'
				});
				return;
			}

			if (this.isManage) {
				uni.showModal({
					title: '提示',
					content: `确定删除选中的${this.selectedCount}件商品吗？`,
					success: (res) => {
						if (res.confirm) {
							this.cartList = this.cartList.filter(item => !item.selected);
							uni.showToast({
								title: '删除成功',
								icon: 'success'
							});
						}
					}
				});
			} else {
				uni.showToast({
					title: '跳转支付页面（预留）',
					icon: 'none'
				});
			}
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
.cart-container {
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	position: relative;
	padding-bottom: 180rpx;
}

.decoration-top,
.decoration-bottom {
	position: fixed;
	left: 0;
	right: 0;
	height: 80rpx;
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 10"><path d="M0,5 Q10,0 20,5 T40,5 T60,5 T80,5 T100,5" stroke="%23C9A063" stroke-width="0.5" fill="none" opacity="0.3"/></svg>');
	background-repeat: repeat-x;
	background-size: 200rpx 80rpx;
	pointer-events: none;
	z-index: 1;
}

.decoration-top {
	top: 88rpx;
}

.decoration-bottom {
	bottom: 0;
	transform: rotate(180deg);
}

.empty-cart {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding-top: 200rpx;

	.empty-text {
		font-size: 28rpx;
		color: #999;
		margin: 40rpx 0 60rpx;
	}

	.go-shopping-btn {
		width: 300rpx;
		height: 80rpx;
		background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
		color: #fff;
		border-radius: 40rpx;
		font-size: 30rpx;
		border: none;
		box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);
	}
}

.cart-content {
	padding: 20rpx 30rpx; /* 修改：添加左右30rpx */
}

.cart-list {
	.cart-item {
		display: flex;
		background: #fff;
		border-radius: 20rpx;
		padding: 24rpx;
		margin-bottom: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
		position: relative;
		overflow: hidden;

		&::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			width: 6rpx;
			height: 100%;
			background: linear-gradient(to bottom, #C9A063, transparent);
		}

		.item-checkbox {
			display: flex;
			align-items: center;
			padding-right: 20rpx;
		}

		.item-info {
			flex: 1;
			display: flex;

			.item-image {
				width: 180rpx;
				height: 180rpx;
				border-radius: 12rpx;
				margin-right: 20rpx;
			}

			.item-details {
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: space-between;

				.item-name {
					font-size: 30rpx;
					color: #333;
					font-weight: 600;
					margin-bottom: 12rpx;
				}

				.item-spec {
					font-size: 24rpx;
					color: #999;
					margin-bottom: 12rpx;
				}

				.item-footer {
					display: flex;
					justify-content: space-between;
					align-items: center;

					.item-price {
						font-size: 32rpx;
						color: #C9A063;
						font-weight: bold;
					}
				}
			}
		}
	}
}

.cart-footer {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	height: 140rpx;
	background: #fff;
	display: flex;
	justify-content: space-between;
	align-items: center;
	padding: 0 30rpx;
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.08);
	z-index: 10;

	.footer-left {
		display: flex;
		align-items: center;

		.select-all {
			display: flex;
			align-items: center;
			margin-right: 30rpx;

			text {
				margin-left: 12rpx;
				font-size: 28rpx;
				color: #333;
			}
		}

		/* 修改：古风边框管理按钮 */
		.manage-btn {
			position: relative;
			padding: 8rpx 24rpx;
			font-size: 26rpx;
			color: #C9A063;
			
			/* 四个角的装饰 */
			&::before,
			&::after {
				content: '';
				position: absolute;
				width: 20rpx;
				height: 20rpx;
				border-color: #C9A063;
				border-style: solid;
			}
			
			/* 左上角 */
			&::before {
				top: 0;
				left: 0;
				border-width: 2rpx 0 0 2rpx;
			}
			
			/* 右下角 */
			&::after {
				bottom: 0;
				right: 0;
				border-width: 0 2rpx 2rpx 0;
			}
			
			text {
				position: relative;
				z-index: 1;
				
				/* 右上角和左下角用伪元素 */
				&::before,
				&::after {
					content: '';
					position: absolute;
					width: 20rpx;
					height: 20rpx;
					border-color: #C9A063;
					border-style: solid;
				}
				
				/* 右上角 */
				&::before {
					top: -8rpx;
					right: -24rpx;
					border-width: 2rpx 2rpx 0 0;
				}
				
				/* 左下角 */
				&::after {
					bottom: -8rpx;
					left: -24rpx;
					border-width: 0 0 2rpx 2rpx;
				}
			}
		}
	}

	.footer-right {
		display: flex;
		align-items: center;

		.total-info {
			margin-right: 24rpx;

			.total-label {
				font-size: 26rpx;
				color: #666;
			}

			.total-price {
				font-size: 36rpx;
				color: #C9A063;
				font-weight: bold;
			}
		}

		.settle-btn {
			width: 180rpx;
			height: 70rpx;
			background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
			color: #fff;
			border-radius: 35rpx;
			font-size: 28rpx;
			border: none;
			box-shadow: 0 4rpx 12rpx rgba(201, 160, 99, 0.4);
		}
	}
}
</style>