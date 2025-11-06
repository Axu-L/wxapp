<template>
	<view class="diy-page">
		<uni-nav-bar title="DIY定制" left-icon="left" fixed="true" :border="false"
			@clickLeft="back" status-bar color="#333333" backgroundColor="#FFFBF5" />

		<view class="content">
			<!-- 3D预览区域 -->
			<view class="preview-section">
			<view class="section-title">360° 预览</view>
			<view class="viewer-container">
				<!-- 产品底图 -->
				<view class="product-base" :style="{ backgroundColor: selectedColor }">
					<image src="/static/cup-white.png" mode="aspectFit" class="cup-image" />
				</view>

				<!-- Canvas画布层 -->
				<view class="canvas-container" v-if="designImages.length > 0">
					<canvas
						canvas-id="design-canvas"
						class="design-canvas"
						:disable-scroll="true"
						@touchstart="onCanvasTouchStart"
						@touchmove="onCanvasTouchMove"
						@touchend="onCanvasTouchEnd"
					></canvas>

					<!-- 控制按钮 -->
					<view class="canvas-controls">
						<view class="control-btn zoom-in" @click="zoomIn">
							<uni-icons type="plus" size="20" color="#fff" />
						</view>
						<view class="control-btn zoom-out" @click="zoomOut">
							<uni-icons type="minus" size="20" color="#fff" />
						</view>
						<view class="control-btn rotate" @click="rotate">
							<uni-icons type="refresh" size="20" color="#fff" />
						</view>
						<view class="control-btn reset" @click="resetTransform">
							<uni-icons type="undo" size="20" color="#fff" />
						</view>
					</view>

					<!-- 变换信息提示 -->
					<view class="transform-info">
						<text>点击选择图层 · 拖拽移动 · 双指缩放 · 长按旋转</text>
					</view>
				</view>

				<!-- 空状态提示 -->
				<view v-else class="empty-state">
					<uni-icons type="image" size="60" color="#D9BDA6" />
					<text class="empty-text">请先选择或上传设计图案</text>
				</view>
			</view>
			</view>

			<!-- 设计工具区 -->
			<view class="design-section">
				<!-- 颜色选择 -->
				<view class="tool-group">
					<view class="tool-title">
						<uni-icons type="color" size="20" color="#8B7355"></uni-icons>
						<text>杯身颜色</text>
					</view>
					<scroll-view class="color-list" scroll-x>
						<view
							v-for="(color, index) in colorOptions"
							:key="index"
							:class="['color-item', selectedColor === color.value ? 'active' : '']"
							:style="{ backgroundColor: color.value }"
							@click="selectColor(color.value)"
						>
							<view v-if="selectedColor === color.value" class="check-icon">✓</view>
						</view>
					</scroll-view>
				</view>

				<!-- 图案上传和管理 -->
				<view class="tool-group">
					<view class="tool-title">
						<uni-icons type="image" size="20" color="#8B7355"></uni-icons>
						<text>设计图案 ({{designImages.length}}张)</text>
					</view>

					<!-- 已上传的图片列表 -->
					<view v-if="designImages.length > 0" class="uploaded-images">
						<view
							v-for="(image, displayIndex) in reversedDesignImages"
							:key="image.id"
							:class="['uploaded-image-item', selectedImageId === image.id ? 'active' : '']"
							@click="selectImage(image.id)"
						>
							<image :src="image.url" mode="aspectFit"></image>
							<view class="image-info">
								<text>图层{{designImages.length - displayIndex}}</text>
								<view class="image-actions">
									<view class="action-btn move-up" @click.stop="moveLayerUp(displayIndex)" :class="{disabled: displayIndex === 0}">
										<uni-icons type="top" size="16" color="#666" />
									</view>
									<view class="action-btn move-down" @click.stop="moveLayerDown(displayIndex)" :class="{disabled: displayIndex === designImages.length - 1}">
										<uni-icons type="bottom" size="16" color="#666" />
									</view>
									<view class="action-btn delete" @click.stop="removeImage(image.id)">
										<uni-icons type="closeempty" size="16" color="#ff4757" />
									</view>
								</view>
							</view>
						</view>
					</view>

					<!-- 上传按钮 -->
					<view class="upload-area">
						<button class="upload-btn" @click="uploadDesign">
							<uni-icons type="plus" size="30" color="#D9BDA6"></uni-icons>
							<text>添加图案</text>
						</button>
					</view>

					<view class="upload-tips">
						支持 JPG、PNG 格式，建议尺寸 800x600px<br>
						可上传多张图片，支持调整图层顺序
					</view>
				</view>

				<!-- 预设图案（可选） -->
				<view class="tool-group">
					<view class="tool-title">
						<uni-icons type="star" size="20" color="#8B7355"></uni-icons>
						<text>精选图案</text>
					</view>
					<scroll-view class="pattern-list" scroll-x>
						<view
							v-for="(pattern, index) in presetPatterns"
							:key="index"
							class="pattern-item"
							@click="selectPattern(pattern.url)"
						>
							<image :src="pattern.url" mode="aspectFit"></image>
							<text>{{ pattern.name }}</text>
						</view>
					</scroll-view>
				</view>
			</view>

			<!-- 底部操作 -->
			<view class="footer-actions">
				<button class="action-btn save-btn" @click="saveDraft">
					<uni-icons type="folder-add" size="20" color="#8B7355"></uni-icons>
					<text>保存草稿</text>
				</button>
				<button class="action-btn buy-btn" @click="addToCart">
					<uni-icons type="cart" size="20" color="#fff"></uni-icons>
					<text>加入购物车</text>
				</button>
			</view>
		</view>
	</view>
