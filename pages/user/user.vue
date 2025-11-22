<template>
	<view class="page">
		<!-- 导航栏 -->
		<uni-nav-bar title="自留地" :fixed="true" :border="false" status-bar />

		<!-- 主要内容容器，它将负责粘性页脚的布局 -->
		<view class="container">
			<!-- 主内容区，它将自动撑开，把页脚推到底部 -->
			<view class="main-content">
				<!-- 用户卡片 -->
				<view class="user-card">
					<template v-if="isLoggedIn">
						<view class="avatar-wrap">
							<image class="avatar" :src="vuex_user.avatarUrl" mode="cover"></image>
						</view>
						<view class="info-wrap">
							<text class="nickname">{{ vuex_user.nickname }}</text>
							<text class="phone">{{ formData.phone || '暂未绑定手机' }}</text>
						</view>
					</template>
					<template v-else>
						<view class="avatar-wrap" @click="handleLogin">
							<image class="avatar" src="/static/default-avatar.png" mode="cover"></image>
						</view>
						<view class="info-wrap" @click="handleLogin">
							<text class="nickname">点击登录</text>
							<text class="phone">登录后享受更多精彩服务</text>
						</view>
					</template>
					<view class="divider"></view>
					<view class="action-wrap" @click="handleMyInfoClick">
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
						<view class="service-item" @click="handleAuthNavigate('/subpkg-user/cart/cart')"><uni-icons
								type="cart" size="46" color="#C9A063"></uni-icons><text class="service-text">购物车</text>
						</view>
						<view class="service-item" @click="handleAuthNavigate('/subpkg-user/order/order')"><uni-icons
								type="list" size="46" color="#C9A063"></uni-icons><text class="service-text">订单</text>
						</view>
						<view class="service-item" @click="handleAuthNavigate('/subpkg-user/creation/creation')">
							<uni-icons type="image" size="46" color="#C9A063"></uni-icons><text
								class="service-text">创作记录</text></view>
						<view class="service-item" @click="gotoContact"><uni-icons type="email" size="46"
								color="#C9A063"></uni-icons><text class="service-text">联系我们</text></view>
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
					<scroll-view scroll-y="true" class="history-scroll-container">
						<template v-if="isLoggedIn">
							<view class="history-list" v-if="historyList.length > 0">
								<view class="history-item" v-for="(item, index) in historyList" :key="index">
									<image class="history-thumb" :src="item.thumb" mode="aspectFill"></image>
									<view class="history-content">
										<text class="history-title">{{ item.title }}</text>
										<text class="history-time">{{ item.time }}</text>
									</view>
									<uni-icons type="right" size="16" color="#ccc"></uni-icons>
								</view>
							</view>
							<view class="empty-state" v-else><text>暂无足迹，快去探索诗意世界吧！</text></view>
						</template>
						<view class="login-prompt" @click="handleLogin" v-else><text>登录后查看您的诗韵足迹</text></view>
					</scroll-view>
				</view>

			</view> <!-- .main-content 结束 -->

			<!-- 页脚，作为 .main-content 的兄弟元素 -->
			<view class="footer">
				<text class="footer-text">诗意人生 与您同行</text>
				<view class="footer-decoration"></view>
			</view>
		</view>

		<!-- 弹出层，与 container 同级，位于页面顶层 -->
		<uni-popup ref="popup" type="center" @change="onPopupChange">
			<view class="popup-content">
				<view class="popup-header">
					<view class="popup-title-decoration"></view>
					<text class="popup-title">我的信息</text>
					<view class="popup-close" @click="closePopup"><uni-icons type="closeempty" size="24"
							color="#999"></uni-icons></view>
				</view>
				<scroll-view scroll-y class="popup-form">
					<uni-forms ref="form" :model="formData" :rules="rules" label-width="100">
						<uni-forms-item name="name" label="姓名"><uni-easyinput v-model="formData.name"
								placeholder="请输入姓名" :disabled="!isEditing" /></uni-forms-item>
						<uni-forms-item name="gender" label="性别"><uni-data-select v-model="formData.gender"
								:localdata="genderList" placeholder="请选择性别"
								:disabled="!isEditing"></uni-data-select></uni-forms-item>
						<uni-forms-item name="phone" label="联系电话"><uni-easyinput trim="both" type="text"
								v-model="formData.phone" placeholder="请输入手机号" :disabled="!isEditing" /></uni-forms-item>
						<uni-forms-item name="email" label="邮箱"><uni-easyinput v-model="formData.email"
								placeholder="请输入邮箱" :disabled="!isEditing" /></uni-forms-item>
						<uni-forms-item name="address" label="收货地址"><uni-easyinput v-model="formData.address"
								type="textarea" placeholder="请输入收货地址" :disabled="!isEditing"
								:inputBorder="false" /></uni-forms-item>
					</uni-forms>
				</scroll-view>
				<view class="popup-footer"><button class="popup-btn"
						@click="toggleEdit">{{ isEditing ? '确认信息' : '编辑信息' }}</button></view>
			</view>
		</uni-popup>

		<!-- 登录组件，与 container 同级，位于页面顶层 -->
		<my-loginContainer v-model="showLogin" @success="onLoginSuccess" />
	</view>
