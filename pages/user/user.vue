<template>
	<view class="page">
		<uni-nav-bar title="自留地" :fixed="true" :border="false" status-bar />
		<view class="container">

			<!-- 用户卡片 -->
			<view class="user-card">
				<view class="avatar-wrap">
					<image class="avatar" src="https://placehold.co/60x60" mode="cover"></image>
				</view>
				<view class="info-wrap">
					<text class="nickname">文人雅客</text>
					<text class="phone">1234****9012</text>
				</view>
				<view class="divider"></view>
				<view class="action-wrap" @click="openPopup">
					<image class="action-icon" src="/static/my-icons/ico-user-info.png" mode="aspectFit"></image>
					<text class="action-text">我的信息</text>
				</view>
			</view>

			<!-- 我的服务 -->
			<view class="section">
				<view class="section-header">
					<view class="section-title">
						<view class="title-decoration"></view>
						<text>我的服务</text>
					</view>
				</view>
				<view class="service-grid">
					<view class="service-item" @click="gotoCart">
						<uni-icons type="cart" size="46" color="#C9A063"></uni-icons>
						<text class="service-text">购物车</text>
					</view>
					<view class="service-item" @click="gotoOrder">
						<uni-icons type="list" size="46" color="#C9A063"></uni-icons>
						<text class="service-text">订单</text>
					</view>
					<view class="service-item" @click="gotoCreation">
						<uni-icons type="image" size="46" color="#C9A063"></uni-icons>
						<text class="service-text">创作记录</text>
					</view>
					<view class="service-item" @click="gotoContact">
						<uni-icons type="email" size="46" color="#C9A063"></uni-icons>
						<text class="service-text">联系我们</text>
					</view>
				</view>
			</view>

			<!-- 诗韵足迹 -->
			<view class="section">
				<view class="section-header">
					<view class="section-title">
						<view class="title-decoration"></view>
						<text>诗韵足迹</text>
					</view>
				</view>
				<view class="history-list">
					<view class="history-item" v-for="(item, index) in historyList" :key="index">
						<image class="history-thumb" :src="item.thumb" mode="aspectFill"></image>
						<view class="history-content">
							<text class="history-title">{{ item.title }}</text>
							<text class="history-time">{{ item.time }}</text>
						</view>
						<uni-icons type="right" size="16" color="#ccc"></uni-icons>
					</view>
				</view>
			</view>

			<!-- 页脚 -->
			<view class="footer">
				<text class="footer-text">诗意人生 与您同行</text>
				<view class="footer-decoration"></view>
			</view>

			<!-- 传统纹样装饰 -->
			<view class="decoration-top"></view>
			<view class="decoration-bottom"></view>

			<!-- 弹出层：我的信息表单 -->
			<uni-popup ref="popup" type="center" @change="onPopupChange">
				<view class="popup-content">
					<!-- 弹窗标题 -->
					<view class="popup-header">
						<view class="popup-title-decoration"></view>
						<text class="popup-title">我的信息</text>
						<view class="popup-close" @click="closePopup">
							<uni-icons type="closeempty" size="24" color="#999"></uni-icons>
						</view>
					</view>

					<!-- 表单区域（删除了 focus-border-color 属性）-->
					<scroll-view scroll-y class="popup-form">
						<uni-forms ref="form" :model="formData" :rules="rules" label-width="100">
							<uni-forms-item name="name" label="姓名">
								<uni-easyinput v-model="formData.name" placeholder="请输入姓名" :disabled="!isEditing" />
							</uni-forms-item>

							<uni-forms-item name="gender" label="性别">
								<uni-data-select v-model="formData.gender" :localdata="genderList" placeholder="请选择性别"
									:disabled="!isEditing"></uni-data-select>
							</uni-forms-item>

							<uni-forms-item name="phone" label="联系电话">
								<uni-easyinput trim="both" type="text" v-model="formData.phone" placeholder="请输入手机号"
									:disabled="!isEditing" />
							</uni-forms-item>

							<uni-forms-item name="email" label="邮箱">
								<uni-easyinput v-model="formData.email" placeholder="请输入邮箱" :disabled="!isEditing" />
							</uni-forms-item>

							<uni-forms-item name="address" label="收货地址">
								<uni-easyinput v-model="formData.address" type="textarea" placeholder="请输入收货地址"
									:disabled="!isEditing" :inputBorder="false" />
							</uni-forms-item>
						</uni-forms>
					</scroll-view>

					<!-- 按钮 -->
					<view class="popup-footer">
						<button class="popup-btn" @click="toggleEdit">
							{{ isEditing ? '确认信息' : '编辑信息' }}
						</button>
					</view>
				</view>
			</uni-popup>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 表单数据（默认为空，模拟首次进入）
				formData: {
					name: '', // 初始为空
					gender: null,
					phone: '',
					email: '',
					address: ''
				},
				// 性别选项
				genderList: [{
						value: 0,
						text: '男'
					},
					{
						value: 1,
						text: '女'
					},
					{
						value: 2,
						text: '保密'
					}
				],
				// 是否处于编辑状态
				isEditing: false,
				// 表单验证规则
				rules: {
					name: {
						rules: [{
								required: true,
								errorMessage: '请输入姓名'
							},
							{
								minLength: 2,
								maxLength: 10,
								errorMessage: '姓名长度为2-10个字符'
							}
						]
					},
					gender: {
						rules: [{
							required: true,
							errorMessage: '请选择性别'
						}]
					},
					phone: {
						rules: [{
								required: true,
								errorMessage: '请输入联系电话'
							},
							{
								pattern: "^1[3-9]\\d{9}$",
								errorMessage: '请输入正确的手机号码'
							}
						]
					},
					email: {
						rules: [{
							format: 'email',
							errorMessage: '请输入正确的邮箱地址'
						}]
					},
					address: {
						rules: [{
								required: true,
								errorMessage: '请输入收货地址'
							},
							{
								minLength: 5,
								errorMessage: '地址不能少于5个字符'
							}
						]
					}
				},
				// 弹窗最大高度（适配屏幕）
				popupHeight: '80vh',
				// 诗韵足迹数据
				historyList: [{
						title: '创作了诗句《长安》',
						time: '2小时前',
						thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
					},
					{
						title: '收藏了李白马克杯',
						time: '3小时前',
						thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
					},
					{
						title: '查看了杜甫名人鉴',
						time: '5小时前',
						thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
					}
				]
			}
		},
		methods: {
			// 打开弹窗
			openPopup() {
				// 模拟从本地或服务器加载数据
				this.loadUserData();
				this.$refs.popup.open();
			},

			// 关闭弹窗
			closePopup() {
				this.$refs.popup.close();
			},

			// 监听弹窗状态
			onPopupChange(e) {
				if (!e.show) {
					// 弹窗关闭时重置编辑状态
					this.isEditing = false;
				}
			},

			// 加载用户数据（模拟）
			loadUserData() {
				const saved = uni.getStorageSync('userInfo');
				if (saved) {
					this.formData = {
						...saved
					};
					this.isEditing = false; // 默认不可编辑
				} else {
					// 无数据 → 可编辑，按钮为"确认信息"
					this.formData = {
						name: '',
						gender: null,
						phone: '',
						email: '',
						address: ''
					};
					this.isEditing = true;
				}
			},

			// 编辑/确认 按钮切换
			toggleEdit() {
				if (this.isEditing) {
					// 当前是编辑状态 → 提交并保存
					this.$refs.form.validate().then(() => {
						// 校验通过，保存数据
						uni.setStorageSync('userInfo', this.formData);
						uni.showToast({
							title: '信息已保存',
							icon: 'success'
						});
						this.isEditing = false; // 保存后变为只读
						this.closePopup();
					}).catch((err) => {
						uni.showToast({
							title: '请检查数据',
							icon: 'none'
						});
					});
				} else {
					// 当前是只读状态 → 进入编辑
					this.isEditing = true;
				}
			},
			gotoCart() {
				uni.navigateTo({
					url: '/subpkg-user/cart/cart'
				})
			},
			gotoOrder() {
				uni.navigateTo({
					url: '/subpkg-user/order/order'
				})
			},
			gotoCreation() {
				uni.navigateTo({
					url: '/subpkg-user/creation/creation'
				})
			},
			gotoContact() {
				uni.navigateTo({
					url: '/subpkg-user/contact/contact'
				})
			},
		},
		mounted() {
			// 设置弹窗最大高度（防止遮挡）
			const sys = uni.getSystemInfoSync();
			this.popupHeight = (sys.windowHeight * 0.8) + 'px';
		}
	}
