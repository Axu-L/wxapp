<template>
	<view class="diy-container">
		<uni-nav-bar left-icon="left" fixed="true" :border="false" @clickLeft="goBack" status-bar 
			color="#333333" backgroundColor="#FFFBF5" title="DIY定制" />

		<view class="main-content">
			<view class="preview-area">
				<view class="canvas-wrapper" id="designView" @tap="unselectAllImages">
					<view class="color-background" :style="{ backgroundColor: currentColor.color }">
						<image class="bg-size-reference" src="https://axuxtl.xyz/wxapp-img/%E9%A9%AC%E5%85%8B%E6%9D%AF.png" mode="widthFix" @load="onReferenceImageLoad"></image>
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
								zIndex: 10 + index
							}"
							@touchstart="handleTouchStart($event, index)"
							@touchmove.stop.prevent="handleTouchMove($event, index)"
							@touchend="handleTouchEnd"
							@tap.stop="selectImage(index)" 
						>
							<image class="user-image" :src="img.url" mode="aspectFill"></image>
						</view>
					</view>
					
					<image class="product-mask" src="https://axuxtl.xyz/wxapp-img/%E9%A9%AC%E5%85%8B%E6%9D%AF.png" mode="aspectFit"></image>
				
					<view 
						v-if="selectedImage" 
						class="control-frame-container" 
						v-show="!isCapturing" 
						:style="{
							left: selectedImage.x + 'px',
							top: selectedImage.y + 'px',
							width: selectedImage.width + 'px',
							height: selectedImage.height + 'px',
							transform: 'rotate(' + selectedImage.rotation + 'deg) scale(' + selectedImage.scale + ')',
							zIndex: 1001 + selectedImageIndex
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
			
			<canvas 
				type="2d" 
				id="productRenderCanvas" 
				:style="{ 
					width: canvasWidth + 'px', 
					height: canvasHeight + 'px', 
					position: 'fixed', 
					left: '-9999px', 
					top: '0' 
				}"
			></canvas>

			<view class="toolbar">
				<view class="tool-section">
					<view class="section-title">🎨 选择颜色</view>
					<scroll-view class="color-list" scroll-x="true" enable-flex show-scrollbar="false">
						<view v-for="(color, index) in colors" :key="index" class="color-item"
							:class="{ 'active': currentColorIndex === index }" @click="changeColor(index)">
							<view class="color-preview" :style="{ backgroundColor: color.color }"></view>
							<text class="color-name">{{ color.name }}</text>
						</view>
					</scroll-view>
				</view>
				
				<view class="tool-section">
					<view class="section-title">🖼️ 精选图案</view>
					<scroll-view class="pattern-list" scroll-x="true" enable-flex show-scrollbar="false">
						<view v-for="(pattern, index) in predefinedPatterns" :key="index" class="pattern-item"
							@click="addPredefinedPattern(pattern.url)">
							<image :src="pattern.url" mode="aspectFit" class="pattern-preview"></image>
							<text class="pattern-name">{{ pattern.name }}</text>
						</view>
					</scroll-view>
				</view>
				<view class="tool-section">
					<view class="section-title">🛠️ 编辑工具</view>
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
					
					<button class="tool-btn-full" @click="saveCustomDesignImage">
						<text class="btn-icon">🖼️</text>
						<text class="btn-text">保存图片</text>
					</button>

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
							activeColor="#C9A063" block-size="20"></slider>
					</view>
				</view>
			</view>
		</view>

		<view class="footer-btns">
			<button class="footer-btn temp-save-btn" @click="tempSaveDesign">
				<text class="btn-icon">📁</text>
				<text class="btn-text">暂时保存</text>
			</button>
			<button class="footer-btn purchase-btn" @click="goToPurchase">
				<text class="btn-icon">🛒</text>
				<text class="btn-text">去购买</text>
			</button>
		</view>
		
	</view>
</template>

