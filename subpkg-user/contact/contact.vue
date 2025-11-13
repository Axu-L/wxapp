<template>
	<view class="contact-container">
		<uni-nav-bar title="联系我们" fixed="true" :border="false" status-bar left-icon="back" @clickLeft="goBack" />

		<scroll-view scroll-y="true" class="contact-content">
			<!-- 修改：添加内层包装容器 -->
			<view class="contact-content-wrapper">
				<!-- 公司信息 -->
				<view class="section company-info">
					<view class="section-title">
						<view class="title-icon"></view>
						<text>公司信息</text>
					</view>

					<view class="info-item">
						<uni-icons type="location" size="24" color="#C9A063"></uni-icons>
						<view class="info-content">
							<text class="info-label">公司地址</text>
							<text class="info-value">浙江省杭州市西湖区文三路 XX 号古韵文创园 A 座 8 楼</text>
						</view>
					</view>

					<view class="info-item">
						<uni-icons type="calendar" size="24" color="#C9A063"></uni-icons>
						<view class="info-content">
							<text class="info-label">营业时间</text>
							<text class="info-value">周一至周五：09:00 - 18:00</text>
							<text class="info-value">周六至周日：10:00 - 17:00</text>
						</view>
					</view>
				</view>

				<!-- 团队介绍 -->
				<view class="section team-intro">
					<view class="section-title">
						<view class="title-icon"></view>
						<text>团队介绍</text>
					</view>

					<view class="team-content">
						<text class="team-desc">
							雅物集，致力于传承与创新中华传统文化，将古韵之美融入现代生活。我们是一群热爱传统文化的年轻人，通过文创产品设计、AI诗歌创作等方式，让更多人感受到中国文化的魅力。
						</text>
						<text class="team-desc">
							我们的团队由资深设计师、文化研究者和技术开发者组成，每一件产品都经过精心打磨，力求将传统美学与现代工艺完美结合。
						</text>
					</view>

					<view class="team-members">
						<view class="member-item" v-for="member in teamMembers" :key="member.id">
							<image :src="member.avatar" mode="aspectFill" class="member-avatar"></image>
							<text class="member-name">{{ member.name }}</text>
							<text class="member-role">{{ member.role }}</text>
						</view>
					</view>
				</view>

				<!-- 留言反馈 -->
				<view class="section feedback-form">
					<view class="section-title">
						<view class="title-icon"></view>
						<text>留言反馈</text>
					</view>

					<view class="form-content">
						<view class="form-item">
							<text class="form-label">您的称呼</text>
							<input class="form-input" v-model="formData.name" placeholder="请输入您的称呼" />
						</view>

						<view class="form-item">
							<text class="form-label">联系方式</text>
							<input class="form-input" v-model="formData.contact" type="number" placeholder="请输入手机号或邮箱" />
						</view>

						<view class="form-item">
							<text class="form-label">留言内容</text>
							<textarea class="form-textarea" v-model="formData.message" placeholder="请输入您的意见或建议..." maxlength="500" />
							<text class="char-count">{{ formData.message.length }}/500</text>
						</view>

						<button class="submit-btn" @click="submitFeedback">提交反馈</button>
					</view>
				</view>
			</view>
		</scroll-view>

		<!-- 传统纹样装饰 -->
		<view class="decoration-bg"></view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			formData: {
				name: '',
				contact: '',
				message: ''
			},
			teamMembers: [
				{
					id: 1,
					name: '李雅韵',
					role: '创始人/艺术总监',
					avatar: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				},
				{
					id: 2,
					name: '王墨轩',
					role: '首席设计师',
					avatar: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				},
				{
					id: 3,
					name: '张诗涵',
					role: '文化研究员',
					avatar: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png'
				}
			]
		};
	},
	methods: {
		goBack() {
			uni.navigateBack();
		},
		submitFeedback() {
			if (!this.formData.name.trim()) {
				uni.showToast({
					title: '请输入您的称呼',
					icon: 'none'
				});
				return;
			}

			if (!this.formData.contact.trim()) {
				uni.showToast({
					title: '请输入联系方式',
					icon: 'none'
				});
				return;
			}

			if (!this.formData.message.trim()) {
				uni.showToast({
					title: '请输入留言内容',
					icon: 'none'
				});
				return;
			}

			uni.showLoading({
				title: '提交中...'
			});

			setTimeout(() => {
				uni.hideLoading();
				uni.showToast({
					title: '提交成功，感谢您的反馈！',
					icon: 'success'
				});

				this.formData = {
					name: '',
					contact: '',
					message: ''
				};
			}, 1500);
		}
	}
};
</script>

