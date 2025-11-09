<template>
	<view class="diy-container">
		<view class="nav-bar" :style="{ paddingTop: statusBarHeight + 'px' }">
			<view class="nav-content">
				<view class="nav-left" @click="goBack">
					<text class="iconfont icon-back">←</text>
				</view>
				<view class="nav-title">DIY定制</view>
				<view class="nav-right" @click="saveDesign">
					<text class="save-btn">保存</text>
				</view>
			</view>
		</view>

		<view class="main-content">
			<view class="preview-area">
				<view class="canvas-wrapper">
					<view class="color-background" :style="{ backgroundColor: currentColor.color }">
						<image class="bg-size-reference" src="https://axuxtl.xyz/wxapp-img/%E9%A9%AC%E5%85%8B%E6%9D%AF.png" mode="widthFix"></image>
					</view>
					
					<view class="user-images-container">
						<view 
							v-for="(img, index) in userImages" 
							:key="img.id"
							class="user-image-wrapper"
							:class="{ 'active': selectedImageIndex === index }"
							:style="{
								left: img.x + 'px',
								top: img.y + 'px',
								width: img.width + 'px',
								height: img.height + 'px',
								transform: 'rotate(' + img.rotation + 'deg) scale(' + img.scale + ')',
								opacity: img.opacity,
								zIndex: 10 + index // zIndex 根据数组顺序递增
							}"
							@touchstart="handleTouchStart($event, index)"
							@touchmove.stop.prevent="handleTouchMove($event, index)"
							@touchend="handleTouchEnd"
							@tap="selectImage(index)"
						>
							<image class="user-image" :src="img.url" mode="aspectFit"></image>
						</view>
					</view>
					
					<image class="product-mask" src="https://axuxtl.xyz/wxapp-img/%E9%A9%AC%E5%85%8B%E6%9D%AF.png" mode="aspectFit"></image>
				
					<view 
						v-if="selectedImage" 
						class="control-frame-container" 
						:style="{
							left: selectedImage.x + 'px',
							top: selectedImage.y + 'px',
							width: selectedImage.width + 'px',
							height: selectedImage.height + 'px',
							transform: 'rotate(' + selectedImage.rotation + 'deg) scale(' + selectedImage.scale + ')',
							zIndex: 1001 + selectedImageIndex // 确保选中框在所有图片之上
						}"
					>
						<view class="control-frame">
							<view 
								class="control-btn delete-btn" 
								:style="{ transform: 'scale(' + (1 / selectedImage.scale) + ')' }"
								@tap.stop="deleteImage(selectedImageIndex)"
							>
								<text class="icon">×</text>
							</view>
							
							<view 
								class="control-btn rotate-btn" 
								:style="{ transform: 'scale(' + (1 / selectedImage.scale) + ')' }"
								@touchstart.stop="startRotate($event, selectedImageIndex)"
								@touchmove.stop="rotating($event, selectedImageIndex)"
								@touchend.stop="endRotate"
							>
								<text class="icon">↻</text>
							</view>
							
							<view 
								class="control-btn scale-btn" 
								:style="{ transform: 'scale(' + (1 / selectedImage.scale) + ')' }"
								@touchstart.stop="startScale($event, selectedImageIndex)"
								@touchmove.stop="scaling($event, selectedImageIndex)"
								@touchend.stop="endScale"
							>
								<text class="icon">⇲</text>
							</view>
						</view>
					</view>
					
				</view>
			</view>

			<view class="toolbar">
				<view class="tool-section">
					<view class="section-title">🎨 选择颜色</view>
					<scroll-view class="color-list" scroll-x="true" enable-flex>
						<view v-for="(color, index) in colors" :key="index" class="color-item"
							:class="{ 'active': currentColorIndex === index }" @click="changeColor(index)">
							<view class="color-preview" :style="{ backgroundColor: color.color }"></view>
							<text class="color-name">{{ color.name }}</text>
						</view>
					</scroll-view>
				</view>

				<view class="tool-section">
					<view class="section-title">编辑工具</view>
					<view class="button-group-grid">
						<button class="tool-btn" @click="uploadImage">
							<text class="btn-icon">📤</text>
							<text class="btn-text">上传图片</text>
						</button>
						<button class="tool-btn" @click="showLayers = !showLayers">
							<text class="btn-icon">📋</text>
							<text class="btn-text">图层 ({{ userImages.length }})</text>
						</button>
						<button class="tool-btn" @click="clearAllImages">
							<text class="btn-icon">🗑️</text>
							<text class="btn-text">清空</text>
						</button>
						<button class="tool-btn" @click="adjustOpacity">
							<text class="btn-icon">🔆</text>
							<text class="btn-text">透明度</text>
						</button>
					</view>
				</view>

				<view v-if="showLayers" class="layers-panel">
					<view class="panel-header">
						<text class="panel-title">图层管理</text>
						<text class="close-btn" @click="showLayers = false">×</text>
					</view>
					<transition-group name="layer-list" tag="view" class="layers-list">
						<view v-for="(img, reversedIndex) in reversedUserImages" :key="img.id" class="layer-item"
							:class="{ 'active': selectedImageIndex === img.originalIndex }" @click="selectImage(img.originalIndex)">
							<image class="layer-thumb" :src="img.url" mode="aspectFill"></image>
							<text class="layer-name">图层 {{ img.originalIndex + 1 }}</text>
							<view class="layer-actions">
								<text 
									class="action-btn" 
									:class="{ 'disabled': img.originalIndex === userImages.length - 1 }"
									@click.stop="moveLayerUp(img.originalIndex)"
								>↑</text>
								<text 
									class="action-btn" 
									:class="{ 'disabled': img.originalIndex === 0 }"
									@click.stop="moveLayerDown(img.originalIndex)"
								>↓</text>
								<text class="action-btn delete" @click.stop="deleteImage(img.originalIndex)">×</text>
							</view>
						</view>
						<view v-if="userImages.length === 0" class="empty-tip" key="empty-tip">
							暂无图层，请上传图片
						</view>
					</transition-group>
				</view>

				<view v-if="showOpacity" class="opacity-panel">
					<view class="panel-header">
						<text class="panel-title">透明度调节</text>
						<text class="close-btn" @click="showOpacity = false">×</text>
					</view>
					<view class="opacity-control">
						<text class="opacity-label">{{ Math.round(currentOpacity * 100) }}%</text>
						<slider :value="currentOpacity * 100" @change="onOpacityChange" min="0" max="100"
							activeColor="#D9BDA6" block-size="20"></slider>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				statusBarHeight: 0,
				canvasWidth: 0,
				canvasHeight: 0,

				// 颜色配置
				colors: [{
						name: '白色',
						color: '#FFFFFF'
					},
					{
						name: '黑色',
						color: '#2C2C2C'
					},
					{
						name: '红色',
						color: '#E74C3C'
					},
					{
						name: '蓝色',
						color: '#3498DB'
					},
					{
						name: '绿色',
						color: '#2ECC71'
					},
					{
						name: '黄色',
						color: '#F1C40F'
					},
					{
						name: '粉色',
						color: '#FF69B4'
					},
					{
						name: '紫色',
						color: '#9B59B6'
					},
				],
				currentColorIndex: 0,

				// 用户上传的图片
				userImages: [], // 数组顺序：index 0 = z-index 10 (最底层)
				selectedImageIndex: -1,
				imageIdCounter: 0,

				// 触摸操作相关
				touchStartX: 0,
				touchStartY: 0,
				initialX: 0,
				initialY: 0,
				isMoving: false,

				// 旋转相关
				isRotating: false,
				rotateStartAngle: 0,
				initialRotation: 0,

				// 缩放相关
				isScaling: false,
				scaleStartDistance: 0,
				initialScale: 1,

				// UI控制
				showLayers: false,
				showOpacity: false,
				currentOpacity: 1,
			}
		},

		computed: {
			currentColor() {
				return this.colors[this.currentColorIndex];
			},
			selectedImage() {
				if (this.selectedImageIndex < 0 || !this.userImages[this.selectedImageIndex]) {
					return null;
				}
				return this.userImages[this.selectedImageIndex];
			},
			// 【新增】反转的图层数组，用于在 UI 上显示
			reversedUserImages() {
				// 创建一个新数组，包含原始索引，然后反转
				return this.userImages.map((img, index) => ({
					...img,
					originalIndex: index
				})).reverse();
			}
		},

		onLoad() {
			// 获取状态栏高度
			const systemInfo = uni.getSystemInfoSync();
			this.statusBarHeight = systemInfo.statusBarHeight || 0;
		},

		onReady() {
			// 获取画布尺寸
			this.getCanvasSize();
		},

		methods: {
			// 获取画布尺寸
			getCanvasSize() {
				uni.createSelectorQuery()
					.in(this)
					.select('.canvas-wrapper')
					.boundingClientRect(rect => {
						if (rect) {
							this.canvasWidth = rect.width;
							this.canvasHeight = rect.height;
						}
					})
					.exec();
			},

			// 返回
			goBack() {
				uni.navigateBack();
			},

			// 保存设计
			saveDesign() {
				if (this.userImages.length === 0) {
					uni.showToast({
						title: '请先添加图片',
						icon: 'none'
					});
					return;
				}

				uni.showLoading({
					title: '保存中...'
				});

				// 这里可以实现将设计保存到云端或本地的逻辑
				setTimeout(() => {
					uni.hideLoading();
					uni.showToast({
						title: '保存成功',
						icon: 'success'
					});
				}, 1000);
			},

			// 切换颜色
			changeColor(index) {
				this.currentColorIndex = index;
			},

			// 上传图片
			uploadImage() {
				uni.chooseImage({
					count: 1,
					sizeType: ['compressed'],
					sourceType: ['album', 'camera'],
					success: (res) => {
						const tempFilePath = res.tempFilePaths[0];
						this.addUserImage(tempFilePath);
					},
					fail: (err) => {
						console.error('选择图片失败', err);
					}
				});
			},

			// 添加用户图片
			addUserImage(url) {
				// 确保 canvas 尺寸已获取
				if (this.canvasWidth === 0) {
					this.getCanvasSize();
					// 稍作延迟再次尝试
					setTimeout(() => this.addUserImage(url), 100);
					return;
				}
				
				// 计算图片大小为画布的1/3
				const imageSize = Math.min(this.canvasWidth, this.canvasHeight) / 3 || 120;

				// 计算居中位置
				const centerX = (this.canvasWidth - imageSize) / 2 || 100;
				const centerY = (this.canvasHeight - imageSize) / 2 || 150;

				const newImage = {
					id: this.imageIdCounter++,
					url: url,
					x: centerX,
					y: centerY,
					width: imageSize,
					height: imageSize,
					rotation: 0,
					scale: 1,
					opacity: 1
				};

				this.userImages.push(newImage);
				this.selectedImageIndex = this.userImages.length - 1;
			},

			// 选择图片
			selectImage(index) {
				this.selectedImageIndex = index;
			},

			// 删除图片
			deleteImage(index) {
				uni.showModal({
					title: '确认删除',
					content: '确定要删除这张图片吗？',
					success: (res) => {
						if (res.confirm) {
							this.userImages.splice(index, 1);
							if (this.selectedImageIndex === index) {
								this.selectedImageIndex = -1; // 删除后取消选中
							} else if (this.selectedImageIndex > index) {
								this.selectedImageIndex -= 1; // 调整选中索引
							}
						}
					}
				});
			},

			// 清空所有图片
			clearAllImages() {
				if (this.userImages.length === 0) {
					uni.showToast({
						title: '没有可清空的图片',
						icon: 'none'
					});
					return;
				}

				uni.showModal({
					title: '确认清空',
					content: '确定要清空所有图片吗？',
					success: (res) => {
						if (res.confirm) {
							this.userImages = [];
							this.selectedImageIndex = -1;
						}
					}
				});
			},

			// 触摸开始 - 移动图片
			handleTouchStart(e, index) {
				if (this.isRotating || this.isScaling) return;

				this.isMoving = true;
				this.selectedImageIndex = index;
				this.touchStartX = e.touches[0].clientX;
				this.touchStartY = e.touches[0].clientY;
				this.initialX = this.userImages[index].x;
				this.initialY = this.userImages[index].y;
			},

			// 触摸移动 - 移动图片
			handleTouchMove(e, index) {
				if (!this.isMoving || this.isRotating || this.isScaling) return;

				const deltaX = e.touches[0].clientX - this.touchStartX;
				const deltaY = e.touches[0].clientY - this.touchStartY;

				this.userImages[index].x = this.initialX + deltaX;
				this.userImages[index].y = this.initialY + deltaY;
			},

			// 触摸结束
			handleTouchEnd() {
				this.isMoving = false;
			},

			// 开始旋转
			startRotate(e, index) {
				this.isRotating = true;
				this.selectedImageIndex = index;
				
				const img = this.userImages[index];
				// 【修复】旋转和缩放的中心点应该是相对于画布的绝对中心
				const canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
				canvasRect.exec(rect => {
					if (!rect[0]) return;
					const canvasX = rect[0].left;
					const canvasY = rect[0].top;
					
					const centerX = canvasX + img.x + (img.width / 2);
					const centerY = canvasY + img.y + (img.height / 2);
					
					const touchX = e.touches[0].clientX;
					const touchY = e.touches[0].clientY;
					
					this.rotateStartAngle = Math.atan2(touchY - centerY, touchX - centerX);
					this.initialRotation = img.rotation;
				});
			},

			// 旋转中
			rotating(e, index) {
				if (!this.isRotating) return;
				
				const img = this.userImages[index];
				const canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
				canvasRect.exec(rect => {
					if (!rect[0]) return;
					const canvasX = rect[0].left;
					const canvasY = rect[0].top;

					const centerX = canvasX + img.x + (img.width / 2);
					const centerY = canvasY + img.y + (img.height / 2);
					
					const touchX = e.touches[0].clientX;
					const touchY = e.touches[0].clientY;
					
					const currentAngle = Math.atan2(touchY - centerY, touchX - centerX);
					const deltaAngle = (currentAngle - this.rotateStartAngle) * (180 / Math.PI);
					
					this.userImages[index].rotation = this.initialRotation + deltaAngle;
				});
			},

			// 结束旋转
			endRotate() {
				this.isRotating = false;
			},

			// 开始缩放
			startScale(e, index) {
				this.isScaling = true;
				this.selectedImageIndex = index;
				
				const img = this.userImages[index];
				const canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
				canvasRect.exec(rect => {
					if (!rect[0]) return;
					const canvasX = rect[0].left;
					const canvasY = rect[0].top;
					
					const centerX = canvasX + img.x + (img.width / 2);
					const centerY = canvasY + img.y + (img.height / 2);
					
					const touchX = e.touches[0].clientX;
					const touchY = e.touches[0].clientY;
					
					this.scaleStartDistance = Math.sqrt(
						Math.pow(touchX - centerX, 2) + Math.pow(touchY - centerY, 2)
					);
					this.initialScale = img.scale;
				});
			},

			// 缩放中
			scaling(e, index) {
				if (!this.isScaling) return;
				
				const img = this.userImages[index];
				const canvasRect = uni.createSelectorQuery().in(this).select('.canvas-wrapper').boundingClientRect();
				canvasRect.exec(rect => {
					if (!rect[0]) return;
					const canvasX = rect[0].left;
					const canvasY = rect[0].top;
				
					const centerX = canvasX + img.x + (img.width / 2);
					const centerY = canvasY + img.y + (img.height / 2);
					
					const touchX = e.touches[0].clientX;
					const touchY = e.touches[0].clientY;
					
					const currentDistance = Math.sqrt(
						Math.pow(touchX - centerX, 2) + Math.pow(touchY - centerY, 2)
					);
					
					const scaleRatio = currentDistance / this.scaleStartDistance;
					let newScale = this.initialScale * scaleRatio;
					
					// 限制缩放范围
					newScale = Math.max(0.3, Math.min(3, newScale));
					
					this.userImages[index].scale = newScale;
				});
			},

			// 结束缩放
			endScale() {
				this.isScaling = false;
			},

			// 调整透明度
			adjustOpacity() {
				if (this.selectedImageIndex < 0) {
					uni.showToast({
						title: '请先选择一张图片',
						icon: 'none'
					});
					return;
				}

				this.currentOpacity = this.userImages[this.selectedImageIndex].opacity;
				this.showOpacity = true;
			},

			// 透明度改变
			onOpacityChange(e) {
				const opacity = e.detail.value / 100;
				this.currentOpacity = opacity;

				if (this.selectedImageIndex >= 0) {
					this.userImages[this.selectedImageIndex].opacity = opacity;
				}
			},

			// 【修复】图层上移 (使用 splice 保证响应)
			moveLayerUp(index) {
				if (index >= this.userImages.length - 1) return; // 已经在最顶层
				
				// 从当前位置移除
				const item = this.userImages.splice(index, 1)[0];
				// 插入到上一层的位置
				this.userImages.splice(index + 1, 0, item);

				// 更新选中索引
				if (this.selectedImageIndex === index) {
					this.selectedImageIndex = index + 1;
				} else if (this.selectedImageIndex === index + 1) {
					this.selectedImageIndex = index;
				}
			},

			// 【修复】图层下移 (使用 splice 保证响应)
			moveLayerDown(index) {
				if (index <= 0) return; // 已经在最底层
				
				// 从当前位置移除
				const item = this.userImages.splice(index, 1)[0];
				// 插入到下一层的位置
				this.userImages.splice(index - 1, 0, item);

				// 更新选中索引
				if (this.selectedImageIndex === index) {
					this.selectedImageIndex = index - 1;
				} else if (this.selectedImageIndex === index - 1) {
					this.selectedImageIndex = index;
				}
			}
		}
	}
