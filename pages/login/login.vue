<template>
	<view class="test-container">
		
		<!-- 场景一：顶部用户信息展示区 -->
		<view class="user-profile-card">
			<view v-if="isLoggedIn" class="logged-in-view">
				<image class="avatar" :src="userInfo.avatarUrl || '/static/my-icons/未登录.png'"></image>
				<view class="info">
					<text class="nickname">{{ userInfo.nickname }}</text>
					<text class="tip">欢迎回来！</text>
				</view>
				<button class="logout-btn" size="mini" @click="handleLogout">退出登录</button>
			</view>
			<view v-else class="logged-out-view">
				<image class="avatar" src="/static/my-icons/未登录.png"></image>
				<view class="info">
					<text class="nickname">游客状态</text>
					<text class="tip">登录后体验完整功能</text>
				</view>
				<button class="login-now-btn" size="mini" @click="triggerLogin">立即登录</button>
			</view>
		</view>

		<view class="divider">功能测试区</view>
		
		<!-- 场景二：受保护的功能按钮 -->
		<view class="action-section">
			<view class="action-item">
				<text class="action-label">访问我的收藏</text>
				<button class="action-btn" @click="handleProtectedAction">点击访问</button>
			</view>
			<view class="action-tip">
				说明：此按钮会检查登录状态。如果未登录，将自动弹出登录窗口；如果已登录，则提示可以访问。
			</view>
		</view>

		<!-- 登录组件：通过v-model控制显示/隐藏 -->
		<my-loginContainer 
			v-model="showLogin" 
			@success="onLoginSuccess"
			@close="onLoginClose"
		/>
	</view>
</template>

<script>
// 2. 引入 Vuex 的辅助函数
import { mapGetters, mapState, mapActions } from 'vuex';

export default {
	data() {
		return {
			// 控制登录弹窗的显示/隐藏
			showLogin: false
		};
	},
	computed: {
		// 3. 从 Vuex 中映射 getters 和 state
		// isLoggedIn 会映射为 this.isLoggedIn
		...mapGetters(['isLoggedIn']),
		// userInfo 会映射为 this.userInfo
		...mapState({
			userInfo: state => state.userInfo
		})
	},
	methods: {
		// 4. 从 Vuex 中映射 actions
		...mapActions(['logoutAction']),

		// 方法一：直接点击 "立即登录" 按钮
		triggerLogin() {
			this.showLogin = true;
		},

		// 方法二：点击需要权限的功能按钮
		handleProtectedAction() {
			if (!this.isLoggedIn) {
				uni.showToast({
					title: '请先登录',
					icon: 'none',
				});
				// 延迟一点弹出，体验更好
				setTimeout(() => {
					this.showLogin = true;
				}, 300);
				return;
			}
			
			// 如果已经登录，执行正常逻辑
			uni.showModal({
				title: '权限验证通过',
				content: '您已登录，可以访问此功能！即将跳转到收藏页面...',
				showCancel: false,
				success: () => {
					// uni.navigateTo({ url: '/pages/favorites/favorites' });
					console.log('模拟跳转到收藏页面');
				}
			});
		},
		
		// 监听登录成功事件
		onLoginSuccess() {
			console.log('测试页面：接收到登录成功事件！');
			uni.showToast({
				title: '登录成功，用户信息已更新',
				icon: 'none'
			});
		},
		
		// 监听登录弹窗关闭事件
		onLoginClose() {
			console.log('测试页面：登录弹窗已关闭');
		},

		// 处理退出登录
		handleLogout() {
			uni.showModal({
				title: '提示',
				content: '确定要退出登录吗？',
				success: (res) => {
					if (res.confirm) {
						this.logoutAction(); // 调用 Vuex 的 action
						uni.showToast({ title: '已退出登录', icon: 'none' });
					}
				}
			});
		}
	}
};
</script>

<style lang="scss" scoped>
.test-container {
	padding: 30rpx;
	background-color: #f5f5f5;
	min-height: 100vh;
}

.user-profile-card {
	background-color: #ffffff;
	border-radius: 20rpx;
	padding: 40rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	display: flex;
	align-items: center;
	
	.logged-in-view, .logged-out-view {
		width: 100%;
		display: flex;
		align-items: center;
	}

	.avatar {
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		border: 2rpx solid #eee;
		flex-shrink: 0;
	}

	.info {
		flex: 1;
		margin-left: 30rpx;
		display: flex;
		flex-direction: column;
	}

	.nickname {
		font-size: 36rpx;
		font-weight: bold;
		color: #333;
	}

	.tip {
		font-size: 26rpx;
		color: #999;
		margin-top: 10rpx;
	}
	
	.login-now-btn, .logout-btn {
		margin: 0;
		height: 60rpx;
		line-height: 60rpx;
		font-size: 26rpx;
	}

	.login-now-btn {
		background-color: #07c160;
		color: #fff;
	}
}

.divider {
	font-size: 28rpx;
	color: #999;
	text-align: center;
	padding: 40rpx 0;
}

.action-section {
	background-color: #ffffff;
	border-radius: 20rpx;
	padding: 30rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.05);
	
	.action-item {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}
	
	.action-label {
		font-size: 32rpx;
		color: #333;
	}
	
	.action-btn {
		margin: 0;
		background-color: #1a7af8;
		color: white;
	}
	
	.action-tip {
		margin-top: 20rpx;
		font-size: 24rpx;
		color: #aaa;
		background-color: #f7f7f7;
		padding: 15rpx;
		border-radius: 10rpx;
	}
}
</style>