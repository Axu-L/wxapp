<!-- template -->
<template>
  <view class="container">
    <uni-nav-bar title="自留地" fixed="true" :border="false" status-bar />
    
    <!-- 用户卡片 -->
    <view class="user-card">
      <view class="avatar-wrap">
        <image class="avatar" src="https://placehold.co/60x60" mode="cover"></image>
      </view>
      <view class="info-wrap">
        <text class="nickname">文人雅客</text>
        <text class="phone">1234****9012</text>
      </view>
      <!-- 点击触发弹窗 -->
      <view class="action-wrap" @click="openPopup">
        <image class="action-icon" src="/static/my-icons/ico-user-info.png" mode="aspectFit"></image>
        <text class="action-text">我的信息</text>
      </view>
    </view>

    <!-- 我的服务 -->
    <view class="floor-title">我的服务</view>
    <view class="fw-list">
      <view class="fw-item">
        <uni-icons type="cart" size="50"></uni-icons>
        <text>购物车</text>
      </view>
      <view class="fw-item">
        <uni-icons type="cart" size="50"></uni-icons>
        <text>订单</text>
      </view>
      <view class="fw-item">
        <uni-icons type="cart" size="50"></uni-icons>
        <text>创作记录</text>
      </view>
      <view class="fw-item">
        <uni-icons type="cart" size="50"></uni-icons>
        <text>联系我们</text>
      </view>
    </view>

    <!-- 诗韵足迹 -->
    <view class="floor-title">诗韵足迹</view>
    <view class="history-card">
      <uni-list :border="false">
        <uni-list-item title="创作了诗句《长安》" note="2小时前" showArrow :border="false" class="history-thumb" 
          thumb="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" thumb-size="lg" />
        <uni-list-item title="收藏了李白马克杯" note="2小时前" showArrow :border="false" class="history-thumb" 
          thumb="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" thumb-size="lg" />
        <uni-list-item title="查看了杜甫民人鉴" note="2小时前" showArrow :border="false" class="history-thumb" 
          thumb="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" thumb-size="lg" />
      </uni-list>
    </view>

    <!-- 页脚 -->
    <view class="footer">诗意人生 与您同行</view>

    <!-- 弹出层：我的信息表单（已去除头部，地址框缩小） -->
    <uni-popup ref="popup" type="center" @change="onPopupChange">
      <view class="popup-content" :style="{ 'max-height': popupHeight }">
        
        <!-- 表单区域 -->
        <uni-forms ref="form" :model="formData" :rules="rules" label-width="80" label-align="left" label-position="top">
          <uni-forms-item name="name" label="姓名">
            <uni-easyinput v-model="formData.name" placeholder="请输入姓名" :disabled="!isEditing" />
          </uni-forms-item>

          <uni-forms-item name="gender" label="性别">
            <uni-data-select
              v-model="formData.gender"
              :localdata="genderList"
              placeholder="请选择性别"
              :disabled="!isEditing"
            ></uni-data-select>
          </uni-forms-item>

          <uni-forms-item name="phone" label="联系电话">
            <uni-easyinput trim="both" type="text" v-model="formData.phone" placeholder="请输入手机号" :disabled="!isEditing" />
          </uni-forms-item>

          <uni-forms-item name="email" label="邮箱">
            <uni-easyinput v-model="formData.email" placeholder="请输入邮箱" :disabled="!isEditing" />
          </uni-forms-item>

          <uni-forms-item name="address" label="收货地址">
            <uni-easyinput v-model="formData.address" placeholder="请输入收货地址" :disabled="!isEditing"/>
          </uni-forms-item>
        </uni-forms>

        <!-- 按钮 -->
        <view class="popup-footer">
          <button class="uni-btn" type="primary" @click="toggleEdit">
            {{ isEditing ? '确认信息' : '编辑信息' }}
          </button>
        </view>
      </view>
    </uni-popup>
  </view>
</template>

