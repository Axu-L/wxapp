<template>
	<view class="uni-navbar" :class="{'uni-dark':dark, 'uni-nvue-fixed': fixed}">
		<view class="uni-navbar__content" 
			:class="{ 'uni-navbar--fixed': fixed, 'uni-navbar--shadow': shadow, 'uni-navbar--border': border }" 
			:style="{ 'background-color': themeBgColor }">
			<status-bar v-if="statusBar" />
			<view 
				:style="{ color: themeColor, backgroundColor: themeBgColor, height: navbarHeight, width: showMenuButtonWidth ? navWidth + 'px' : '100%' }" 
				class="uni-navbar__header">
				<!-- 左侧按钮 -->
				<view @tap="onClickLeft" class="uni-navbar__header-btns uni-navbar__header-btns-left" :style="{width:leftIconWidth}">
					<slot name="left">
						<view class="uni-navbar__content_view" v-if="leftIcon.length > 0">
							<uni-icons :color="themeColor" :type="leftIcon" size="20" />
						</view>
						<view :class="{ 'uni-navbar-btn-icon-left': !leftIcon.length > 0 }" class="uni-navbar-btn-text" v-if="leftText.length">
							<text :style="{ color: themeColor, fontSize: '12px' }">{{ leftText }}</text>
						</view>
					</slot>
				</view>
				
				<!-- 标题 -->
				<view class="uni-navbar__header-container " @tap="onClickTitle">
					<slot>
						<view class="uni-navbar__header-container-inner" v-if="title.length>0">
							<text class="uni-nav-bar-text uni-ellipsis-1" :style="{color: themeColor }">{{ title }}</text>
						</view>
					</slot>
				</view>
				
				<!-- 右侧按钮 -->
				<view @click="onClickRight" class="uni-navbar__header-btns uni-navbar__header-btns-right" :style="{width:rightIconWidth}">
					<slot name="right">
						<view v-if="rightIcon.length">
							<uni-icons :color="themeColor" :type="rightIcon" size="22" />
						</view>
						<view class="uni-navbar-btn-text" v-if="rightText.length && !rightIcon.length">
							<text class="uni-nav-bar-right-text" :style="{ color: themeColor}">{{ rightText }}</text>
						</view>
					</slot>
				</view>
			</view>
		</view>
		
		<!-- 占位容器（固定定位时使用） -->
		<view class="uni-navbar__placeholder" v-if="fixed">
			<status-bar v-if="statusBar" />
			<view class="uni-navbar__placeholder-view" :style="{ height:navbarHeight}" />
		</view>
	</view>
</template>

<script>
	import statusBar from "./uni-status-bar.vue";
	const getVal = (val) => typeof val === 'number' ? val + 'px' : val;

	export default {
		name: "UniNavBar",
		components: { statusBar },
		emits: ['clickLeft', 'clickRight', 'clickTitle'],
		props: {
			dark: { type: Boolean, default: false },
			title: { type: String, default: "" },
			leftText: { type: String, default: "" },
			rightText: { type: String, default: "" },
			leftIcon: { type: String, default: "" },
			rightIcon: { type: String, default: "" },
			fixed: { type: [Boolean, String], default: false },
			color: { type: String, default: "" },
			backgroundColor: { type: String, default: "" }, // 毛玻璃背景（默认半透明）
			statusBar: { type: [Boolean, String], default: false },
			shadow: { type: [Boolean, String], default: true }, // 毛玻璃建议开启阴影
			border: { type: [Boolean, String], default: false }, // 毛玻璃不需要边框
			height: { type: [Number, String], default: 44 },
			leftWidth: { type: [Number, String], default: 60 },
			rightWidth: { type: [Number, String], default: 60 },
			showMenuButtonWidth: { type: Boolean, default: false },
			stat: { type: [Boolean, String], default: '' }
		},
		data() {
			return { navWidth: 'auto' }
		},
		computed: {
			// 毛玻璃背景色（半透明）
			themeBgColor() {
				if (this.dark) {
					return this.backgroundColor || 'rgba(30, 30, 30, 0.1)' // 深色模式：半透明黑
				}
				return this.backgroundColor || 'rgba(255, 255, 255, 0)' // 浅色模式：半透明白
			},
			// 文字/图标颜色（适配毛玻璃背景）
			themeColor() {
				if (this.dark) {
					return this.color || '#ffffff' // 深色模式：白色文字
				}
				return this.color || '#333333' // 浅色模式：深色文字
			},
			navbarHeight() {
				// #ifdef MP-WEIXIN
				if (this.fixed && this.height === 0) {
					const menuBtnInfo = uni.getMenuButtonBoundingClientRect()
					const winInfo = uni.getWindowInfo()
					const statusHeight = winInfo.statusBarHeight
					const spaceHeight = menuBtnInfo.top - statusHeight
					return getVal(menuBtnInfo.height + spaceHeight * 2)
				}
				// #endif
				// #ifndef MP-WEIXIN
				if (this.fixed && this.height === 0) {
					return getVal(44)
				}
				// #endif
				return getVal(this.height)
			},
			leftIconWidth() { return getVal(this.leftWidth) },
			rightIconWidth() { return getVal(this.rightWidth) }
		},
		created() {
			// #ifdef MP-WEIXIN
			if (this.fixed) {
				const menuBtnInfo = uni.getMenuButtonBoundingClientRect()
				this.navWidth = menuBtnInfo.left
			}
			// #endif
		},
		mounted() {
			if (uni.report && this.stat && this.title !== '') {
				uni.report('title', this.title)
			}
		},
		methods: {
			onClickLeft() { this.$emit("clickLeft"); },
			onClickRight() { this.$emit("clickRight"); },
			onClickTitle() { this.$emit("clickTitle"); }
		}
	};
