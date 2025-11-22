<template>
	<view class="container">
		<view class="search-box">
			<uni-search-bar @confirm="search" @input="input" :radius="100" bgColor="#EEEEEE" cancel-button="none"
				v-model="query">
				<uni-icons slot="searchIcon" color="#C9A063" size="18" type="search" />
			</uni-search-bar>
			<view class="sugg-list" v-if="searchResults.length !== 0">
				<view class="sugg-item" v-for="(item,i) in searchResults" :key="i" @click="gotoDetail(item)">
					<view class="goods-name">{{item.goods_name}}</view>
					<uni-icons type="arrowright" size="16"></uni-icons>
				</view>
			</view>
			<view class="history-box" v-else>
				<!-- 标题区域 -->
				<view class="history-title">
					<text>搜索历史</text>
					<uni-icons type="trash" size="17" @click="clearHistory"></uni-icons>
				</view>
				<!-- 列表区域 -->
				<view class="history-list">
					<uni-tag :text="item" v-for="(item, i) in historys" :key="i" @click="gotoGoodsList(item)"></uni-tag>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 延时器的timerID
				timer: null,
				// 搜索关键词
				kw: '',
				// 搜索结果列表
				searchResults: [],
				historyList: []
			}
		},
		methods: {
			search(e) {
				console.log("search")
			},
			input(e) {
				console.log(e)
			},
			clearHistory() {

			},
			gotoGoodsList(item) {

			},
			gotoDetail(item){
				
			}
		}
	}
</script>

<style>
	.container {
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
		min-height: 100vh;
	}

	.search-box {}
</style>