</script>

<style lang="scss" scoped>
	.diy-container {
		width: 100%;
		min-height: 100vh;
		background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
	}

	/* 导航栏 */
	.nav-bar {
		position: fixed;
		top: 0;
		left: 0;
		right: 0;
		background: rgba(255, 255, 255, 0.95);
		backdrop-filter: blur(10px);
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
		z-index: 1000;
	}

	.nav-content {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 44px;
		padding: 0 16px;
	}

	.nav-left,
	.nav-right {
		width: 60px;
	}

	.nav-title {
		flex: 1;
		text-align: center;
		font-size: 18px;
		font-weight: bold;
		color: #333;
	}

	.icon-back {
		font-size: 24px;
		color: #333;
	}

	.save-btn {
		color: #D9BDA6;
		font-size: 16px;
		font-weight: bold;
	}

	/* 主要内容 */
	.main-content {
		padding-top: 88px; // 预留导航栏高度
		padding-bottom: 10px;
	}

	/* 预览区域 */
	.preview-area {
		margin: 10px 15px;
		background: #fff;
		border-radius: 15px;
		padding: 15px;
		box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
		display: flex;
		justify-content: center;
		align-items: center;
	}

	.canvas-wrapper {
		position: relative;
		width: 100%;
		max-width: 500px;
		background: linear-gradient(45deg, #f0f0f0 25%, transparent 25%, transparent 75%, #f0f0f0 75%, #f0f0f0),
			linear-gradient(45deg, #f0f0f0 25%, transparent 25%, transparent 75%, #f0f0f0 75%, #f0f0f0);
		background-size: 20px 20px;
		background-position: 0 0, 10px 10px;
		border-radius: 10px;
		overflow: hidden;
	}

	/* 背景颜色层（z-index: 1） */
	.color-background {
		position: relative;
		width: 100%;
		z-index: 1;
	}

	.bg-size-reference {
		width: 100%;
		display: block;
		opacity: 0; // 仅用于撑开高度
	}

	/* 产品遮罩层（z-index: 1000） - 位于图片之上 */
	.product-mask {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		width: 100%;
		height: 100%;
		z-index: 1000;
		pointer-events: none; /* 允许点击穿透到下层 */
	}

	.user-images-container {
		position: absolute;
		top: 0;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 10; /* 在背景颜色之上，遮罩之下 */
		pointer-events: none;
	}

	.user-image-wrapper {
		position: absolute;
		pointer-events: auto;
		transition: none;
		// z-index: 10; (z-index 已内联)
	}

	.user-image-wrapper.active {
		// z-index: 100; (z-index 已内联)
	}

	.user-image {
		width: 100%;
		height: 100%;
	}

	/* --- 控制框的独立容器 --- */
	.control-frame-container {
		position: absolute;
		pointer-events: none; /* 容器本身不响应点击，让子按钮响应 */
		transition: none;
		// z-index: 1001; (z-index 已内联)
	}

	/* 控制框 (虚线) */
	.control-frame {
		position: absolute;
		top: -2px;
		left: -2px;
		right: -2px;
		bottom: -2px;
		border: 2px dashed #D9BDA6;
		pointer-events: none;
	}

	.control-btn {
		position: absolute;
		width: 30px;
		height: 30px;
		background: #D9BDA6;
		border: 2px solid #fff;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
		pointer-events: auto;
		transition: transform 0.1s; // 保证缩放平滑
	}

	.control-btn .icon {
		color: #fff;
		font-size: 18px;
		font-weight: bold;
	}

	.delete-btn {
		top: -15px;
		left: -15px;
		background: #ff4444;
	}

	.rotate-btn {
		top: -15px;
		right: -15px;
		background: #4CAF50;
	}

	.scale-btn {
		bottom: -15px;
		right: -15px;
		background: #2196F3;
	}

	/* 工具栏 */
	.toolbar {
		margin: 0 15px 10px;
	}

	.tool-section {
		background: #fff;
		border-radius: 12px;
		padding: 12px 15px;
		margin-bottom: 10px;
		box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
	}

	.section-title {
		font-size: 14px;
		font-weight: bold;
		color: #333;
		margin-bottom: 10px;
	}

	/* 颜色列表 */
	.color-list {
		display: flex;
		gap: 8px;
		overflow-x: auto;
		overflow-y: hidden;
		-webkit-overflow-scrolling: touch;
		margin-bottom: 0;
		padding-bottom: 0;
	}

	.color-list::-webkit-scrollbar {
		display: none;
	}

	.color-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		/* 1. 减小垂直内边距，从 5px 8px 改为 3px 5px */
		padding: 3px 5px; 
		border-radius: 6px;
		background: #f5f5f5;
		/* 2. 减小固定高度，从 55px 改为 45px */
		min-width: 40px; 
		width: 40px;
		height: 45px; 
		flex-shrink: 0;
	}

	.color-item.active {
		background: #D9BDA6;
	}

	.color-item.active .color-name {
		color: #fff;
	}

	.color-preview {
    /* 3. 减小预览图尺寸，从 24px 改为 20px */
    width: 20px;
    height: 20px;
    border-radius: 50%;
    /* 4. 减小间距，从 4px 改为 2px */
    margin-bottom: 2px;
    border: 2px solid #ddd;
}

.color-name {
    font-size: 10px;
    color: #666;
    line-height: 1.2;
}

	/* * 【美化】按钮组
	 * 改为 Grid 布局
	*/
	.button-group-grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr); // 4列均分
		gap: 10px; // 按钮间距
	}

	.tool-btn {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 10px 5px; // 调整内边距
		background: linear-gradient(135deg, #D9BDA6 0%, #C9AD96 100%);
		color: #fff;
		border: none;
		border-radius: 8px;
		font-size: 12px;
		box-shadow: 0 2px 8px rgba(217, 189, 166, 0.3);
		white-space: nowrap;
		flex-shrink: 0;
		// min-width: 70px; (Grid 布局不再需要)
		margin: 0; // 清除 button 默认 margin
		line-height: 1.4; // 改善文字显示
	}

	.tool-btn::after {
		border: none;
	}

	.btn-icon {
		font-size: 18px;
		margin-bottom: 2px;
	}

	.btn-text {
		font-size: 11px;
		color: #fff;
	}

	/* 图层面板 */
	.layers-panel {
		background: #fff;
		border-radius: 15px;
		padding: 15px;
		margin-top: 15px;
		box-shadow: 0 2px 15px rgba(0, 0, 0, 0.15);
	}

	.panel-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 15px;
		padding-bottom: 10px;
		border-bottom: 1px solid #eee;
	}

	.panel-title {
		font-size: 16px;
		font-weight: bold;
		color: #333;
	}

	.close-btn {
		font-size: 28px;
		color: #999;
		line-height: 1;
	}

	.layers-list {
		max-height: 300px;
		overflow-y: auto;
		position: relative; // 配合 transition-group
	}
	
	/* * 【美化】图层列表动态移动
	*/
	.layer-list-move {
		transition: transform 0.4s cubic-bezier(0.55, 0, 0.1, 1);
	}
	.layer-list-enter-active, 
	.layer-list-leave-active {
		transition: all 0.4s ease;
	}
	.layer-list-enter, 
	.layer-list-leave-to {
		opacity: 0;
		transform: translateX(30px);
	}
	.layer-list-leave-active {
		position: absolute; // 离开时脱离文档流
		width: calc(100% - 30px); // 减去 padding
	}


	.layer-item {
		display: flex;
		align-items: center;
		padding: 10px;
		background: #f9f9f9;
		border-radius: 10px;
		margin-bottom: 10px;
		transition: background-color 0.2s ease;
	}

	.layer-item.active {
		background: #D9BDA6;
		color: #fff;
	}

	.layer-thumb {
		width: 50px;
		height: 50px;
		border-radius: 8px;
		margin-right: 10px;
		background: #fff;
	}

	.layer-name {
		flex: 1;
		font-size: 14px;
	}

	.layer-actions {
		display: flex;
		gap: 5px;
	}

	.action-btn {
		width: 30px;
		height: 30px;
		display: flex;
		align-items: center;
		justify-content: center;
		background: rgba(0, 0, 0, 0.05);
		border-radius: 5px;
		font-size: 18px;
		font-weight: bold;
		transition: background-color 0.2s ease, color 0.2s ease;
	}

	.layer-item.active .action-btn {
		background: rgba(255, 255, 255, 0.8);
		color: #333;
	}

	.action-btn.delete {
		background: #ff4444;
		color: #fff;
	}
	
	/* 【修复】禁用按钮样式 */
	.action-btn.disabled {
		background: rgba(0, 0, 0, 0.05) !important;
		color: #bbb !important;
		opacity: 0.6;
		pointer-events: none;
	}

	.empty-tip {
		text-align: center;
		color: #999;
		padding: 30px;
		font-size: 14px;
	}

	/* 透明度面板 */
	.opacity-panel {
		background: #fff;
		border-radius: 15px;
		padding: 15px;
		margin-top: 15px;
		box-shadow: 0 2px 15px rgba(0, 0, 0, 0.15);
	}

	.opacity-control {
		padding: 10px 0;
	}

	.opacity-label {
		display: block;
		text-align: center;
		font-size: 24px;
		font-weight: bold;
		color: #D9BDA6;
		margin-bottom: 15px;
	}
</style>