</template>

<script>
export default {
	components: {

	},
	computed: {
		// 反转图片列表显示顺序，新图片显示在上方
		reversedDesignImages() {
			return [...this.designImages].reverse();
		}
	},
		data() {
		return {
			// 选中的颜色
			selectedColor: '#FFFFFF',
			// 设计图案列表 - 支持多张图片
			designImages: [], // 图片数组，每个元素包含 {url, transform, id, zIndex}
			selectedImageId: null, // 当前选中的图片ID
			nextImageId: 1, // 下一个图片ID

			// Canvas相关状态
			canvasWidth: 600,  // Canvas宽度
			canvasHeight: 600, // Canvas高度

			// 触摸状态
			touchStart: null,
			lastDistance: 0,
			lastRotation: 0,
			isDragging: false,
			isScaling: false,
			isRotating: false,
			// 颜色选项
			colorOptions: [
				{ name: '纯白', value: '#FFFFFF' },
				{ name: '米黄', value: '#F5E6D3' },
				{ name: '粉色', value: '#FFB6C1' },
				{ name: '天蓝', value: '#87CEEB' },
				{ name: '薄荷绿', value: '#98D98E' },
				{ name: '淡紫', value: '#D8BFD8' },
				{ name: '珊瑚橙', value: '#FF7F50' },
				{ name: '浅灰', value: '#D3D3D3' }
			],
			// 预设图案
			presetPatterns: [
				{ name: '李白诗句', url: '/static/c1.png' },
				{ name: '杜甫诗句', url: '/static/c2.png' },
				{ name: '苏轼诗句', url: '/static/c3.png' },
				{ name: '梅花', url: '/static/c4.png' },
				{ name: '竹子', url: '/static/c5.png' },
				{ name: '山水', url: '/static/c6.png' }
			]
		};
	},
	methods: {
		back() {
			uni.navigateBack({
				delta: 1
			});
		},

		// 将显示索引转换为实际数组索引
		getRealIndex(displayIndex) {
			return this.designImages.length - 1 - displayIndex;
		},

		// 选择颜色
		selectColor(color) {
			this.selectedColor = color;
		},

		// 上传自定义图案
		uploadDesign() {
			uni.chooseImage({
				count: 9, // 最多允许9张图片
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: (res) => {
					// 批量添加图片
					res.tempFilePaths.forEach(url => {
						this.addImageToCanvas(url, '上传');
					});
				},
				fail: () => {
					uni.showToast({
						title: '上传失败',
						icon: 'none'
					});
				}
			});
		},

		// 选择图片
		selectImage(imageId) {
			this.selectedImageId = imageId;
			// 重新绘制所有图片，包括选中状态
			this.drawAllImages();
			uni.showToast({
				title: '已选择该图层',
				icon: 'none',
				duration: 1000
			});
		},

		// 移除图片
		async removeImage(imageId) {
			const index = this.designImages.findIndex(img => img.id === imageId);
			if (index !== -1) {
				uni.showModal({
					title: '提示',
					content: '确定要删除这张图片吗？',
					success: async (res) => {
						if (res.confirm) {
							this.designImages.splice(index, 1);
							if (this.selectedImageId === imageId) {
								this.selectedImageId = this.designImages.length > 0 ? this.designImages[0].id : null;
							}

							// 删除图片后重新分配zIndex
							if (this.designImages.length > 0) {
								await this.$nextTick();
								this.updateZIndexByDisplayOrder();
							}

							this.drawAllImages();
						}
					}
				});
			}
		},

		// 上移图层 (在显示列表中上移)
		async moveLayerUp(displayIndex) {
			if (displayIndex > 0) {
				// 计算实际数组中的索引
				// displayIndex = 0 对应 designImages[designImages.length - 1]
				// displayIndex = 1 对应 designImages[designImages.length - 2]
				const currentIndex = this.designImages.length - 1 - displayIndex;
				const targetIndex = this.designImages.length - displayIndex; // 上移一位

				// 在实际数组中交换位置 (相当于在显示列表中向上移动)
				const temp = this.designImages[currentIndex];
				this.designImages.splice(currentIndex, 1);
				this.designImages.splice(targetIndex, 0, temp);

				// 等待Vue更新计算属性，然后重新分配zIndex
				await this.$nextTick();
				this.updateZIndexByDisplayOrder();

				this.drawAllImages();
			}
		},

		// 下移图层 (在显示列表中下移)
		async moveLayerDown(displayIndex) {
			if (displayIndex < this.designImages.length - 1) {
				// 计算实际数组中的索引
				const currentIndex = this.designImages.length - 1 - displayIndex;
				const targetIndex = this.designImages.length - 2 - displayIndex; // 下移一位

				// 在实际数组中交换位置 (相当于在显示列表中向下移动)
				const temp = this.designImages[currentIndex];
				this.designImages.splice(currentIndex, 1);
				this.designImages.splice(targetIndex, 0, temp);

				// 等待Vue更新计算属性，然后重新分配zIndex
				await this.$nextTick();
				this.updateZIndexByDisplayOrder();

				this.drawAllImages();
			}
		},

		// 根据图层显示顺序重新分配zIndex
		updateZIndexByDisplayOrder() {
			// 由于 reversedDesignImages = [...designImages].reverse()
			// 所以 displayIndex = 0 对应 designImages 的最后一个元素（最新添加的，在最上方）
			// displayIndex = length-1 对应 designImages 的第一个元素（最先添加的，在最下方）
			// 上方的图层应该有更高的zIndex
			this.designImages.forEach((image, realIndex) => {
				// 将实际索引转换为显示索引，然后分配zIndex
				// realIndex = 0 (最先添加，在最下方) -> displayIndex = length-1 -> zIndex = 1 (最低)
				// realIndex = length-1 (最后添加，在最上方) -> displayIndex = 0 -> zIndex = length (最高)
				const displayIndex = this.designImages.length - 1 - realIndex;
				image.zIndex = this.designImages.length - displayIndex; // displayIndex越小，zIndex越大
			});
		},

		// 选择预设图案
		selectPattern(url) {
			this.addImageToCanvas(url, '预设图案');
		},

		// 保存草稿
		saveDraft() {
			const draftData = {
				color: this.selectedColor,
				designs: this.designImages,
				selectedImageId: this.selectedImageId,
				timestamp: Date.now()
			};

			uni.setStorageSync('diy_draft', draftData);
			uni.showToast({
				title: '草稿已保存',
				icon: 'success'
			});
		},

		// 加入购物车
		addToCart() {
			if (this.designImages.length === 0) {
				uni.showToast({
					title: '请先添加图案',
					icon: 'none'
				});
				return;
			}

			uni.showModal({
				title: '定制确认',
				content: `杯身颜色：${this.getColorName()}\n已添加 ${this.designImages.length} 张图案\n\n是否加入购物车？`,
				confirmText: '加入购物车',
				success: (res) => {
					if (res.confirm) {
						// 这里实现加入购物车逻辑
						uni.showToast({
							title: '已加入购物车',
							icon: 'success'
						});

						setTimeout(() => {
							uni.switchTab({
								url: '/pages/user/user'
							});
						}, 1500);
					}
				}
			});
		},

		// 获取颜色名称
		getColorName() {
			const color = this.colorOptions.find(c => c.value === this.selectedColor);
			return color ? color.name : '自定义';
		},

		// 加载草稿
		loadDraft() {
			try {
				const draft = uni.getStorageSync('diy_draft');
				if (draft) {
					this.selectedColor = draft.color || '#FFFFFF';
					this.designImages = draft.designs || [];
					this.selectedImageId = draft.selectedImageId || null;
					// 重新绘制所有图片
					if (this.designImages.length > 0) {
						setTimeout(() => {
							this.drawAllImages();
						}, 100);
					}
				}
			} catch (e) {
				console.error('加载草稿失败', e);
			}
		},

		// 添加图片到Canvas
		async addImageToCanvas(url, source = '上传') {
			const imageId = this.nextImageId++;
			const newImage = {
				id: imageId,
				url: url,
				transform: {
					x: this.canvasWidth / 2,  // 默认居中
					y: this.canvasHeight / 2,
					width: 200,
					height: 200,
					rotation: 0,
					scale: 1
				},
				zIndex: 0, // 临时zIndex，稍后会重新分配
				source: source
			};

			this.designImages.push(newImage);
			this.selectedImageId = imageId;

			// 等待Vue更新计算属性，然后重新分配zIndex
			await this.$nextTick();
			this.updateZIndexByDisplayOrder();

			this.drawAllImages();

			uni.showToast({
				title: `${source}成功`,
				icon: 'success'
			});
		},

		// 绘制所有图片（按zIndex排序）
		async drawAllImages() {
			if (this.designImages.length === 0) return;

			try {
				const ctx = uni.createCanvasContext('design-canvas', this);

				// 清除画布
				ctx.clearRect(0, 0, this.canvasWidth, this.canvasHeight);

				// 按zIndex排序绘制图片
				const sortedImages = [...this.designImages].sort((a, b) => a.zIndex - b.zIndex);

				for (const image of sortedImages) {
					const { x, y, width, height, rotation } = image.transform;

					// 保存状态
					ctx.save();

					// 移动到图片中心
					ctx.translate(x, y);
					ctx.rotate(rotation * Math.PI / 180);

					// 绘制图片
					ctx.drawImage(image.url, -width/2, -height/2, width, height);

					// 如果是选中的图片，绘制选中边框
					if (image.id === this.selectedImageId) {
						this.drawSelectionBorder(ctx, -width/2, -height/2, width, height);
					}

					// 恢复状态
					ctx.restore();
				}

				// 执行绘制
				ctx.draw();
			} catch (e) {
				console.error('Canvas绘制失败', e);
			}
		},

		// 绘制选中边框
		drawSelectionBorder(ctx, x, y, width, height) {
			// 设置边框样式
			ctx.strokeStyle = '#D9BDA6'; // 主色调
			ctx.lineWidth = 3;
			ctx.setLineDash([8, 4]); // 虚线样式

			// 绘制边框
			ctx.strokeRect(x - 5, y - 5, width + 10, height + 10);

			// 绘制四个角的方块
			const cornerSize = 8;
			const cornerOffset = 5;

			// 左上角
			ctx.fillStyle = '#D9BDA6';
			ctx.fillRect(x - cornerSize - cornerOffset, y - cornerSize - cornerOffset, cornerSize, cornerSize);

			// 右上角
			ctx.fillRect(x + width + cornerOffset, y - cornerSize - cornerOffset, cornerSize, cornerSize);

			// 左下角
			ctx.fillRect(x - cornerSize - cornerOffset, y + height + cornerOffset, cornerSize, cornerSize);

			// 右下角
			ctx.fillRect(x + width + cornerOffset, y + height + cornerOffset, cornerSize, cornerSize);

			// 重置虚线样式
			ctx.setLineDash([]);
		},

		// Canvas触摸开始
		onCanvasTouchStart(e) {
			const touches = e.touches;
			this.touchStart = touches[0];

			if (touches.length === 1) {
				// 检查是否点击了某个图片
				const touch = touches[0];
				const clickedImage = this.getImageAtPosition(touch.x, touch.y);

				if (clickedImage) {
					// 如果点击了图片，选择该图片
					this.selectImage(clickedImage.id);
					this.isDragging = true;
				} else {
					// 如果没有点击到图片，取消选择
					this.selectedImageId = null;
					this.drawAllImages();
					this.isDragging = false;
				}
			} else if (touches.length === 2) {
				this.isScaling = true;
				this.lastDistance = this.getDistance(touches[0], touches[1]);
				this.lastRotation = this.getRotation(touches[0], touches[1]);
			}
		},

		// 获取指定位置的图片
		getImageAtPosition(x, y) {
			// 从上层到底层遍历图片（反向zIndex顺序）
			const sortedImages = [...this.designImages].sort((a, b) => b.zIndex - a.zIndex);

			for (const image of sortedImages) {
				const { x: imgX, y: imgY, width, height, rotation } = image.transform;

				// 计算图片的边界框（考虑旋转）
				const halfWidth = width / 2;
				const halfHeight = height / 2;

				// 简化的碰撞检测（不考虑旋转）
				if (x >= imgX - halfWidth && x <= imgX + halfWidth &&
					y >= imgY - halfHeight && y <= imgY + halfHeight) {
					return image;
				}
			}

			return null;
		},

		// Canvas触摸移动
		onCanvasTouchMove(e) {
			if (!this.selectedImageId) return;

			const touches = e.touches;
			const selectedImage = this.designImages.find(img => img.id === this.selectedImageId);
			if (!selectedImage) return;

			if (this.isDragging && touches.length === 1) {
				// 单指拖拽
				const touch = touches[0];
				const deltaX = touch.x - this.touchStart.x;
				const deltaY = touch.y - this.touchStart.y;

				selectedImage.transform.x += deltaX;
				selectedImage.transform.y += deltaY;

				this.touchStart = touch;
				this.drawAllImages();
			} else if (this.isScaling && touches.length === 2) {
				// 双指缩放和旋转
				const distance = this.getDistance(touches[0], touches[1]);
				const rotation = this.getRotation(touches[0], touches[1]);

				const scaleChange = distance / this.lastDistance;
				selectedImage.transform.scale *= scaleChange;
				selectedImage.transform.width *= scaleChange;
				selectedImage.transform.height *= scaleChange;

				selectedImage.transform.rotation += (rotation - this.lastRotation) * 180 / Math.PI;

				this.lastDistance = distance;
				this.lastRotation = rotation;
				this.drawAllImages();
			}
		},

		// Canvas触摸结束
		onCanvasTouchEnd(e) {
			this.isDragging = false;
			this.isScaling = false;
			this.isRotating = false;
		},

		// 获取两点距离
		getDistance(p1, p2) {
			return Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2));
		},

		// 获取两点旋转角度
		getRotation(p1, p2) {
			return Math.atan2(p2.y - p1.y, p2.x - p1.x);
		},

		// 放大
		zoomIn() {
			if (!this.selectedImageId) return;

			const selectedImage = this.designImages.find(img => img.id === this.selectedImageId);
			if (selectedImage) {
				selectedImage.transform.scale *= 1.2;
				selectedImage.transform.width *= 1.2;
				selectedImage.transform.height *= 1.2;
				this.drawAllImages();
			}
		},

		// 缩小
		zoomOut() {
			if (!this.selectedImageId) return;

			const selectedImage = this.designImages.find(img => img.id === this.selectedImageId);
			if (selectedImage) {
				selectedImage.transform.scale *= 0.8;
				selectedImage.transform.width *= 0.8;
				selectedImage.transform.height *= 0.8;
				this.drawAllImages();
			}
		},

		// 旋转
		rotate() {
			if (!this.selectedImageId) return;

			const selectedImage = this.designImages.find(img => img.id === this.selectedImageId);
			if (selectedImage) {
				selectedImage.transform.rotation += 45;
				this.drawAllImages();
			}
		},

		// 重置变换
		resetTransform() {
			if (!this.selectedImageId) return;

			const selectedImage = this.designImages.find(img => img.id === this.selectedImageId);
			if (selectedImage) {
				selectedImage.transform = {
					x: this.canvasWidth / 2,
					y: this.canvasHeight / 2,
					width: 200,
					height: 200,
					rotation: 0,
					scale: 1
				};
				this.drawAllImages();
			}
		},

	},
	onLoad() {
		console.log('DIY页面 onLoad 被调用');
		// 加载之前的草稿
		this.loadDraft();
	},
	onShow() {
		console.log('DIY页面 onShow 被调用');
	},
	mounted() {
		console.log('DIY页面 mounted 被调用');
	}
};
</script>