</script>

<style lang="scss" scoped>
	/* 新增：页面外层容器 */
	.page {
		min-height: 100vh;
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	}

	/* 修改：主内容容器 */
	.container {
		min-height: 88vh;
		/* 改为 min-height */
		display: flex;
		flex-direction: column;
		justify-content: space-evenly;
		/* 保持均匀分布 */
		box-sizing: border-box;
		position: relative;
		overflow: hidden;
	}

	/* 传统纹样装饰 - 调整位置 */
	.decoration-top,
	.decoration-bottom {
		position: absolute;
		/* 改为 absolute */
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
		top: 0;
		/* 改为相对容器顶部 */
	}

	.decoration-bottom {
		bottom: 0;
		transform: rotate(180deg);
	}

	/* 用户卡片 - 保持不变 */
	.user-card {
		display: flex;
		align-items: center;
		margin: 30rpx;
		background: linear-gradient(135deg, #fff 0%, #faf8f5 100%);
		border-radius: 24rpx;
		padding: 30rpx;
		box-shadow: 0 8rpx 24rpx rgba(201, 160, 99, 0.15);
		flex-shrink: 0;

		.avatar-wrap {
			margin-right: 20rpx;

			.avatar {
				width: 120rpx;
				height: 120rpx;
				border-radius: 50%;
				border: 3rpx solid #C9A063;
			}
		}

		.info-wrap {
			flex: 1;

			.nickname {
				display: block;
				font-size: 32rpx;
				font-weight: 600;
				color: #333;
				margin-bottom: 10rpx;
			}

			.phone {
				display: block;
				font-size: 24rpx;
				color: #999;
			}
		}

		.divider {
			width: 1rpx;
			height: 80rpx;
			background: linear-gradient(to bottom, transparent, #C9A063, transparent);
			margin: 0 24rpx;
			opacity: 0.3;
		}

		.action-wrap {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: 6rpx;

			.action-icon {
				width: 44rpx;
				height: 44rpx;
			}

			.action-text {
				font-size: 22rpx;
				color: #C9A063;
			}
		}
	}

	/* 其他样式保持不变... */
	.section {
		margin: 30rpx;
		flex-shrink: 0;

		.section-header {
			margin-bottom: 24rpx;

			.section-title {
				display: flex;
				align-items: center;

				.title-decoration {
					width: 8rpx;
					height: 32rpx;
					background: linear-gradient(to bottom, #C9A063, #A67C52);
					border-radius: 4rpx;
					margin-right: 16rpx;
				}

				text {
					font-size: 32rpx;
					color: #333;
					font-weight: 600;
				}
			}
		}
	}

	.service-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 20rpx;

		.service-item {
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
			background: #fff;
			border-radius: 20rpx;
			padding: 10rpx;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
			transition: all 0.3s;

			&:active {
				transform: translateY(-4rpx);
				box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.2);
			}

			.service-text {
				font-size: 24rpx;
				color: #666;
				margin-top: 3rpx;
			}
		}
	}

	.history-list {
		background: #fff;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

		.history-item {
			display: flex;
			align-items: center;
			padding: 24rpx 30rpx;
			border-bottom: 1rpx solid #f0f0f0;
			transition: background 0.3s;

			&:last-child {
				border-bottom: none;
			}

			&:active {
				background: #fafafa;
			}

			.history-thumb {
				width: 80rpx;
				height: 80rpx;
				border-radius: 12rpx;
				margin-right: 20rpx;
			}

			.history-content {
				flex: 1;
				display: flex;
				flex-direction: column;

				.history-title {
					font-size: 28rpx;
					color: #333;
					margin-bottom: 8rpx;
				}

				.history-time {
					font-size: 24rpx;
					color: #999;
				}
			}
		}
	}

	.footer {
		flex-shrink: 0;
		text-align: center;
		padding: 150rpx 0 16rpx;
		background: linear-gradient(to top, rgba(237, 232, 225, 0.8), transparent);
		position: relative;
		z-index: 2;
		
		.footer-text {
			font-size: 26rpx;
			color: #999;
			letter-spacing: 2rpx;
		}

		.footer-decoration {
			width: 120rpx;
			height: 4rpx;
			background: linear-gradient(to right, transparent, #C9A063, transparent);
			margin: 20rpx auto 0;
			border-radius: 2rpx;
		}
	}

	/* 弹窗样式保持不变... */
	.popup-content {
		width: 85vw;
		max-width: 650rpx;
		max-height: 80vh;
		background: #fff;
		border-radius: 24rpx;
		overflow: hidden;
		box-shadow: 0 20rpx 60rpx rgba(0, 0, 0, 0.15);

		.popup-header {
			position: relative;
			padding: 30rpx;
			border-bottom: 1rpx solid #f0f0f0;
			background: linear-gradient(to right, #faf8f5, #fff);

			.popup-title-decoration {
				position: absolute;
				top: 0;
				left: 0;
				right: 0;
				height: 6rpx;
				background: linear-gradient(to right, #C9A063, #A67C52);
			}

			.popup-title {
				display: block;
				font-size: 32rpx;
				font-weight: 600;
				color: #333;
				text-align: center;
			}

			.popup-close {
				position: absolute;
				top: 30rpx;
				right: 30rpx;
			}
		}

		.popup-form {
			max-height: 50vh;
			padding: 30rpx 20rpx;
			box-sizing: border-box;
		}

		.popup-footer {
			padding: 20rpx 30rpx 30rpx;
			border-top: 1rpx solid #f0f0f0;

			.popup-btn {
				width: 100%;
				height: 80rpx;
				background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
				color: #fff;
				border-radius: 40rpx;
				font-size: 30rpx;
				font-weight: 600;
				border: none;
				box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);

				&:active {
					opacity: 0.9;
				}
			}
		}
	}

	::v-deep .uni-easyinput {
		.uni-easyinput__content {
			&.is-focused {
				border-color: #C9A063 !important;
			}
		}

		.uni-easyinput__content-input:focus,
		.uni-easyinput__content-textarea:focus {
			border-color: #C9A063 !important;
		}
	}

	::v-deep .uni-data-select {
		.selected-area {
			&:focus-within {
				border-color: #C9A063 !important;
			}
		}
	}
</style>