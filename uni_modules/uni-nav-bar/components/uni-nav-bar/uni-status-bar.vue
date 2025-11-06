<template>
	<view :style="{ height: statusBarHeight, backgroundColor: 'transparent' }" class="uni-status-bar">
		<slot />
	</view>
</template>

<script>
	export default {
		name: 'UniStatusBar',
		data() {
			return {
				// 状态栏高度（自动适配设备）
				// #ifdef MP-WEIXIN
				statusBarHeight: uni.getWindowInfo().statusBarHeight + 'px',
				// #endif
				// #ifndef MP-WEIXIN
				statusBarHeight: uni.getSystemInfoSync().statusBarHeight + 'px',
				// #endif
			}
		}
	}
</script>

<style lang="scss">
	.uni-status-bar {
		width: 100%;
		// 状态栏背景透明（继承导航栏毛玻璃效果）
		background-color: transparent !important;
	}
</style>