</template>

<script>
	import {
		mapGetters,
		mapState
	} from 'vuex';
	export default {

		data() {
			return {
				// 移除了 windowH 和 mainContentH
				showLogin: false,
				formData: {
					name: '',
					gender: null,
					phone: '',
					email: '',
					address: ''
				},
				isEditing: false,
				historyList: [],
				genderList: [{
					value: 0,
					text: '男'
				}, {
					value: 1,
					text: '女'
				}, {
					value: 2,
					text: '保密'
				}],
				rules: {
					name: {
						rules: [{
							required: true,
							errorMessage: '请输入姓名'
						}, {
							minLength: 2,
							maxLength: 10,
							errorMessage: '姓名长度为2-10个字符'
						}]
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
						}, {
							pattern: "^1[3-9]\\d{9}$",
							errorMessage: '请输入正确的手机号码'
						}]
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
						}, {
							minLength: 5,
							errorMessage: '地址不能少于5个字符'
						}]
					}
				}
			};
		},
		computed: {
			...mapGetters(['isLoggedIn']),
			...mapState({
				vuex_user: state => state.userInfo
			})
		},
		onLoad() {
			this.loadPageData();
			// 移除了 getPageHeight 的调用
		},
		onShow() {
			if (this.isLoggedIn !== !!uni.getStorageSync('token')) {
				this.loadPageData();
			}
		},
		onReady() {
			// 移除了 getElementHeight 的调用
		},
		methods: {
			loadPageData() {
				this.loadUserData();
				this.loadHistoryData();
			},
			handleLogin() {
				this.showLogin = true;
			},
			onLoginSuccess() {
				uni.showToast({
					title: '登录成功',
					icon: 'success'
				});
				this.loadPageData();
			},
			handleAuthNavigate(url) {
				if (!this.isLoggedIn) {
					this.handleLogin();
					return;
				}
				uni.navigateTo({
					url
				});
			},
			handleMyInfoClick() {
				if (!this.isLoggedIn) {
					this.handleLogin();
					return;
				}
				this.openPopup();
			},
			async loadUserData() {
				if (!this.isLoggedIn) {
					this.formData = {
						name: '',
						gender: null,
						phone: '',
						email: '',
						address: ''
					};
					return;
				}
				const savedUserInfo = uni.getStorageSync('detailedUserInfo');
				if (savedUserInfo && Object.keys(savedUserInfo).length > 0) {
					this.formData = savedUserInfo;
					this.isEditing = false;
				} else {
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
			async loadHistoryData() {
				if (!this.isLoggedIn) {
					this.historyList = [];
					return;
				}
				this.historyList = [{
					title: '创作了诗句《长安》',
					time: '2小时前',
					thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}, {
					title: '收藏了李白马克杯',
					time: '3小时前',
					thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}, {
					title: '查看了杜甫名人鉴',
					time: '5小时前',
					thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}, {
					title: '这是第四条记录',
					time: '1天前',
					thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}, {
					title: '这是第五条记录，用于测试滚动',
					time: '2天前',
					thumb: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}];
			},
			openPopup() {
				this.loadUserData();
				this.$nextTick(() => {
					this.$refs.popup.open();
				});
			},
			closePopup() {
				this.$refs.popup.close();
			},
			onPopupChange(e) {
				if (!e.show) {
					this.isEditing = false;
				}
			},
			toggleEdit() {
				if (this.isEditing) {
					this.$refs.form.validate().then(() => {
						uni.setStorageSync('detailedUserInfo', this.formData);
						uni.showToast({
							title: '信息已保存',
							icon: 'success'
						});
						this.isEditing = false;
						this.closePopup();
					}).catch(() => {
						uni.showToast({
							title: '请检查数据',
							icon: 'none'
						});
					});
				} else {
					this.isEditing = true;
				}
			},
			gotoContact() {
				uni.navigateTo({
					url: '/subpkg-user/contact/contact'
				});
			}
		}
	};
</script>

<style lang="scss" scoped>
	/* 页面外层容器 */
	.page {
		min-height: 100vh;
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	}

	/* 主内容容器 - 粘性页脚布局的核心 */
	.container {
		display: flex;
		flex-direction: column;
		max-height: calc(100vh - 44px - var(--status-bar-height));
		/* 减去导航栏和状态栏高度 */
		box-sizing: border-box;
	}

	/* 主内容区 - 它将自动撑开 */
	.main-content {
		flex: 1;
		/* 关键：让内容区占据所有剩余空间 */
		padding: 0 30rpx;
	}

	/* 移除装饰元素，因为在可滚动页面中它们意义不大且可能引起布局问题 */
	.decoration-top,
	.decoration-bottom {
		display: none;
	}

	/* 用户卡片 */
	.user-card {
		margin-top: 30rpx;
		display: flex;
		align-items: center;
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

	/* Section区块 */
	.section {
		margin: 50rpx 0 30rpx;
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

	/* 服务网格 */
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
			padding: 20rpx 10rpx;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
			transition: all 0.2s;
		}

		.service-item:active {
			transform: scale(0.95);
			box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.2);
		}

		.service-item .service-text {
			font-size: 24rpx;
			color: #666;
			margin-top: 10rpx;
		}
	}

	/* 诗韵足迹 - 滚动容器 */
	.history-scroll-container {
		height: 520rpx;
		background: #fff;
		border-radius: 20rpx;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

		.history-list {
			.history-item {
				display: flex;
				align-items: center;
				padding: 24rpx 30rpx;
				border-bottom: 1rpx solid #f0f0f0;

				&:last-child {
					border-bottom: none;
				}

				.history-thumb {
					width: 80rpx;
					height: 80rpx;
					border-radius: 12rpx;
					margin-right: 20rpx;
					background-color: #f7f7f7;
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

		.empty-state,
		.login-prompt {
			height: 100%;
			display: flex;
			justify-content: center;
			align-items: center;
			color: #999;
			font-size: 28rpx;
		}
	}

	/* 页脚 */
	.footer {
		flex-shrink: 0;
		text-align: center;
		padding: 40rpx 0 calc(20rpx + env(safe-area-inset-bottom));
		/* 适配iPhone底部安全区 */
		background: linear-gradient(to top, rgba(237, 232, 225, 0.8), transparent);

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

	/* 弹窗样式 */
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
				top: 50%;
				right: 30rpx;
				transform: translateY(-50%);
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
			}

			.popup-btn:active {
				opacity: 0.9;
			}
		}
	}

	/* 穿透修改 uni-ui 组件样式 */
	::v-deep .uni-easyinput .uni-easyinput__content.is-focused {
		border-color: #C9A063 !important;
	}

	::v-deep .uni-data-select .uni-select {
		border-color: #C9A063 !important;
	}
</style>