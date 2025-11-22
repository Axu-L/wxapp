<template>
	<view class="create-page">
		<uni-nav-bar title="诗词创作" left-icon="left" fixed="true" :border="false" @clickLeft="back" status-bar
			color="#333333" />

		<view class="content">
			<view class="poem-card-wrapper">
				<view class="poem-card" id="poem-card">
					<view class="poem-result">

					<template v-if="isLoading">
						<text class="loading-text">正在为「{{ userInput }}」创作诗句...</text>
					</template>

						<template v-else-if="poemResult || poemTitle">
							<view v-if="poemTitle" class="poem-title">{{ poemTitle }}</view>
							<view v-if="poemTitle" class="title-divider"></view>
							<view class="poem-text" v-html="poemResult"></view>
						</template>

					<template v-else>
						<text class="poem-text">{{ errorMsg || '点击「再次创作」生成诗句' }}</text>
					</template>
					</view>

					<view class="tag">诗韵千年·原创</view>
				</view>
			</view>

			<button class="recreate-button" @click="generatePoem" :loading="isLoading" :disabled="isLoading">
				{{ isLoading ? '创作中...' : '再次创作' }}
			</button>

			<view class="action-buttons">
				<button class="action-button share-button" @click="sharePoem"><uni-icons type="redo"
						color="#8B7355"></uni-icons>分享图片</button>
				<button class="action-button save-button" @click="saveAndShareImage"><uni-icons type="pulldown"
						color="#8B7355"></uni-icons>保存图片</button>
			</view>
		</view>

		<!-- 隐藏的 canvas 用于生成图片 -->
		<canvas canvas-id="poem-canvas" class="hidden-canvas" :style="'width:' + canvasWidth + 'px;height:' + canvasHeight + 'px'"></canvas>
	</view>
</template>

