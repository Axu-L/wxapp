<template>
	<view class="container">
		<!-- 顶部导航 -->
		<uni-nav-bar title="3D预览" left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar
			color="#333333" backgroundColor="#FFFBF5" />	

		<!-- 3D预览组件 -->
		<my-3d-preview
			:a="123"
			disable-scroll
			id="main-frame"
			:width="renderWidth"
			:height="renderHeight"
			:style="{width: width + 'px', height: height + 'px', top: '0px', left: '0px', display: 'block', padding: '10px'}"
		/>

		<!-- 控制面板 - 放在3D组件下方 -->
		<view class="control-panel">
			<view class="control-section">
				<view class="section-title">
					<uni-icons type="image" size="18" color="#C9A063"></uni-icons>
					<text>3D演示</text>
				</view>
				<view class="demo-info">
					<text>这是一个基础的3D场景演示</text>
					<text>包含：立方体、地面、灯光、相机控制</text>
					<text>可以通过拖拽来旋转视角</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		name: 'My3D',
		data() {
			return {
				width: 300,
				height: 300,
				renderWidth: 300,
				renderHeight: 300
			};
		},
		onLoad() {
			const info = wx.getSystemInfoSync();
			const width = info.windowWidth;
			const height = info.windowHeight;
			const dpi = info.pixelRatio;
			this.width = width;
			this.height = height;
			this.renderWidth = width * dpi;
			this.renderHeight = height * dpi;
		},
		methods: {
			back() {
				uni.navigateBack({
					delta: 1
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
.container {
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	padding: 0;
	margin: 0;
	position: relative;
}

.control-panel {
	padding: 20rpx;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	margin-top: 10rpx;
}

.control-section {
	margin-bottom: 40rpx;
	background-color: white;
	border-radius: 12rpx;
	padding: 30rpx;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.section-title {
	display: flex;
	align-items: center;
	margin-bottom: 20rpx;
	font-size: 32rpx;
	font-weight: bold;
	color: #333;

	text {
		margin-left: 12rpx;
	}
}

.demo-info {
	text {
		display: block;
		color: #666;
		font-size: 26rpx;
		line-height: 1.6;
		margin-bottom: 12rpx;
	}
}
</style>