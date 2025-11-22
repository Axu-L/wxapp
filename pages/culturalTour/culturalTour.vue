<template>
	<view>
		<view class="page">
			<uni-nav-bar title="风雅轩" fixed="true" :border="false" status-bar />
			<view class="container">
				<!-- 背景图 -->
				<image class="bg-image" src="https://axuxtl.xyz/wxapp-img/%E7%9F%B3%E5%AD%90%E8%B7%AF%E5%BE%84.png"
					mode="scaleToFill"></image>

				<!-- 其他内容 -->
				<view class="content">
					<!-- 名人鉴 -->
					<view class="item" style="margin-top: 60rpx; margin-left: 100rpx;" @click="gotoCelebrity">
						<image src="https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png" mode="heightFix">
						</image>
						<text style="padding: 0 30rpx;">名人鉴</text>
					</view>
					<!-- 地生韵 -->
					<view class="item" style="margin-top: 20rpx; margin-left: 450rpx;" @click="gotoSongs">
						<image src="https://axuxtl.xyz/wxapp-img/%E5%9C%B0%E7%94%9F%E9%9F%B5.png" mode="heightFix">
						</image>
						<text>地生韵</text>
					</view>
					<!-- DIY -->
					<view class="item" style="margin-top: 100rpx; margin-left: 100rpx;" @click="gotoDIY">
						<image src="https://axuxtl.xyz/wxapp-img/DIY.png" mode="heightFix"></image>
						<text style="padding-left: 50rpx;">DIY</text>
					</view>
					<!-- 3D预览 -->
					<view class="item" style="margin-top: 20rpx; margin-left: 450rpx;" @click="goto3D">
						<image src="https://axuxtl.xyz/wxapp-img/%E5%9C%B0%E7%94%9F%E9%9F%B5.png" mode="heightFix">
						</image>
						<text>3D预览</text>
					</view>
				</view>
			</view>
		</view>

	</view>
</template>

<script>
	export default {
		data() {
			return {

			};
		},
		methods: {
			gotoCelebrity() {
				// 名人鉴功能，待实现
				uni.showToast({
					title: '名人鉴功能开发中...',
					icon: 'none'
				})
			},
			gotoSongs() {
				uni.navigateTo({
					url: '/subpkg-home/My-Songs/My-Songs'
				})
			},
			gotoDIY() {
				console.log('点击DIY按钮，开始跳转');
				uni.navigateTo({
					url: '/subpkg-home/My-DIY/My-DIY',
					success: () => {
						console.log('DIY页面跳转成功');
					},
					fail: (err) => {
						console.error('DIY页面跳转失败:', err);
					}
				})
			},
			goto3D() {
				console.log('点击3D预览按钮，开始跳转');
				uni.navigateTo({
					url: '/subpkg-home/My-3D/My-3D'
				})
			}
		}
	}
</script>

<style lang="scss">
	.page {
		background-image: url('https://axuxtl.xyz/wxapp-img/backgroud.png');
		background-size: cover;
		background-repeat: no-repeat;
		background-position: center;
		background-attachment: fixed;
	}

	.container {
		position: relative;
		/* 相对定位，作为子元素的定位参考 */
		min-height: 100vh;
		/* 占满屏幕高度 */
		overflow: hidden;
		/* 避免背景图溢出 */
	}

	/* 背景图样式 */
	.bg-image {
		position: absolute;
		/* 绝对定位，脱离文档流 */
		top: 0;
		left: 50%;
		transform: translateX(-50%);
		width: 100%;
		height: 100%;
		z-index: 0;
		/* 层级最低，作为背景 */
	}

	/* 内容容器样式 */
	.content {
		position: relative;
		/* 相对定位，确保在背景图上方 */
		z-index: 1;
		/* 层级高于背景图 */
		/* 其他原有样式（如padding等） */
	}

	.item {
		image {
			height: 200rpx;
			width: 100%;
		}

		display: flex;
		flex-direction: column;
		width: 300rpx;
		transition: all 0.3s ease;

		/* 添加点击反馈效果 */
		&:active {
			transform: scale(0.95);
			opacity: 0.8;
		}

		text {
			font-size: 28rpx;
			color: #8B7355;
			font-weight: 500;
			transition: color 0.3s;
		}
	}
</style>