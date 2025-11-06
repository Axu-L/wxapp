<template>
	<view class="uni-cursor-point">
		<!-- 隐藏展开菜单（始终不显示） -->
		<view v-if="false" class="uni-fab"></view>

		<!-- 主悬浮按钮 -->
		<view 
			:class="{
				'uni-fab__circle--leftBottom': leftBottom,
				'uni-fab__circle--rightBottom': rightBottom,
				'uni-fab__circle--leftTop': leftTop,
				'uni-fab__circle--rightTop': rightTop
			}" 
			class="uni-fab__circle" 
			:style="{ 
				'bottom': nvueBottom + 'px',
				'background-color': styles.buttonColor 
			}" 
			@click="_onClick"
		>
			<!-- 图片图标（无旋转动画） -->
			<image 
				class="fab-circle-icon" 
				:src="styles.iconPath" 
				mode="aspectFit"
				:style="{ 
					width: styles.iconSize + 'px', 
					height: styles.iconSize + 'px',
					tintColor: styles.iconColor 
				}"
			></image>
		</view>
	</view>
</template>

<script>
let platform = 'other'
// #ifdef APP-NVUE
platform = uni.getSystemInfoSync().platform
// #endif

export default {
	name: 'UniFab',
	emits: ['fabClick'],
	props: {
		pattern: {
			type: Object,
			default () {
				return {}
			}
		},
		horizontal: {
			type: String,
			default: 'left'
		},
		vertical: {
			type: String,
			default: 'bottom'
		}
	},
	data() {
		return {
			isAndroidNvue: platform === 'android',
			styles: {
				iconPath: '', // 本地图片路径
				iconSize: 60, // 图标尺寸
				iconColor: '', // 图片染色（可选）
				buttonColor: 'transparent' // 默认透明背景
			}
		}
	},
	computed: {
		// 位置判断
		leftBottom() {
			return this.horizontal === 'left' && this.vertical === 'bottom'
		},
		rightBottom() {
			return this.horizontal === 'right' && this.vertical === 'bottom'
		},
		leftTop() {
			return this.horizontal === 'left' && this.vertical === 'top'
		},
		rightTop() {
			return this.horizontal === 'right' && this.vertical === 'top'
		},
		// 底部安全距离
		nvueBottom() {
			// #ifdef APP-NVUE
			const safeBottom = uni.getSystemInfoSync().windowBottom;
			return 30 + safeBottom
			// #endif
			// #ifndef APP-NVUE
			return 30
			// #endif
		}
	},
	watch: {
		pattern: {
			handler(val) {
				this.styles = Object.assign({}, this.styles, val)
			},
			deep: true,
			immediate: true
		}
	},
	created() {
		this.styles = Object.assign({}, this.styles, this.pattern)
	},
	methods: {
		// 主按钮点击事件
		_onClick() {
			this.$emit('fabClick')
		}
	}
}
</script>

<style lang="scss" scoped>
.uni-cursor-point {
	/* #ifdef H5 */
	cursor: pointer;
	/* #endif */
}

.uni-fab__circle {
	position: fixed;
	display: flex;
	justify-content: center;
	align-items: center;
	width: auto; /* 自适应图片大小 */
	height: auto;
	border-radius: 0; /* 取消圆角 */
	z-index: 999; /* 确保在最上层 */
	/* 去除阴影和边框 */
	box-shadow: none;
	border: none;
}

/* 位置样式 */
.uni-fab__circle--leftBottom {
	left: 30rpx;
	bottom: 30rpx;
	/* #ifdef H5 */
	left: calc(30rpx + var(--window-left));
	bottom: calc(30rpx + var(--window-bottom));
	/* #endif */
}

.uni-fab__circle--rightBottom {
	right: 30rpx;
	bottom: 30rpx;
	/* #ifdef H5 */
	right: calc(30rpx + var(--window-right));
	bottom: calc(30rpx + var(--window-bottom));
	/* #endif */
}

.uni-fab__circle--leftTop {
	left: 30rpx;
	top: 30rpx;
	/* #ifdef H5 */
	left: calc(30rpx + var(--window-left));
	top: calc(30rpx + var(--window-top));
	/* #endif */
}

.uni-fab__circle--rightTop {
	right: 30rpx;
	top: 30rpx;
	/* #ifdef H5 */
	right: calc(30rpx + var(--window-right));
	top: calc(30rpx + var(--window-top));
	/* #endif */
}

/* 图标样式（无旋转动画） */
.fab-circle-icon {
	transition: none; /* 取消过渡动画 */
}
</style>