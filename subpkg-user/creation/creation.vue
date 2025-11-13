<template>
	<view class="creation-container">
		<uni-nav-bar title="创作记录" fixed="true" :border="false" status-bar left-icon="back" @clickLeft="goBack" />

		<!-- 分类tabs -->
		<view class="creation-tabs">
			<view v-for="(tab, index) in tabs" :key="index" 
				:class="['tab-item', activeTab === index ? 'active' : '']"
				@click="changeTab(index)">
				<text>{{ tab.name }}</text>
			</view>
		</view>

		<!-- 创作列表 -->
		<scroll-view scroll-y="true" class="creation-list" @scrolltolower="loadMore">
			<view class="creation-list-wrapper">
				<view v-if="creationList.length === 0" class="empty-creation">
					<uni-icons type="image" size="200" color="#d5d5d5"></uni-icons>
					<text class="empty-text">暂无创作记录</text>
					<button class="go-create-btn" @click="goCreate">开始创作</button>
				</view>

				<view v-else class="creation-items">
					<view class="creation-item" v-for="item in creationList" :key="item.id">
						<view :class="['item-type-tag', 'type-' + item.type]">
							{{ item.type === 'diy' ? 'DIY设计' : 'AI诗歌' }}
						</view>

						<!-- 左侧图片 -->
						<view class="item-image-box" @click="previewImage(item.image)">
							<image :src="item.image" mode="aspectFill" class="item-image"></image>
						</view>

						<!-- 右侧信息 -->
						<view class="item-content">
							<view class="item-info">
								<text class="item-title">{{ item.title }}</text>
								<text class="item-time">{{ item.createTime }}</text>
								<view :class="['item-status', 'status-' + item.status]">
									{{ getStatusText(item.status) }}
								</view>
							</view>

							<!-- 操作按钮 -->
							<view class="item-actions">
								<view class="action-btn btn-edit" @click="editCreation(item)">
									<uni-icons type="compose" size="18" color="#C9A063"></uni-icons>
									<text>编辑</text>
								</view>
								<view class="action-btn btn-delete" @click="deleteCreation(item.id)">
									<uni-icons type="trash" size="18" color="#ff6b6b"></uni-icons>
									<text>删除</text>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 传统纹样装饰 -->
		<view class="decoration-left"></view>
		<view class="decoration-right"></view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			activeTab: 0,
			tabs: [
				{ name: '全部', type: '' },
				{ name: 'DIY设计', type: 'diy' },
				{ name: 'AI诗歌', type: 'ai' }
			],
			creationList: [
				{
					id: 1,
					type: 'diy',
					title: '我的专属马克杯设计',
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					createTime: '2024-01-15 14:30',
					status: 1
				},
				{
					id: 2,
					type: 'ai',
					title: '春江花月夜',
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					createTime: '2024-01-14 10:20',
					status: 1
				},
				{
					id: 3,
					type: 'diy',
					title: '水墨风帆布包',
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					createTime: '2024-01-13 16:45',
					status: 0
				},
				{
					id: 4,
					type: 'ai',
					title: '静夜思',
					image: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png',
					createTime: '2024-01-12 09:15',
					status: 2
				}
			]
		};
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		changeTab(index) {
			this.activeTab = index;
		},
		getStatusText(status) {
			const statusMap = {
				0: '草稿',
				1: '已完成',
				2: '生产中'
			};
			return statusMap[status] || '';
		},
		previewImage(url) {
			uni.previewImage({
				urls: [url],
				current: url
			});
		},
		editCreation(item) {
			uni.showToast({
				title: `编辑${item.type === 'diy' ? 'DIY设计' : 'AI诗歌'}`,
				icon: 'none'
			});
		},
		deleteCreation(id) {
			uni.showModal({
				title: '提示',
				content: '确定删除该创作吗？',
				success: (res) => {
					if (res.confirm) {
						this.creationList = this.creationList.filter(item => item.id !== id);
						uni.showToast({
							title: '删除成功',
							icon: 'success'
						});
					}
				}
			});
		},
		goCreate() {
			uni.switchTab({
				url: '/pages/product/product'
			});
		},
		loadMore() {}
	}
};
</script>

<style lang="scss" scoped>
.creation-container {
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	position: relative;
}

