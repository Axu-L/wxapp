<template>
	<view class="container">
		<view class="search-box">
			<view class="search-bar-wrapper">
				<uni-search-bar class="flex-1" @confirm="search" @input="input" :radius="100" bgColor="#FFFFFF" cancel-button="none"
					v-model="kw" placeholder="搜索您心仪的商品">
					<uni-icons slot="searchIcon" color="#C9A063" size="18" type="search" />
				</uni-search-bar>
				<view class="search-btn" @click="search">搜索</view>
			</view>
			
			<!-- 搜索建议/结果列表 -->
			<view class="sugg-list" v-if="searchResults.length !== 0">
				<view class="sugg-item" v-for="(item, i) in searchResults" :key="i" @click="gotoDetail(item)">
					<view class="goods-name">{{item.name}}</view>
					<uni-icons type="arrowright" size="16" color="#999"></uni-icons>
				</view>
			</view>
			
			<!-- 搜索历史 -->
			<view class="history-box" v-else>
				<!-- 标题区域 -->
				<view class="history-title">
					<text>搜索历史</text>
					<uni-icons type="trash" size="17" @click="clearHistory" color="#999"></uni-icons>
				</view>
				<!-- 列表区域 -->
				<view class="history-list">
					<view class="history-tag" v-for="(item, i) in historyList" :key="i" @click="gotoGoodsList(item)">
						{{item}}
					</view>
					<view v-if="historyList.length === 0" class="empty-history">暂无搜索历史</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { getSearchSuggest } from '../../api/api.js';

	export default {
		data() {
			return {
				// 延时器的timerID
				timer: null,
				// 搜索关键词
				kw: '',
				// 搜索结果列表
				searchResults: [],
				// 搜索历史
				historyList: []
			}
		},
		onLoad() {
			this.historyList = JSON.parse(uni.getStorageSync('kw') || '[]');
		},
		methods: {
			// 输入事件处理（防抖）
			input(e) {
				// 清除上一次的延时器
				clearTimeout(this.timer);
				// 重启延时器
				this.timer = setTimeout(() => {
					this.kw = e; // uni-search-bar 的 input 事件直接返回 value
					this.getSearchList();
				}, 500);
			},
			
			// 获取搜索结果
			async getSearchList() {
				if (this.kw.length === 0) {
					this.searchResults = [];
					return;
				}
				try {
					// 调用搜索建议接口
					const res = await getSearchSuggest(this.kw);
					if (res.code === 1) {
						this.searchResults = res.data || [];
					}
				} catch (error) {
					console.error('搜索失败', error);
				}
			},

			// 确认搜索（回车/点击搜索按钮）
			search(e) {
				// 兼容 uni-search-bar 的 confirm 事件和 view 的 click 事件
				const keyword = (e && e.value) ? e.value : this.kw;
				
				if (!keyword || !keyword.trim()) return;
				
				this.saveSearchHistory(keyword);
				
				// 跳转到独立搜索结果页
				uni.navigateTo({
					url: `/subpkg-home/search-result/search-result?query=${keyword}`
				});
			},

			// 保存搜索历史
			saveSearchHistory(kw) {
				const set = new Set(this.historyList);
				set.delete(kw); 
				set.add(kw);
				this.historyList = [kw, ...this.historyList.filter(h => h !== kw)];
				
				if(this.historyList.length > 10) {
					this.historyList = this.historyList.slice(0, 10);
				}
				
				uni.setStorageSync('kw', JSON.stringify(this.historyList));
			},

			// 清空历史
			clearHistory() {
				uni.showModal({
					title: '提示',
					content: '确认清空搜索历史吗？',
					success: (res) => {
						if (res.confirm) {
							this.historyList = [];
							uni.setStorageSync('kw', '[]');
						}
					}
				});
			},

			// 点击历史标签重新搜索
			gotoGoodsList(kw) {
				this.kw = kw;
				this.search(); // 复用 search 方法进行跳转
			},

			// 跳转详情 -> 改为跳转搜索结果页（因为用户要求搜索建议也是跳转结果页）
			gotoDetail(item) {
				this.kw = item.name;
				this.search();
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
		min-height: 100vh;
		padding-top: 20rpx;
	}

	.search-box {
		position: sticky;
		top: 0;
		z-index: 999;
		padding: 0 20rpx;
	}
	
	.search-bar-wrapper {
		display: flex;
		align-items: center;
		gap: 20rpx;
		
		.flex-1 {
			flex: 1;
		}
		
		.search-btn {
			font-size: 30rpx;
			color: #C9A063;
			font-weight: bold;
			padding: 10rpx 20rpx;
		}
	}
	
	/* 搜索建议列表 */
	.sugg-list {
		padding: 0 20rpx;
		background-color: #fff;
		border-radius: 20rpx;
		margin-top: 20rpx;
		box-shadow: 0 4rpx 20rpx rgba(0,0,0,0.05);
		
		.sugg-item {
			display: flex;
			align-items: center;
			justify-content: space-between;
			padding: 26rpx 0;
			border-bottom: 1rpx solid #f5f5f5;
			
			&:last-child {
				border-bottom: none;
			}
			
			.goods-name {
				font-size: 28rpx;
				color: #333;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}
	}

	/* 历史记录 */
	.history-box {
		padding: 0 10rpx;
		margin-top: 40rpx;
		
		.history-title {
			display: flex;
			justify-content: space-between;
			align-items: center;
			height: 80rpx;
			font-size: 30rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 10rpx;
			padding: 0 10rpx;
		}
		
		.history-list {
			display: flex;
			flex-wrap: wrap;
			gap: 20rpx;
			
			.history-tag {
				padding: 12rpx 28rpx;
				background-color: #fff;
				border-radius: 30rpx;
				font-size: 26rpx;
				color: #666;
				box-shadow: 0 2rpx 10rpx rgba(0,0,0,0.03);
			}
			
			.empty-history {
				font-size: 26rpx;
				color: #999;
				padding: 20rpx 10rpx;
			}
		}
	}
</style>