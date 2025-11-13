<template>
	<view class="container">
		<uni-nav-bar title="地生韵" left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar />
		<view class="head">
			<view class="headshot">

			</view>
			<view class="title">
				<text>诗仙在此，为君作诗</text>
			</view>
		</view>
		<view class="card">
			<view class="card-text">请输入地名，为您量身定制诗句</view>
			<input class="card-input" placeholder="如长安、江南、西湖..." v-model="userInput" />
			<button class="card-button" @click="createPoem">开始创作</button>
		</view>

		<view class="example-card">
			<view class="example-title">创作示例</view>
			<view class="example-content">
				长安月明如水照，千里共婵娟。<br />
				清风徐来兮，诗意满人间。
			</view>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			// 1. 添加 userInput 数据变量
			userInput: ''
		};
	},
	methods: {
		back() {
			uni.navigateBack({
				delta: 1,
			});
		},
		// 3. 实现 createPoem 方法，用于跳转并传递参数
		createPoem() {
			if (!this.userInput.trim()) {
				uni.showToast({
					title: '请输入地名',
					icon: 'none'
				});
				return;
			}
			// 4. 跳转到创作页面并携带参数
			uni.navigateTo({
				url: '/subpkg/My-Create/My-Create?userInput=' + encodeURIComponent(this.userInput)
			});
		}
	}
}
</script>

<style lang="scss">
// 样式部分保持不变
.container {
	display: flex;
	flex-direction: column;
	justify-content: center;

	.head {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		.headshot {
			margin: 50rpx auto 20rpx;
			height: 200rpx;
			width: 200rpx;
			border-radius: 50%;
			background-color: #FCEAC6;
			border-style: solid;
			border-color: #FCDE7C;
			box-shadow: 0 0 150rpx rgba(252, 233, 203, 0.8);
		}

		.title {
			text {
				font-size: 14px;
			}
		}
	}

	/* 新增卡片样式 */
	.card {
		margin: 30rpx 60rpx;
		border-radius: 22rpx;
		border: 2rpx solid #F9E698;
		box-shadow: 0 20rpx 30rpx rgba(0, 0, 0, 0.2);
		background-color: white;
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 60rpx 50rpx;

		.card-text {
			font-size: 16px;
			margin-bottom: 80rpx;
			color: #333;
			width: 100%;
			text-align: center;
			font-weight: bold;
		}

		.card-input {
			width: 100%;
			padding: 20rpx;
			border-radius: 22rpx;
			background-color: #FEFBEA;
			border: 5rpx solid #F9E698;
			margin-bottom: 40rpx;
			font-size: 14px;
			height: 110rpx;
			box-sizing: border-box;
		}

		.card-button {
			width: 100%;
			height: 110rpx;
			display: flex;
			align-items: center;
			justify-content: center;
			border-radius: 22rpx;
			background: linear-gradient(to right, #FABD87, #FAC287, #FABB88);
			color: white;
			border: none;
			font-size: 16px;
		}
	}

	/* 创作示例卡片样式 */
	.example-card {
		margin: 10rpx 60rpx;
		border-radius: 22rpx;
		background-color: white;
		box-shadow: 0 20rpx 30rpx rgba(0, 0, 0, 0.2);
		padding: 40rpx 30rpx;
		display: flex;
		flex-direction: column;
		align-items: flex-start;
	}

	.example-title {
		font-size: 18px;
		padding: 15rpx;
		font-weight: bold;
		width: 100%;
		text-align: left;
		border-radius: 15rpx;
	}

	.example-content {
		font-size: 16px;
		color: black;
		background-color: #FEFBEA;
		padding: 60rpx 30rpx;
		border-radius: 22rpx;
		margin-top: 30rpx;
		width: 100%;
		box-sizing: border-box;
		line-height: 1.8;
	}
}
</style>