<script>
export default {
	data() {
		return {
			canvasWidth: 0,
			canvasHeight: 0,
			isCapturing: false,
			designViewReady: false,

			// 颜色配置
			colors: [
				{ name: '白色', color: '#FFFFFF' },
				{ name: '黑色', color: '#2C2C2C' },
				{ name: '红色', color: '#E74C3C' },
				{ name: '蓝色', color: '#3498DB' },
				{ name: '绿色', color: '#2ECC71' },
				{ name: '黄色', color: '#F1C40F' },
				{ name: '粉色', color: '#FF69B4' },
				{ name: '紫色', color: '#9B59B6' },
			],
			currentColorIndex: 0,
			
			// 精选图案配置
			predefinedPatterns: [
				{ name: 'DIY图案', url: 'https://axuxtl.xyz/wxapp-img/DIY.png' },
				{ name: '名人鉴', url: 'https://axuxtl.xyz/wxapp-img/%E5%90%8D%E4%BA%BA%E9%89%B4.png' },
				{ name: '地生韵', url: 'https://axuxtl.xyz/wxapp-img/%E5%9C%B0%E7%94%9F%E9%9F%B5.png' },
				{ name: '青花', url: 'https://axuxtl.xyz/wxapp-img/pattern-qinghua.png' },
				{ name: '水墨', url: 'https://axuxtl.xyz/wxapp-img/pattern-shuimo.png' },
				{ name: '祥云', url: 'https://axuxtl.xyz/wxapp-img/pattern-xiangyun.png' },
			],

			// 用户上传的图片
			userImages: [], 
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
		reversedUserImages() {
			return this.userImages.map((img, index) => ({
				...img,
				originalIndex: index
			})).reverse();
		}
	},

	onReady() {
		this.getCanvasSize();
	},

	methods: {
		onReferenceImageLoad(e) {
			this.$nextTick(() => {
				setTimeout(() => {
					this.getCanvasSize();
					this.designViewReady = true;
				}, 100);
			});
		},
		
		async downloadImageForCanvas(url) {
			if (!url || (!url.startsWith('http:') && !url.startsWith('https:'))) {
				return url;
			} 
			
			try {
				const [err, res] = await uni.downloadFile({ url: url });
				if (err) {
					console.error('Download exception for:', url, err);
					return null;
				}
				if (res.statusCode === 200) {
					return res.tempFilePath;
				} else {
					console.error('Download failed (status not 200):', url, res);
					return null;
				}
			} catch (e) {
				console.error('Download general exception for:', url, e);
				return null;
			}
		},
		
		getCanvasSize() {
			return new Promise((resolve) => {
				this.$nextTick(() => {
					uni.createSelectorQuery()
						.in(this)
						.select('#designView')
						.boundingClientRect(rect => {
							if (rect && rect.width > 0 && rect.height > 0) {
								this.canvasWidth = rect.width;
								this.canvasHeight = rect.height;
								console.log('Canvas size:', this.canvasWidth, 'x', this.canvasHeight);
							}
							resolve(rect);
						})
						.exec();
				});
			});
		},

		goBack() {
			uni.navigateBack();
		},
		
		async saveCustomDesignImage() {
			if (this.userImages.length === 0) {
				uni.showToast({ title: '请先完成设计', icon: 'none' });
				return;
			}

			uni.showLoading({ title: '正在生成图片...' });

			this.unselectAllImages();
			this.isCapturing = true;
			await this.$nextTick();

			// 实时获取设计区域的准确尺寸
			const designViewRect = await new Promise(resolve => {
				uni.createSelectorQuery()
					.in(this)
					.select('#designView')
					.boundingClientRect(rect => resolve(rect))
					.exec();
			});

			if (!designViewRect || designViewRect.width === 0 || designViewRect.height === 0) {
				uni.hideLoading();
				this.isCapturing = false;
				uni.showToast({ title: '画布尺寸获取失败，请重试', icon: 'none' });
				return;
			}

			// 使用实时获取的尺寸
			const w = designViewRect.width;
			const h = designViewRect.height;
			
			console.log('导出尺寸:', w, 'x', h, '比例:', (w/h).toFixed(3));

			let canvasNode = null;
			let dpr = 2;

			try {
				const systemInfo = uni.getSystemInfoSync();
				dpr = Math.min(systemInfo.pixelRatio, 3);

				const query = uni.createSelectorQuery().in(this);
				const res = await new Promise(resolve => {
					query.select('#productRenderCanvas')
						.fields({ node: true, size: true })
						.exec(result => resolve(result[0]));
				});
				
				if (!res || !res.node) {
					throw new Error('无法获取 Canvas Node');
				}
				canvasNode = res.node;
			} catch (e) {
				uni.hideLoading();
				this.isCapturing = false;
				console.error(e);
				uni.showToast({ title: '画布初始化失败', icon: 'none' });
				return;
			}

			const ctx = canvasNode.getContext('2d');

			// 正确设置画布物理尺寸
			const canvasPixelWidth = Math.round(w * dpr);
			const canvasPixelHeight = Math.round(h * dpr);
			
			canvasNode.width = canvasPixelWidth;
			canvasNode.height = canvasPixelHeight;

			// 重置变换并设置缩放
			ctx.setTransform(1, 0, 0, 1, 0, 0);
			ctx.scale(dpr, dpr);

			ctx.imageSmoothingEnabled = true;
			ctx.imageSmoothingQuality = 'high';

			// 绘制背景色
			ctx.fillStyle = this.currentColor.color;
			ctx.fillRect(0, 0, w, h);

			// 绘制用户图片
			for (const imgData of this.userImages) {
				const localPath = await this.downloadImageForCanvas(imgData.url);
				if (!localPath) continue;

				try {
					const img = canvasNode.createImage();
					
					await new Promise((resolve, reject) => {
						img.onload = resolve;
						img.onerror = reject;
						img.src = localPath;
					});

					ctx.save();
					
					const centerX = imgData.x + imgData.width / 2;
					const centerY = imgData.y + imgData.height / 2;
					
					ctx.translate(centerX, centerY);
					ctx.rotate(imgData.rotation * Math.PI / 180);
					ctx.scale(imgData.scale, imgData.scale);
					ctx.globalAlpha = imgData.opacity;
					
					// 保持图片原始比例绘制
					ctx.drawImage(
						img, 
						-imgData.width / 2, 
						-imgData.height / 2, 
						imgData.width, 
						imgData.height
					);
					
					ctx.restore();
				} catch (e) {
					console.error("绘制图层失败", e);
				}
			}

			// 绘制遮罩
			const maskUrl = 'https://axuxtl.xyz/wxapp-img/%E9%A9%AC%E5%85%8B%E6%9D%AF.png';
			const maskLocalPath = await this.downloadImageForCanvas(maskUrl);

			if (maskLocalPath) {
				try {
					const maskImg = canvasNode.createImage();
					await new Promise((resolve, reject) => {
						maskImg.onload = resolve;
						maskImg.onerror = reject;
						maskImg.src = maskLocalPath;
					});

					ctx.globalAlpha = 1;
					ctx.drawImage(maskImg, 0, 0, w, h);
				} catch (e) {
					console.error("绘制遮罩失败", e);
				}
			}

			// 导出图片
			uni.canvasToTempFilePath({
				canvas: canvasNode,
				fileType: 'png',
				quality: 1,
				success: (res) => {
					uni.hideLoading();
					this.isCapturing = false;
					const tempFilePath = res.tempFilePath;

					console.log('图片导出成功:', tempFilePath);

					uni.showModal({
						title: '设计完成',
						content: '图片已生成，是否保存到相册？',
						confirmText: '保存',
						success: (modalRes) => {
							if (modalRes.confirm) {
								uni.saveImageToPhotosAlbum({
									filePath: tempFilePath,
									success: () => {
										uni.showToast({ title: '保存成功', icon: 'success' });
									},
									fail: (err) => {
										console.error('保存图片到相册失败', err);
										uni.showModal({
											title: '保存失败',
											content: '请检查是否开启了相册权限。',
											showCancel: false
										});
									}
								});
							}
						}
					});
				},
				fail: (err) => {
					uni.hideLoading();
					this.isCapturing = false;
					console.error('Canvas 2D 导出失败', err);
					uni.showToast({ title: '图片生成失败', icon: 'none' });
				}
			}, this);
		},

		tempSaveDesign() {
			if (this.userImages.length === 0) {
				uni.showToast({ title: '请先添加图片', icon: 'none' });
				return;
			}
			uni.showLoading({ title: '暂时保存中...' });
			setTimeout(() => {
				uni.hideLoading();
				uni.showToast({ title: '草稿保存成功', icon: 'success' });
			}, 1000);
		},
		
		goToPurchase() {
			if (this.userImages.length === 0) {
				uni.showToast({ title: '请先完成设计', icon: 'none' });
				return;
			}
			uni.navigateTo({
				url: '/pages/orderConfirm/orderConfirm?designId=xxx' 
			});
		},

		changeColor(index) {
			this.currentColorIndex = index;
		},
		
		addPredefinedPattern(url) {
			this.addUserImage(url);
			uni.showToast({
				title: '图案已添加到画布',
				icon: 'success',
				duration: 1000
			});
		},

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

		// 获取图片信息（宽高）
		getImageInfo(url) {
			return new Promise((resolve, reject) => {
				uni.getImageInfo({
					src: url,
					success: (res) => {
						resolve({
							width: res.width,
							height: res.height
						});
					},
					fail: (err) => {
						console.error('获取图片信息失败', err);
						// 失败时返回默认正方形
						resolve({
							width: 100,
							height: 100
						});
					}
				});
			});
		},

		async addUserImage(url) {
			if (this.canvasWidth === 0) {
				await this.getCanvasSize();
				if (this.canvasWidth === 0) {
					setTimeout(() => this.addUserImage(url), 100);
					return;
				}
			}
			
			// 获取图片原始尺寸
			const imageInfo = await this.getImageInfo(url);
			const originalWidth = imageInfo.width;
			const originalHeight = imageInfo.height;
			const aspectRatio = originalWidth / originalHeight;
			
			console.log('图片原始尺寸:', originalWidth, 'x', originalHeight, '比例:', aspectRatio.toFixed(3));
			
			// 计算显示尺寸，保持原始比例
			const maxSize = Math.min(this.canvasWidth, this.canvasHeight) / 2.5;
			let displayWidth, displayHeight;
			
			if (aspectRatio >= 1) {
				// 横图或正方形：以宽度为基准
				displayWidth = maxSize;
				displayHeight = maxSize / aspectRatio;
			} else {
				// 竖图：以高度为基准
				displayHeight = maxSize;
				displayWidth = maxSize * aspectRatio;
			}
			
			// 居中位置
			const centerX = (this.canvasWidth - displayWidth) / 2;
			const centerY = (this.canvasHeight - displayHeight) / 2;

			const newImage = {
				id: this.imageIdCounter++,
				url: url,
				x: centerX,
				y: centerY,
				width: displayWidth,
				height: displayHeight,
				originalWidth: originalWidth,
				originalHeight: originalHeight,
				aspectRatio: aspectRatio,
				rotation: 0,
				scale: 1,
				opacity: 1
			};

			this.userImages.push(newImage);
			this.selectedImageIndex = this.userImages.length - 1;
		},

		selectImage(index) {
			this.selectedImageIndex = index;
			this.showLayers = false;
			this.showOpacity = false;
		},
		
		unselectAllImages() {
			if (this.isMoving || this.isRotating || this.isScaling) {
				return;
			}
			this.selectedImageIndex = -1;
			this.showLayers = false;
			this.showOpacity = false;
		},

		deleteImage(index) {
			uni.showModal({
				title: '确认删除',
				content: '确定要删除这张图片吗？',
				success: (res) => {
					if (res.confirm) {
						this.userImages.splice(index, 1);
						if (this.selectedImageIndex === index) {
							this.selectedImageIndex = -1; 
						} else if (this.selectedImageIndex > index) {
							this.selectedImageIndex -= 1; 
						}
					}
				}
			});
		},

		clearAllImages() {
			if (this.userImages.length === 0) {
				uni.showToast({ title: '没有可清空的图片', icon: 'none' });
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

		handleTouchStart(e, index) {
			if (this.isRotating || this.isScaling) return;
			this.isMoving = true;
			this.selectedImageIndex = index;
			this.touchStartX = e.touches[0].clientX;
			this.touchStartY = e.touches[0].clientY;
			this.initialX = this.userImages[index].x;
			this.initialY = this.userImages[index].y;
		},

		handleTouchMove(e, index) {
			if (!this.isMoving || this.isRotating || this.isScaling) return;
			const deltaX = e.touches[0].clientX - this.touchStartX;
			const deltaY = e.touches[0].clientY - this.touchStartY;
			this.userImages[index].x = this.initialX + deltaX;
			this.userImages[index].y = this.initialY + deltaY;
		},

		handleTouchEnd() {
			this.isMoving = false;
		},

		startRotate(e, index) {
			this.isRotating = true;
			this.selectedImageIndex = index;
			
			const img = this.userImages[index];
			uni.createSelectorQuery().in(this).select('#designView').boundingClientRect().exec(rect => {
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

		rotating(e, index) {
			if (!this.isRotating) return;
			
			const img = this.userImages[index];
			uni.createSelectorQuery().in(this).select('#designView').boundingClientRect().exec(rect => {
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

		endRotate() {
			this.isRotating = false;
		},

		startScale(e, index) {
			this.isScaling = true;
			this.selectedImageIndex = index;
			
			const img = this.userImages[index];
			uni.createSelectorQuery().in(this).select('#designView').boundingClientRect().exec(rect => {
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

		scaling(e, index) {
			if (!this.isScaling) return;
			
			const img = this.userImages[index];
			uni.createSelectorQuery().in(this).select('#designView').boundingClientRect().exec(rect => {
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
				
				newScale = Math.max(0.3, Math.min(3, newScale));
				
				this.userImages[index].scale = newScale;
			});
		},

		endScale() {
			this.isScaling = false;
		},

		adjustOpacity() {
			if (this.selectedImageIndex < 0) {
				uni.showToast({ title: '请先选择一张图片', icon: 'none' });
				return;
			}

			this.currentOpacity = this.userImages[this.selectedImageIndex].opacity;
			this.showOpacity = true;
		},

		onOpacityChange(e) {
			const opacity = e.detail.value / 100;
			this.currentOpacity = opacity;

			if (this.selectedImageIndex >= 0) {
				this.userImages[this.selectedImageIndex].opacity = opacity;
			}
		},

		moveLayerUp(index) {
			if (index >= this.userImages.length - 1) return; 
			const item = this.userImages.splice(index, 1)[0];
			this.userImages.splice(index + 1, 0, item);

			if (this.selectedImageIndex === index) {
				this.selectedImageIndex = index + 1;
			} else if (this.selectedImageIndex === index + 1) {
				this.selectedImageIndex = index;
			}
		},

		moveLayerDown(index) {
			if (index <= 0) return; 
			const item = this.userImages.splice(index, 1)[0];
			this.userImages.splice(index - 1, 0, item);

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
	background: linear-gradient(to bottom, #f9f7f4 0%, #ede8e1 100%);
}

.main-content {
	padding-top: 20px;
	padding-bottom: 100px;
}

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

.color-background {
	position: relative;
	width: 100%;
	z-index: 1;
}

.bg-size-reference {
	width: 100%;
	display: block;
	opacity: 0; 
}

.product-mask {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	width: 100%;
	height: 100%;
	z-index: 1000;
	pointer-events: none; 
}

.user-images-container {
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	bottom: 0;
	z-index: 10; 
	pointer-events: none;
}

.user-image-wrapper {
	position: absolute;
	pointer-events: auto;
	transition: none;
}

.user-image {
	width: 100%;
	height: 100%;
}

.control-frame-container {
	position: absolute;
	pointer-events: none; 
	transition: none;
}

.control-frame {
	position: absolute;
	top: -2px;
	left: -2px;
	right: -2px;
	bottom: -2px;
	border: 2px dashed #C9A063;
	pointer-events: none;
}

.control-btn {
	position: absolute;
	width: 30px;
	height: 30px;
	background: #C9A063;
	border: 2px solid #fff;
	border-radius: 50%;
	display: flex;
	align-items: center;
	justify-content: center;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
	pointer-events: auto;
	transition: transform 0.1s; 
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

.color-list {
	display: flex;
	gap: 8px;
	overflow-x: auto;
	overflow-y: hidden;
	-webkit-overflow-scrolling: touch;
	margin-bottom: 0;
	padding-bottom: 0;
	::-webkit-scrollbar {
		display: none;
	}
}

.pattern-list {
	display: flex;
	gap: 12px;
	overflow-x: auto;
	overflow-y: hidden;
	-webkit-overflow-scrolling: touch;
	margin-bottom: 0;
	padding-bottom: 0;
	::-webkit-scrollbar {
		display: none;
	}
}

.color-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 3px 5px; 
	border-radius: 6px;
	background: #f5f5f5;
	min-width: 40px; 
	width: 40px;
	height: 45px; 
	flex-shrink: 0;
}

.color-item.active {
	background: #C9A063;
}

.color-item.active .color-name {
	color: #fff;
}

.color-preview {
	width: 20px;
	height: 20px;
	border-radius: 50%;
	margin-bottom: 2px;
	border: 2px solid #ddd;
}

.color-name {
	font-size: 10px;
	color: #666;
	line-height: 1.2;
}

.pattern-item {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 5px; 
	border-radius: 8px;
	background: #f5f5f5;
	width: 70px; 
	height: 90px;
	flex-shrink: 0;
	box-shadow: 0 1px 5px rgba(0, 0, 0, 0.05);
}

.pattern-item:active {
	opacity: 0.8;
}

.pattern-preview {
	width: 60px;
	height: 60px;
	border-radius: 6px;
	margin-bottom: 4px;
	border: 1px solid #eee;
	background-color: #fff;
}

.pattern-name {
	font-size: 11px;
	color: #666;
	line-height: 1.2;
	white-space: nowrap;
}

.button-group-grid {
	display: grid;
	grid-template-columns: repeat(4, 1fr); 
	gap: 10px; 
}

.tool-btn {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 10px 5px; 
	background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
	color: #fff;
	border: none;
	border-radius: 8px;
	font-size: 12px;
	box-shadow: 0 2px 8px rgba(201, 160, 99, 0.3);
	white-space: nowrap;
	flex-shrink: 0;
	margin: 0; 
	line-height: 1.4; 
}

.tool-btn::after {
	border: none;
}

.tool-btn-full {
	display: flex;
	flex-direction: row; 
	align-items: center;
	justify-content: center;
	width: 100%;
	height: 40px;
	padding: 10px 5px;
	background: linear-gradient(135deg, #6a7f99 0%, #4a5c70 100%); 
	color: #fff;
	border: none;
	border-radius: 8px;
	font-size: 14px;
	font-weight: bold;
	box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
	margin: 10px 0 0; 
	line-height: 1; 
}

.tool-btn-full::after {
	border: none;
}

.tool-btn-full .btn-icon {
	font-size: 16px;
	margin-bottom: 0;
	margin-right: 5px; 
}

.tool-btn-full .btn-text {
	font-size: 14px;
}

.btn-icon {
	font-size: 18px;
	margin-bottom: 2px;
}

.btn-text {
	font-size: 11px;
	color: #fff;
}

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
	position: relative; 
}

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
	position: absolute; 
	width: calc(100% - 30px); 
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
	background: #C9A063;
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
	color: #C9A063;
	margin-bottom: 15px;
}

.footer-btns {
	position: fixed;
	bottom: 0;
	left: 0;
	right: 0;
	display: flex;
	padding: 10px 15px calc(10px + constant(safe-area-inset-bottom)); 
	padding: 10px 15px calc(10px + env(safe-area-inset-bottom));
	background: #fff;
	box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.05);
	z-index: 1000;
	gap: 15px;
}

.footer-btn {
	flex: 1;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 44px;
	line-height: 44px;
	border-radius: 22px;
	font-size: 16px;
	font-weight: bold;
	color: #fff;
	margin: 0;
	padding: 0;
	box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.footer-btn::after {
	border: none;
}

.footer-btn .btn-icon {
	font-size: 18px;
	margin-right: 5px;
	line-height: 1;
}

.footer-btn .btn-text {
	font-size: 16px;
	color: #fff;
}

.temp-save-btn {
	background: #999;
	color: #fff;
	background-color: #A0A0A0; 
}

.purchase-btn {
	background: linear-gradient(135deg, #C9A063 0%, #A67C52 100%);
	color: #fff;
}
</style>