<style lang="scss" scoped>
$primary-color: #D9BDA6;
$accent-color: #8B7355;

.diy-page {
	min-height: 100vh;
	background: linear-gradient(to bottom, #FFFBF5, #FFF8EF);
}

.content {
	padding: 20rpx 30rpx 200rpx;
	margin-top: 20rpx;
}

.preview-section {
	margin-bottom: 40rpx;

	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		color: $accent-color;
		margin-bottom: 20rpx;
		display: flex;
		align-items: center;

		&::before {
			content: '';
			width: 6rpx;
			height: 28rpx;
			background-color: $primary-color;
			margin-right: 15rpx;
			border-radius: 3rpx;
		}
	}

	.viewer-container {
		width: 100%;
		height: 650rpx;
		border-radius: 20rpx;
		overflow: hidden;
		box-shadow: 0 8rpx 30rpx rgba(217, 189, 166, 0.3);
		position: relative;
	}
}

.product-base {
	width: 100%;
	height: 100%;
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 20rpx;
}

.cup-image {
	width: 200rpx;
	height: 200rpx;
	opacity: 0.8;
}

.canvas-container {
	position: absolute;
	top: 0;
	left: 0;
	width: 100%;
	height: 100%;
	border-radius: 20rpx;
	overflow: hidden;
}

