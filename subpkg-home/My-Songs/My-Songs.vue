<template>
	<view class="page">
		<uni-nav-bar title="地生韵" left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar />
		<view class="container">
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
	</view>
	
</template>

<script>
export default {
	data() {
		return {
			userInput: ''
		};
	},
	methods: {
		back() {
			uni.navigateBack({
				delta: 1,
			});
		},
		createPoem() {
			if (!this.userInput.trim()) {
				uni.showToast({
					title: '请输入地名',
					icon: 'none'
				});
				return;
			}
			uni.navigateTo({
				url: '/subpkg-home/My-Create/My-Create?userInput=' + encodeURIComponent(this.userInput)
			});
		}
	}
}
</script>

<style lang="scss">
.container {
	display: flex;
	flex-direction: column;
	justify-content: center;
	min-height: 88vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);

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
			background-color: #F5E6D3;
			border-style: solid;
			border-color: #D9BDA6;
			border-width: 4rpx;
			box-shadow: 0 0 150rpx rgba(217, 189, 166, 0.6);
		}

		.title {
			text {
				font-size: 14px;
				color: #8B7355;
			}
		}
	}

	.card {
		margin: 30rpx 60rpx;
		border-radius: 22rpx;
		border: 2rpx solid #D9BDA6;
		box-shadow: 0 20rpx 30rpx rgba(0, 0, 0, 0.1);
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
			background-color: #FFF9F0;
			border: 5rpx solid #D9BDA6;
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
			background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
			color: white;
			border: none;
			font-size: 16px;
			box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);
		}
	}

	.example-card {
		margin: 10rpx 60rpx;
		border-radius: 22rpx;
		background-color: white;
		box-shadow: 0 20rpx 30rpx rgba(0, 0, 0, 0.1);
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
		color: #8B7355;
	}

	.example-content {
		font-size: 16px;
		color: black;
		background-color: #FFF9F0;
		padding: 60rpx 30rpx;
		border-radius: 22rpx;
		margin-top: 30rpx;
		width: 100%;
		box-sizing: border-box;
		line-height: 1.8;
	}
}
</style>