<script>
export default {
  data() {
    return {
      // 表单数据（默认为空，模拟首次进入）
      formData: {
        name: '',       // 初始为空
        gender: null,
        phone: '',
        email: '',
        address: ''
      },
      // 性别选项
      genderList: [
        { value: 0, text: '男' },
        { value: 1, text: '女' },
        { value: 2, text: '保密' }
      ],
      // 是否处于编辑状态
      isEditing: false,
      // 表单验证规则
      rules: {
        name: {
          rules: [
            { required: true, errorMessage: '请输入姓名' },
            { minLength: 2, maxLength: 10, errorMessage: '姓名长度为2-10个字符' }
          ]
        },
		gender: {
			rules: [
				{required: true, errorMessage: '请选择性别' }
			]
		},
        phone: {
          rules: [
            { required: true, errorMessage: '请输入联系电话' },
            { pattern: "^1[3-9]\\d{9}$", errorMessage: '请输入正确的手机号码' }
          ]
        },
        email: {
          rules: [
            { format: 'email', errorMessage: '请输入正确的邮箱地址' }
          ]
        },
        address: {
          rules: [
            { required: true, errorMessage: '请输入收货地址' },
            { minLength: 5, errorMessage: '地址不能少于5个字符' }
          ]
        }
      },
      // 弹窗最大高度（适配屏幕）
      popupHeight: '80vh'
    }
  },
  methods: {
    // 打开弹窗
    openPopup() {
      // 模拟从本地或服务器加载数据
      this.loadUserData();
      this.$refs.popup.open();
    },

    // 关闭弹窗
    closePopup() {
      this.$refs.popup.close();
    },

    // 监听弹窗状态
    onPopupChange(e) {
      if (!e.show) {
        // 弹窗关闭时重置编辑状态
        this.isEditing = false;
      }
    },

    // 加载用户数据（模拟）
    loadUserData() {
      const saved = uni.getStorageSync('userInfo');
      if (saved) {
        this.formData = { ...saved };
        this.isEditing = false; // 默认不可编辑
      } else {
        // 无数据 → 可编辑，按钮为“确认信息”
        this.formData = {
          name: '',
          gender: null,
          phone: '',
          email: '',
          address: ''
        };
        this.isEditing = true;
      }
    },

    // 编辑/确认 按钮切换
    toggleEdit() {
      if (this.isEditing) {
        // 当前是编辑状态 → 提交并保存
        this.$refs.form.validate().then(() => {
          // 校验通过，保存数据
          uni.setStorageSync('userInfo', this.formData);
          uni.showToast({ title: '信息已保存', icon: 'success' });
          this.isEditing = false; // 保存后变为只读
		  this.closePopup();
        }).catch((err) => {
          uni.showToast({ title: '请检查数据', icon: 'none' });
        });
      } else {
        // 当前是只读状态 → 进入编辑
        this.isEditing = true;
      }
    }
  },
  mounted() {
    // 设置弹窗最大高度（防止遮挡）
    const sys = uni.getSystemInfoSync();
    this.popupHeight = (sys.windowHeight * 0.8) + 'px';
  }
}
</script>

<style lang="scss" scoped>
// 定义变量：统一管理颜色、尺寸、间距，方便后期修改
$card-bg: #fff;
$border-radius: 30rpx;
$shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
$spacing: 15rpx; // 基础间距
$text-primary: #333;
$text-secondary: #666;
$text-tertiary: #999;
$uni-success: #18bc37 !default;

// 页面容器样式
.container {
  padding: 0 50rpx; 
  max-width: 750rpx; 
  margin: 0 auto;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  min-height: 100vh; // 确保容器高度至少占满屏幕
}

// 用户卡片容器
.user-card {
  display: flex;
  align-items: center;
  padding: $spacing * 2 $spacing;
  background-color: $card-bg;
  border-radius: $border-radius;
  box-shadow: $shadow;
  margin-top: $spacing * 2;

  // 头像区域
  .avatar-wrap {
    width: 150rpx;
    height: 150rpx;
	margin-left: 30rpx;
    border-radius: 50%;
    overflow: hidden;

    .avatar {
      width: 100%;
      height: 100%;
    }
  }

  // 用户信息区域
  .info-wrap {
    flex: 1; // 占满剩余空间
    display: flex;
    flex-direction: column;
    justify-content: center;
	margin-left: 45rpx;

    .nickname {
      font-size: 40rpx;
      font-weight: 500;
      color: $text-primary;
    }

    .phone {
      font-size: 22rpx;
      color: $text-tertiary;
      margin-top: 4rpx;
    }
  }

  // 功能区域
  .action-wrap {
    display: flex;
    flex-direction: column;
    align-items: center;
	border-left: 2rpx solid silver;
	padding: 0 40rpx 0rpx 50rpx ;

    .action-icon {
      width: 60rpx;
      height: 60rpx;
    }

    .action-text {
      font-size: 24rpx;
      color: $text-secondary;
      margin-top: 4rpx;
    }
  }
}

.floor-title {
  margin-top: $spacing * 6;
  font-size: 38rpx;
  font-weight: 500;
  color: $text-primary;
}

.fw-list {
  margin-top: $spacing * 1.5;
  display: flex;
  justify-content: space-around;
  background-color: $card-bg;
  border-radius: $border-radius;
  .fw-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 30rpx 0;

    text {
      font-size: 25rpx;
      color: $text-primary;
      line-height: 1;
    }
  }
}

.history-card {
  overflow: hidden;
  margin-top: $spacing * 1.5;
  background-color: $card-bg;
  border-radius: $border-radius;
  ::v-deep .history-thumb .uni-list-item__icon-img {
    border-radius: 50% !important;
    overflow: hidden;
    width: 90rpx !important;
    height: 90rpx !important;
  }
}

.footer {
  width: 55%;
  margin: $spacing * 1.5 auto;
  display: flex;
  justify-content: center;
  border-bottom: 6rpx solid #D9BDA6;
}

// 弹窗样式
.popup-content {
  background-color: #fff;
  border-radius: 20rpx;
  padding: 40rpx;
  width: 90vw;
  max-width: 600rpx;

  /* 删除 .popup-header 样式 */

  .popup-footer {
    margin-top: 40rpx;
    .uni-btn {
      width: 100%;
    }
  }
}

// 调整表单项间距
::v-deep .uni-forms-item {
  margin-top: 10rpx;
  margin-bottom: 20rpx;
}

</style>