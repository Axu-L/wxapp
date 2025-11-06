<template>
	<view>
		<uni-nav-bar left-icon="left" fixed="true" :border="false"  @clickLeft="back" status-bar />
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" :circular="true">
			<swiper-item>
				<view class="swiper-item">
					<image src="/static/my-icons/DIY.png" mode=""></image>
				</view>
			</swiper-item>
			<swiper-item>
				<view class="swiper-item">
					<image src="/static/my-icons/名人鉴.png" mode=""></image>
				</view>
			</swiper-item>
			<swiper-item>
				<view class="swiper-item">
					<image src="/static/my-icons/地生韵.png" mode=""></image>
				</view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		},
		methods: {
			back() {
				console.log("1")
				uni.navigateBack({
				  delta: 1,
				});
			},
		}
	}
</script>

<style lang="scss">

</style>