.design-canvas {
	width: 100%;
	height: 100%;
	border-radius: 20rpx;
}

.canvas-controls {
	position: absolute;
	bottom: 20rpx;
	right: 20rpx;
	display: flex;
	flex-direction: column;
	gap: 10rpx;
}

.control-btn {
	width: 60rpx;
	height: 60rpx;
	border-radius: 50%;
	background: linear-gradient(135deg, #D9A97A 0%, #C89065 100%);
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 4rpx 12rpx rgba(201, 144, 101, 0.4);

	&:active {
		transform: scale(0.9);
	}
}

.transform-info {
	position: absolute;
	bottom: 20rpx;
	left: 20rpx;
	background: rgba(0, 0, 0, 0.6);
	padding: 10rpx 20rpx;
	border-radius: 20rpx;

	text {
		font-size: 22rpx;
		color: #fff;
	}
}

.empty-state {
	position: absolute;
	top: 50%;
	left: 50%;
	transform: translate(-50%, -50%);
	display: flex;
	flex-direction: column;
	align-items: center;
	gap: 20rpx;
}

.empty-text {
	font-size: 28rpx;
	color: #D9BDA6;
	margin-top: 10rpx;
}

.design-section {
	background: linear-gradient(135deg, #FFFFFF 0%, #FFF9F0 100%);
	border-radius: 20rpx;
	padding: 30rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.06);
	border: 1rpx solid rgba(217, 189, 166, 0.2);
}

.tool-group {
	margin-bottom: 40rpx;

	&:last-child {
		margin-bottom: 0;
	}

	.tool-title {
		display: flex;
		align-items: center;
		gap: 10rpx;
		margin-bottom: 20rpx;

		text {
			font-size: 28rpx;
			font-weight: bold;
			color: $accent-color;
		}
	}
}

.color-list {
	white-space: nowrap;

	.color-item {
		display: inline-block;
		width: 80rpx;
		height: 80rpx;
		border-radius: 50%;
		margin-right: 20rpx;
		border: 4rpx solid transparent;
		position: relative;
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.1);
		transition: all 0.3s;

		&.active {
			border-color: $primary-color;
			transform: scale(1.1);
		}

		.check-icon {
			position: absolute;
			top: 50%;
			left: 50%;
			transform: translate(-50%, -50%);
			color: #fff;
			font-size: 32rpx;
			font-weight: bold;
			text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.3);
		}
	}
}