<script>
export default {
	data() {
		return {
			userInput: "",
			poemResult: "",
			isLoading: false,
			errorMsg: "",
			poemTitle: "",
			poemFullContent: "",
			canvasWidth: 750,
			canvasHeight: 1000,
			shareImageUrl: '',
			isImageReady: false,
		};
	},
	onLoad(options) {
		if (options.userInput) {
			this.userInput = decodeURIComponent(options.userInput);
			this.generatePoem();
		}
		
		wx.showShareMenu({
			withShareTicket: true,
			menus: ['shareAppMessage', 'shareTimeline']
		});
	},
	onShareAppMessage(res) {
		console.log('分享来源：', res.from);
		
		const shareContent = this.poemFullContent ? 
			this.poemFullContent.replace(/<br\/?>/g, '\n').replace(/<[^>]+>/g, '').substring(0, 50) : 
			'诗韵千年，为你创作专属诗词';
		
		return {
			title: this.poemTitle || '我创作了一首诗，快来看看',
			path: `/subpkg/My-Create/My-Create?userInput=${encodeURIComponent(this.userInput)}`,
			imageUrl: this.shareImageUrl || '',
			success: (shareRes) => {
				console.log('分享成功', shareRes);
				uni.showToast({
					title: '分享成功',
					icon: 'success'
				});
			},
			fail: (err) => {
				console.log('分享失败', err);
			}
		};
	},
	methods: {
		back() {
			uni.navigateBack({
				delta: 1,
			});
		},

		simulateStream(fullContent) {
			if (!fullContent) return;

			const chars = fullContent.split('');
			let index = 0;
			this.poemResult = "";

			const typeWriter = () => {
				if (index < chars.length) {
					this.poemResult += chars[index];
					index++;
					setTimeout(typeWriter, 50);
				}
			};
			typeWriter();
		},

		async generatePoem() {
			if (!this.userInput) {
				this.errorMsg = "缺少地名参数，无法创作";
				return;
			}

			this.isLoading = true;
			this.poemResult = "";
			this.errorMsg = "";
			this.poemTitle = "";
			this.poemFullContent = "";

			try {
				const model = wx.cloud.extend.AI.createModel("deepseek");

				const systemPrompt = "请严格按照七言绝句（共四句，每句七字）格律要求创作，平仄需符合规则，押韵要和谐，韵脚字需在同一韵部，对诗名进行润色，诗名风格不要太局限，同时，要融入生动的意象、丰富的情感与优美的意境，展现出古诗词的韵味与美感。。诗歌内容中必须在第二句和第四句句末使用换行符（\\n）进行分隔。请严格按照以下 JSON 结构输出：```json{ \"title\": '{}', \"content\": '{}'}```其中`{}`表示需要填充的内容";

				const userContent = this.userInput;

				const res = await model.streamText({
					data: {
						model: "deepseek-v3-function-call",
						messages: [
							{
								role: "system",
								content: systemPrompt
							},
							{
								role: "user",
								content: userContent
							}
						]
					}
				});

				let fullText = "";
				for await (let str of res.textStream) {
					fullText += str;
					this.poemResult = "正在接收 AI 数据，请稍候...";
				}

				let jsonData;
				try {
					const cleanJsonString = fullText
						.replace(/```json|```/g, '')
						.trim();

					jsonData = JSON.parse(cleanJsonString);

				} catch (e) {
					console.error("JSON解析失败：", e);
					this.errorMsg = "AI返回的格式错误，无法解析诗句。";
					this.isLoading = false;
					return;
				}

				if (jsonData && jsonData.title && jsonData.content) {
					this.poemTitle = jsonData.title;

					const rawContent = jsonData.content;
					this.poemFullContent = rawContent.replace(/。/g, "。<br/>");

					this.simulateStream(this.poemFullContent);
					
					setTimeout(() => {
						this.prepareShareImage();
					}, 2000);
				} else {
					this.errorMsg = "缺少标题或内容字段。";
				}

			} catch (err) {
				console.error("诗句生成失败：", err);
				this.errorMsg = "生成失败，请检查网络或重试。";
			} finally {
				this.isLoading = false;
			}
		},

		async drawPoemToCanvas() {
			return new Promise((resolve, reject) => {
				const ctx = uni.createCanvasContext('poem-canvas', this);
				const width = this.canvasWidth;
				const height = this.canvasHeight;
				
				ctx.clearRect(0, 0, width, height);
				
				const gradient = ctx.createLinearGradient(0, 0, 0, height);
				gradient.addColorStop(0, '#FFF9F0');
				gradient.addColorStop(0.5, '#FFF5E6');
				gradient.addColorStop(1, '#FFEFDB');
				ctx.setFillStyle(gradient);
				
				const padding = 25;
				const borderRadius = 15;
				this.drawRoundRect(ctx, padding, padding, width - padding * 2, height - padding * 2, borderRadius);
				ctx.fill();
				
				ctx.setStrokeStyle('#D9BDA6');
				ctx.setLineWidth(3);
				ctx.stroke();
				
				const rawContent = this.poemFullContent || this.poemResult || '';
				let contentText = rawContent.replace(/<br\/?>/g, '').replace(/<[^>]+>/g, '').trim();
				
				const sentencePattern = /([^。！？]+)([。！？])/g;
				const sentences = [];
				let match;
				while ((match = sentencePattern.exec(contentText)) !== null) {
					const sentenceText = match[1].trim();
					const punctuation = match[2];
					if (sentenceText) {
						sentences.push({
							text: sentenceText,
							punctuation: punctuation
						});
					}
				}
				
				if (sentences.length === 0) {
					contentText.split(/[。！？]/).forEach(s => {
						const trimmed = s.trim();
						if (trimmed) {
							sentences.push({
								text: trimmed,
								punctuation: '。'
							});
						}
					});
				}
				
				const displayLines = sentences.map(s => {
					return s.text + s.punctuation;
				});
				
				const titleFontSize = 20;
				const titleSpacing = 20;
				const dividerSpacing = 25;
				const titleHeight = this.poemTitle ? (titleFontSize + titleSpacing + dividerSpacing) : 0;
				
				const contentFontSize = 16;
				const lineHeight = 35;
				const contentHeight = displayLines.length * lineHeight;
				
				const totalBlockHeight = titleHeight + contentHeight;
				
				const tagTopY = height - padding - 30;
				const topPadding = 50;
				const availableHeight = tagTopY - topPadding;
				
				const blockStartY = topPadding + (availableHeight - totalBlockHeight) / 2;
				
				if (this.poemTitle) {
					ctx.setFillStyle('#8B7355');
					ctx.setFontSize(titleFontSize);
					ctx.setTextAlign('center');
					
					const titleY = blockStartY + titleFontSize;
					ctx.fillText(this.poemTitle, width / 2, titleY);
					
					const dividerWidth = width * 0.6;
					const dividerX = (width - dividerWidth) / 2;
					ctx.setStrokeStyle('#D9BDA6');
					ctx.setLineWidth(1);
					ctx.beginPath();
					ctx.moveTo(dividerX, blockStartY + titleFontSize + titleSpacing);
					ctx.lineTo(dividerX + dividerWidth, blockStartY + titleFontSize + titleSpacing);
					ctx.stroke();
				}
				
				ctx.setFillStyle('#000000');
				ctx.setFontSize(contentFontSize);
				ctx.setTextAlign('center');
				
				const contentStartY = blockStartY + titleHeight + 15;
				
				displayLines.forEach((line, index) => {
					const y = contentStartY + index * lineHeight;
					ctx.fillText(line, width / 2, y);
				});
				
				ctx.setFillStyle('#8B7355');
				ctx.setFontSize(12);
				ctx.setTextAlign('right');
				const tagX = width - padding - 10;
				const tagY = height - padding - 10;
				ctx.fillText('诗韵千年·原创', tagX, tagY);
				
				ctx.draw(false, () => {
					setTimeout(() => {
						resolve();
					}, 300);
				});
			});
		},

		drawRoundRect(ctx, x, y, width, height, radius) {
			ctx.beginPath();
			ctx.moveTo(x + radius, y);
			ctx.lineTo(x + width - radius, y);
			ctx.arc(x + width - radius, y + radius, radius, -Math.PI / 2, 0);
			ctx.lineTo(x + width, y + height - radius);
			ctx.arc(x + width - radius, y + height - radius, radius, 0, Math.PI / 2);
			ctx.lineTo(x + radius, y + height);
			ctx.arc(x + radius, y + height - radius, radius, Math.PI / 2, Math.PI);
			ctx.lineTo(x, y + radius);
			ctx.arc(x + radius, y + radius, radius, Math.PI, Math.PI * 1.5);
			ctx.closePath();
		},

		async saveImage() {
			if (!this.poemTitle && !this.poemResult) {
				uni.showToast({
					title: '暂无内容可保存',
					icon: 'none'
				});
				return;
			}

			uni.showLoading({
				title: '生成图片中...',
				mask: true
			});

			try {
				await this.drawPoemToCanvas();

				const res = await new Promise((resolve, reject) => {
					uni.canvasToTempFilePath({
						canvasId: 'poem-canvas',
						width: this.canvasWidth,
						height: this.canvasHeight,
						destWidth: this.canvasWidth,
						destHeight: this.canvasHeight,
						success: resolve,
						fail: reject
					}, this);
				});

				await new Promise((resolve, reject) => {
					uni.saveImageToPhotosAlbum({
						filePath: res.tempFilePath,
						success: (saveRes) => {
							uni.hideLoading();
							uni.showToast({
								title: '保存成功',
								icon: 'success'
							});
							resolve(saveRes);
						},
						fail: (err) => {
							uni.hideLoading();
							if (err.errMsg.indexOf('auth deny') !== -1 || err.errMsg.indexOf('auth denied') !== -1) {
								uni.showModal({
									title: '提示',
									content: '需要授权保存图片到相册',
									confirmText: '去设置',
									success: (modalRes) => {
										if (modalRes.confirm) {
											uni.openSetting();
										}
									}
								});
							} else {
								uni.showToast({
									title: '保存失败：' + err.errMsg,
									icon: 'none',
									duration: 2000
								});
							}
							reject(err);
						}
					});
				});
			} catch (err) {
				uni.hideLoading();
				console.error('保存图片失败：', err);
				uni.showToast({
					title: '保存失败，请重试',
					icon: 'none'
				});
			}
		},

		async prepareShareImage() {
			try {
				console.log('开始后台生成分享图片...');
				await this.drawPoemToCanvas();

				const res = await new Promise((resolve, reject) => {
					uni.canvasToTempFilePath({
						canvasId: 'poem-canvas',
						width: this.canvasWidth,
						height: this.canvasHeight,
						destWidth: this.canvasWidth,
						destHeight: this.canvasHeight,
						success: resolve,
						fail: reject
					}, this);
				});

				this.shareImageUrl = res.tempFilePath;
				this.isImageReady = true;
				console.log('分享图片已生成，路径：', this.shareImageUrl);
			} catch (err) {
				console.error('后台生成分享图片失败：', err);
				this.isImageReady = false;
			}
		},

		async sharePoem() {
			if (!this.poemTitle && !this.poemResult) {
				uni.showToast({
					title: '暂无内容可分享',
					icon: 'none'
				});
				return;
			}

			uni.showLoading({
				title: '准备分享...',
				mask: true
			});

			try {
				if (!this.isImageReady || !this.shareImageUrl) {
					await this.prepareShareImage();
				}

				uni.hideLoading();

				console.log('开始调用 wx.showShareImageMenu，图片路径：', this.shareImageUrl);
				wx.showShareImageMenu({
					path: this.shareImageUrl
				});
			} catch (err) {
				uni.hideLoading();
				console.error('生成图片失败：', err);
				uni.showToast({
					title: '生成图片失败，请重试',
					icon: 'none'
				});
			}
		},

		async saveAndShareImage() {
			if (!this.poemTitle && !this.poemResult) {
				uni.showToast({
					title: '暂无内容可保存',
					icon: 'none'
				});
				return;
			}

			uni.showLoading({
				title: '生成图片中...',
				mask: true
			});

			try {
				await this.drawPoemToCanvas();

				const res = await new Promise((resolve, reject) => {
					uni.canvasToTempFilePath({
						canvasId: 'poem-canvas',
						width: this.canvasWidth,
						height: this.canvasHeight,
						destWidth: this.canvasWidth,
						destHeight: this.canvasHeight,
						success: resolve,
						fail: reject
					}, this);
				});

				this.shareImageUrl = res.tempFilePath;

				await new Promise((resolve, reject) => {
					uni.saveImageToPhotosAlbum({
						filePath: res.tempFilePath,
						success: (saveRes) => {
							uni.hideLoading();
							uni.showToast({
								title: '保存成功',
								icon: 'success'
							});
							resolve(saveRes);
						},
						fail: (err) => {
							uni.hideLoading();
							if (err.errMsg.indexOf('auth deny') !== -1 || err.errMsg.indexOf('auth denied') !== -1) {
								uni.showModal({
									title: '提示',
									content: '需要授权保存图片到相册',
									confirmText: '去设置',
									success: (modalRes) => {
										if (modalRes.confirm) {
											uni.openSetting();
										}
									}
								});
							} else {
								uni.showToast({
									title: '保存失败：' + err.errMsg,
									icon: 'none',
									duration: 2000
								});
							}
							reject(err);
						}
					});
				});
			} catch (err) {
				uni.hideLoading();
				console.error('保存图片失败：', err);
				uni.showToast({
					title: '保存失败，请重试',
					icon: 'none'
				});
			}
		},

		previewImageForShare(imagePath) {
			uni.previewImage({
				urls: [imagePath],
				current: imagePath,
				success: () => {
					uni.showToast({
						title: '长按图片可分享给好友',
						icon: 'none',
						duration: 2000
					});
				},
				fail: (err) => {
					console.error('预览图片失败：', err);
					uni.showToast({
						title: '预览失败，请重试',
						icon: 'none',
						duration: 2000
					});
				}
			});
		}
	}
}
</script>

