<template>
	<view>

	</view>
</template>

<script>
	export default {
		onLaunch() {
			// 仅在微信小程序端初始化云开发
			if (uni.getSystemInfoSync().platform === 'devtools' || uni.getSystemInfoSync().platform === 'ios' || uni
				.getSystemInfoSync().platform === 'android') {
				if (wx.cloud) {
					try {
						wx.cloud.init({
							env: "cloud1-6g5j9xsxcebab4b6", // 替换为实际环境ID
							traceUser: true // 跟踪用户行为（可选）
						});
						console.log('云开发初始化成功');
					} catch (error) {
						console.warn('云开发初始化失败（不影响其他功能）:', error);
						// 静默处理，不显示错误提示
					}
				} else {
					console.warn('当前环境不支持云开发');
				}
			}
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import '@/uni_modules/uni-scss/index.scss';
	/* #ifndef APP-NVUE */
	@import '@/static/customicons.css';
	// 设置整个项目的背景色
	// page {
	// 	background-color: #f5f5f5;
	// }

	/* #endif */
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}

	/* 全局背景图片：覆盖所有页面的背景 */
	page {
		position: relative;
		min-height: 100vh;
		// background-image: url('https://axuxtl.xyz/wxapp-img/backgroud.png');
		// background-size: cover;
		// background-repeat: no-repeat;
		// background-position: center;
		// background-attachment: fixed;
	}
</style>