.upload-area {
	.design-preview {
		position: relative;
		width: 100%;
		height: 300rpx;
		border-radius: 16rpx;
		overflow: hidden;
		background-color: #f5f5f5;

		image {
			width: 100%;
			height: 100%;
		}

		.delete-btn {
			position: absolute;
			top: 15rpx;
			right: 15rpx;
			width: 50rpx;
			height: 50rpx;
			border-radius: 50%;
			background-color: rgba(0, 0, 0, 0.6);
			display: flex;
			align-items: center;
			justify-content: center;

			&:active {
				background-color: rgba(0, 0, 0, 0.8);
			}
		}
	}

	.upload-btn {
		width: 100%;
		height: 300rpx;
		border: 2rpx dashed $primary-color;
		border-radius: 16rpx;
		background-color: rgba(217, 189, 166, 0.05);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 15rpx;

		text {
			font-size: 28rpx;
			color: $accent-color;
		}

		&:active {
			background-color: rgba(217, 189, 166, 0.15);
		}
	}
}

.upload-tips {
	margin-top: 15rpx;
	font-size: 24rpx;
	color: #999;
	text-align: center;
}

// 已上传图片列表
.uploaded-images {
	margin-bottom: 20rpx;
}

.uploaded-image-item {
	display: flex;
	align-items: center;
	padding: 20rpx;
	background-color: #f8f8f8;
	border-radius: 12rpx;
	margin-bottom: 15rpx;
	border: 2rpx solid transparent;
	transition: all 0.3s;

	image {
		width: 100rpx;
		height: 100rpx;
		border-radius: 8rpx;
		margin-right: 20rpx;
	}

	.image-info {
		flex: 1;
		display: flex;
		flex-direction: column;

		text {
			font-size: 26rpx;
			color: #333;
			margin-bottom: 10rpx;
		}

		.image-actions {
			display: flex;
			gap: 15rpx;
		}
	}

	&.active {
		border-color: $primary-color;
		background-color: rgba(217, 189, 166, 0.15);
		box-shadow: 0 4rpx 16rpx rgba(217, 189, 166, 0.3);
		transform: translateY(-2rpx);
	}

	.action-btn {
		width: 50rpx;
		height: 50rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		background-color: #fff;
		border: 1rpx solid #ddd;
		transition: all 0.2s;

		&:active {
			transform: scale(0.9);
		}

		&.disabled {
			opacity: 0.3;
			pointer-events: none;
		}

		&:not(.disabled):active {
			background-color: #f0f0f0;
		}
	}
}