<style lang="scss" scoped>
.create-page {
	display: flex;
	flex-direction: column;
	min-height: 100vh;
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
}

.content {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	width: 100%;
	margin-top: 50rpx;
}

.poem-card-wrapper {
	width: 100%;
	margin-top: 40rpx;
	margin-bottom: 60rpx;
	position: relative;
	padding: 0 30rpx;
	box-sizing: border-box;
	box-shadow: 0 10rpx 40rpx rgba(201, 160, 99, 0.3);
}

.poem-card {
	background: linear-gradient(to bottom, #FFF9F0, #FFF5E6, #FFEFDB);
	border: 6rpx solid #D9BDA6;
	border-radius: 30rpx;
	padding: 80rpx 50rpx 100rpx;
	position: relative;
	overflow: hidden;
}

.poem-result {
	min-height: 200rpx;
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
}

.poem-title {
	font-size: 36rpx;
	color: #8B7355;
	font-weight: 900;
	margin-bottom: 20rpx;
	letter-spacing: 5rpx;
}

.title-divider {
	width: 60%;
	height: 2rpx;
	background-color: #D9BDA6;
	margin-bottom: 30rpx;
}

.poem-text {
	font-size: 30rpx;
	color: black;
	line-height: 1.8;
	font-weight: bold;
	text-align: center;
	word-wrap: break-word;
}

.loading-text {
	font-size: 30rpx;
	color: #999;
}

.tag {
	position: absolute;
	right: -5rpx;
	bottom: -5rpx;
	padding: 10rpx 20rpx;
	background-color: #E8D4B8;
	color: #8B7355;
	font-size: 24rpx;
	border-radius: 20rpx 0 25rpx 0;
	font-weight: bold;
}

.recreate-button {
	width: calc(100% - 70rpx);
	margin: 0 auto 40rpx;
	height: 100rpx;
	background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
	color: white;
	font-size: 32rpx;
	border-radius: 24rpx;
	display: flex;
	align-items: center;
	justify-content: center;
	border: none;
	box-sizing: border-box;
	box-shadow: 0 8rpx 20rpx rgba(201, 160, 99, 0.3);
}

.action-buttons {
	width: 100%;
	padding: 0 30rpx;
	display: flex;
	justify-content: space-between;
	box-sizing: border-box;
}

.action-button {
	width: 48%;
	height: 90rpx;
	font-size: 30rpx;
	color: #8B7355;
	border: 2rpx solid #D9BDA6;
	border-radius: 24rpx;
	background-color: #FEFEFE;
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 0;
	line-height: 1;
}

.save-button {
	background-color: #FFF9F0;
}

.hidden-canvas {
	position: fixed;
	left: -9999px;
	top: -9999px;
	z-index: -1;
}
</style>