.decoration-left,
.decoration-right {
	position: fixed;
	width: 120rpx;
	height: 400rpx;
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 200"><path d="M25,0 Q35,50 25,100 T25,200" stroke="%23C9A063" stroke-width="1" fill="none" opacity="0.15"/></svg>');
	background-repeat: repeat-y;
	pointer-events: none;
	opacity: 0.5;
}

.decoration-left {
	left: 0;
	top: 200rpx;
}

.decoration-right {
	right: 0;
	top: 300rpx;
	transform: scaleX(-1);
}

.creation-tabs {
	display: flex;
	background: #fff;
	padding: 20rpx 30rpx;
	box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);

	.tab-item {
		flex: 1;
		text-align: center;
		padding: 20rpx 0;
		font-size: 28rpx;
		color: #666;
		position: relative;
		transition: all 0.3s;

		&.active {
			color: #C9A063;
			font-weight: 600;

			&::after {
				content: '';
				position: absolute;
				bottom: 0;
				left: 50%;
				transform: translateX(-50%);
				width: 60rpx;
				height: 6rpx;
				background: linear-gradient(to right, #C9A063, #A67C52);
				border-radius: 3rpx;
			}
		}
	}
}

.creation-list {
	height: calc(100vh - 88rpx - 100rpx);
	
	.creation-list-wrapper {
		padding: 20rpx 30rpx;
	}

	.empty-creation {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding-top: 200rpx;

		.empty-text {
			font-size: 28rpx;
			color: #999;
			margin: 40rpx 0 60rpx;
		}

		.go-create-btn {
			width: 300rpx;
			height: 80rpx;
			background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
			color: #fff;
			border-radius: 40rpx;
			font-size: 30rpx;
			border: none;
			box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);
		}
	}

	.creation-items {
		display: flex;
		flex-direction: column;
		gap: 20rpx;

		.creation-item {
			position: relative;
			display: flex;
			background: #fff;
			border-radius: 20rpx;
			overflow: hidden;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);
			transition: transform 0.3s;
			padding: 20rpx;

			&:active {
				transform: scale(0.98);
			}

			.item-type-tag {
				position: absolute;
				top: 20rpx;
				right: 20rpx;
				padding: 8rpx 20rpx;
				color: #fff;
				font-size: 22rpx;
				border-radius: 20rpx;
				z-index: 2;
				backdrop-filter: blur(10rpx);
				box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.1);

				&.type-diy {
					background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
				}

				&.type-ai {
					background: linear-gradient(135deg, #3498db 0%, #2980b9 100%);
				}
			}

			.item-image-box {
				position: relative;
				width: 200rpx;
				height: 200rpx;
				flex-shrink: 0;
				margin-right: 20rpx;

				.item-image {
					width: 100%;
					height: 100%;
					border-radius: 12rpx;
				}
			}

			.item-content {
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				padding-right: 10rpx;

				.item-info {
					flex: 1;

					.item-title {
						font-size: 30rpx;
						color: #333;
						font-weight: 600;
						display: block;
						margin-bottom: 16rpx;
						overflow: hidden;
						text-overflow: ellipsis;
						white-space: nowrap;
						padding-right: 100rpx;
					}

					.item-time {
						font-size: 24rpx;
						color: #999;
						display: block;
						margin-bottom: 16rpx;
					}

					.item-status {
						display: inline-block;
						padding: 6rpx 20rpx;
						border-radius: 16rpx;
						font-size: 22rpx;

						&.status-0 {
							background: #f0f0f0;
							color: #999;
						}

						&.status-1 {
							background: #e8f5e9;
							color: #4caf50;
						}

						&.status-2 {
							background: #e3f2fd;
							color: #2196f3;
						}
					}
				}

				/* 修改：缩小按钮宽度 */
				.item-actions {
					display: flex;
					gap: 12rpx;
					margin-top: 20rpx;
					margin-left: auto;
					.action-btn {
						
						min-width: 100rpx;
						display: flex;
						align-items: center;
						justify-content: center;
						gap: 6rpx;
						padding: 10rpx 18rpx;
						border-radius: 32rpx;
						font-size: 24rpx;
						transition: all 0.3s;

						text {
							white-space: nowrap;
						}

						&.btn-edit {
							background: #fff;
							border: 1rpx solid #C9A063;
							color: #C9A063;

							&:active {
								background: #faf8f5;
							}
						}

						&.btn-delete {
							background: #fff;
							border: 1rpx solid #ff6b6b;
							color: #ff6b6b;

							&:active {
								background: #fff5f5;
							}
						}
					}
				}
			}
		}
	}
}
</style>