.pattern-list {
	white-space: nowrap;

	.pattern-item {
		display: inline-block;
		width: 150rpx;
		margin-right: 20rpx;

		image {
			width: 150rpx;
			height: 150rpx;
			border-radius: 12rpx;
			background-color: #f5f5f5;
			box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.08);
		}

		text {
			display: block;
			text-align: center;
			font-size: 22rpx;
			color: #666;
			margin-top: 10rpx;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}

		&:active {
			opacity: 0.7;
		}
	}
}

.footer-actions {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	gap: 20rpx;
	padding: 20rpx 30rpx;
	background: linear-gradient(to top, #FFFFFF, #FFFCF8);
	box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.08);
	border-top: 1rpx solid rgba(217, 189, 166, 0.2);

	.action-btn {
		flex: 1;
		height: 90rpx;
		border-radius: 45rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10rpx;
		font-size: 30rpx;
		font-weight: 500;
		border: none;

		&.save-btn {
			background-color: #F5F0E8;
			color: $accent-color;
			border: 2rpx solid $primary-color;

			&:active {
				background-color: #EBE4D8;
			}
		}

		&.buy-btn {
			background: linear-gradient(135deg, #D9A97A 0%, #C89065 100%);
			color: #fff;
			box-shadow: 0 4rpx 15rpx rgba(201, 144, 101, 0.4);

			&:active {
				background: linear-gradient(135deg, #C89065 0%, #B67F55 100%);
			}
		}
	}
}
</style>