<style lang="scss" scoped>
.contact-container {
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
	position: relative;
}

.decoration-bg {
	position: fixed;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	width: 600rpx;
	height: 600rpx;
	background-image: url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><circle cx="100" cy="100" r="80" fill="none" stroke="%23C9A063" stroke-width="0.5" opacity="0.1"/><circle cx="100" cy="100" r="60" fill="none" stroke="%23C9A063" stroke-width="0.5" opacity="0.1"/><circle cx="100" cy="100" r="40" fill="none" stroke="%23C9A063" stroke-width="0.5" opacity="0.1"/></svg>');
	background-size: contain;
	pointer-events: none;
	opacity: 0.5;
	z-index: 0;
}

.contact-content {
	height: calc(100vh - 88rpx);
	position: relative;
	z-index: 1;
	
	/* 修改：内层包装容器 */
	.contact-content-wrapper {
		padding: 20rpx 30rpx;
	}
}

.section {
	background: #fff;
	border-radius: 20rpx;
	padding: 40rpx 30rpx;
	margin-bottom: 20rpx;
	box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.05);

	.section-title {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
		padding-bottom: 20rpx;
		border-bottom: 2rpx solid #f0f0f0;

		.title-icon {
			width: 8rpx;
			height: 32rpx;
			background: linear-gradient(to bottom, #C9A063, #A67C52);
			border-radius: 4rpx;
			margin-right: 16rpx;
		}

		text {
			font-size: 32rpx;
			color: #333;
			font-weight: 600;
		}
	}
}

.company-info {
	.info-item {
		display: flex;
		margin-bottom: 30rpx;

		&:last-child {
			margin-bottom: 0;
		}

		.info-content {
			flex: 1;
			margin-left: 20rpx;

			.info-label {
				display: block;
				font-size: 26rpx;
				color: #999;
				margin-bottom: 8rpx;
			}

			.info-value {
				display: block;
				font-size: 28rpx;
				color: #333;
				line-height: 1.6;
				margin-bottom: 4rpx;
			}
		}
	}
}

.team-intro {
	.team-content {
		.team-desc {
			display: block;
			font-size: 28rpx;
			color: #666;
			line-height: 1.8;
			margin-bottom: 20rpx;
			text-indent: 2em;

			&:last-child {
				margin-bottom: 30rpx;
			}
		}
	}

	.team-members {
		display: flex;
		justify-content: space-around;
		margin-top: 40rpx;

		.member-item {
			display: flex;
			flex-direction: column;
			align-items: center;

			.member-avatar {
				width: 120rpx;
				height: 120rpx;
				border-radius: 50%;
				margin-bottom: 16rpx;
				border: 4rpx solid #C9A063;
			}

			.member-name {
				font-size: 28rpx;
				color: #333;
				font-weight: 600;
				margin-bottom: 8rpx;
			}

			.member-role {
				font-size: 24rpx;
				color: #999;
			}
		}
	}
}

.feedback-form {
	.form-content {
		.form-item {
			margin-bottom: 30rpx;
			position: relative;

			.form-label {
				display: block;
				font-size: 28rpx;
				color: #333;
				margin-bottom: 16rpx;
				font-weight: 600;

				&::before {
					content: '*';
					color: #ff6b6b;
					margin-right: 4rpx;
				}
			}

			.form-input {
				width: 100%;
				height: 80rpx;
				background: #f8f8f8;
				border-radius: 12rpx;
				padding: 0 24rpx;
				font-size: 28rpx;
				color: #333;
				box-sizing: border-box;

				&::placeholder {
					color: #ccc;
				}
			}

			.form-textarea {
				width: 100%;
				min-height: 200rpx;
				background: #f8f8f8;
				border-radius: 12rpx;
				padding: 20rpx 24rpx;
				font-size: 28rpx;
				color: #333;
				box-sizing: border-box;

				&::placeholder {
					color: #ccc;
				}
			}

			.char-count {
				display: block;
				text-align: right;
				font-size: 24rpx;
				color: #999;
				margin-top: 8rpx;
			}
		}

		.submit-btn {
			width: 100%;
			height: 90rpx;
			background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
			color: #fff;
			border-radius: 45rpx;
			font-size: 32rpx;
			font-weight: 600;
			border: none;
			box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);
			margin-top: 20rpx;
		}
	}
}
</style>