</script>

<style lang="scss" scoped>
	$nav-height: 44px;

	.uni-nvue-fixed {
		/* #ifdef APP-NVUE */
		position: sticky;
		/* #endif */
	}

	.uni-navbar {}

	.uni-nav-bar-text {
		/* #ifdef APP-PLUS */
		font-size: 34rpx;
		/* #endif */
		/* #ifndef APP-PLUS */
		font-size: 14px;
		/* #endif */
	}

	.uni-nav-bar-right-text {
		font-size: 12px;
	}

	// 毛玻璃核心样式（导航栏容器）
	.uni-navbar__content {
		position: relative;
		// 模糊效果（核心）
		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px); /* 兼容H5/微信小程序 */
	}

	.uni-navbar__content_view {}

	.uni-navbar-btn-text {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: column;
		justify-content: flex-start;
		align-items: center;
		line-height: 12px;
	}

	.uni-navbar__header {
		padding: 0 10px;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: row;
		height: $nav-height;
		font-size: 12px;
		box-sizing: border-box;
	}

	.uni-navbar__header-btns {
		/* #ifndef APP-NVUE */
		overflow: hidden;
		display: flex;
		/* #endif */
		flex-wrap: nowrap;
		flex-direction: row;
		width: 120rpx;
		justify-content: center;
		align-items: center;
		/* #ifdef H5 */
		cursor: pointer;
		/* #endif */
	}

	.uni-navbar__header-btns-left {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		width: 120rpx;
		justify-content: flex-start;
		align-items: center;
	}

	.uni-navbar__header-btns-right {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: row;
		justify-content: flex-end;
		align-items: center;
	}

	.uni-navbar__header-container {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex: 1;
		padding: 0 10px;
		overflow: hidden;
	}

	.uni-navbar__header-container-inner {
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex: 1;
		flex-direction: row;
		align-items: center;
		justify-content: center;
		font-size: 12px;
		overflow: hidden;
	}

	.uni-navbar__placeholder-view {
		height: $nav-height;
	}

	.uni-navbar--fixed {
		position: fixed;
		z-index: 998;
		/* #ifdef H5 */
		left: var(--window-left);
		right: var(--window-right);
		/* #endif */
		/* #ifndef H5 */
		left: 0;
		right: 0;
		/* #endif */
	}

	// 毛玻璃阴影（增强层次感）
	.uni-navbar--shadow {
		box-shadow: 0 2px 15px rgba(0, 0, 0, 0.1); /* 柔和阴影 */
	}

	// 隐藏底部边框（毛玻璃不需要）
	.uni-navbar--border {
		border-bottom: none !important;
	}

	.uni-ellipsis-1 {
		overflow: hidden;
		/* #ifndef APP-NVUE */
		white-space: nowrap;
		text-overflow: ellipsis;
		/* #endif */
		/* #ifdef APP-NVUE */
		lines: 1;
		text-overflow: ellipsis;
		/* #endif */
	}

	.uni-dark {}
</style>