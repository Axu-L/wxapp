<template>
	<page-container :show="show" :round="true" @clickoverlay="handleClose">
		<view class="login-container">
			<view class="title">完善信息，完成登录</view>

			<view class="avatar-wrapper">
				<button class="avatar-btn" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">
					<image class="avatar-img" :src="form.avatarUrl || '/static/my-icons/未登录.png'"></image>
				</button>
				<view class="avatar-tip">点击选择头像</view>
			</view>

			<view class="nickname-wrapper">
				<text class="form-label">昵称</text>
				<input class="nickname-input" type="nickname" placeholder="请输入昵称" v-model="form.nickname" />
			</view>

			<view class="button-group">
				<button class="btn btn-secondary" @click="handleClose">暂不登录</button>
				<button class="btn btn-primary" @click="handleLogin" :loading="loading"
					:disabled="!form.avatarUrl || !form.nickname">
					确认并登录
				</button>
			</view>
		</view>
	</page-container>
</template>

<script>
	import {
		mapActions
	} from 'vuex';
	import {
		uploadAvatar
	} from '../../api/api.js';

	export default {
		name: "my-loginContainer",
		props: {
			value: {
				type: Boolean,
				default: false
			}
		},
		data() {
			return {
				loading: false,
				form: {
					avatarUrl: '',
					nickname: ''
				}
			};
		},
		computed: {
			show: {
				get() {
					return this.value;
				},
				set(val) {
					this.$emit('input', val);
				}
			}
		},
		watch: {
			show(newVal, oldVal) {
				if (oldVal && !newVal) this.resetForm();
			}
		},
		methods: {
			...mapActions(['loginAction']),
			onChooseAvatar(e) {
				this.form.avatarUrl = e.detail.avatarUrl;
			},
			async handleLogin() {
				if (this.loading || !this.form.avatarUrl || !this.form.nickname) return;
				this.loading = true;
				try {
					const permanentAvatarUrl = await uploadAvatar(this.form.avatarUrl);
					if (typeof permanentAvatarUrl !== 'string' || !permanentAvatarUrl) throw new Error(
						'上传头像后未能获取到有效的URL');
					const [loginErr, loginRes] = await uni.login();
					if (loginErr || loginRes.errMsg !== 'login:ok') throw new Error('获取登录凭证(code)失败: ' + (loginErr ?
						loginErr.errMsg : loginRes.errMsg));
					const loginData = {
						code: loginRes.code,
						nickname: this.form.nickname,
						avatarUrl: permanentAvatarUrl
					};
					if (!loginData.code || !loginData.avatarUrl) throw new Error('关键数据为空，登录中止');
					await this.loginAction(loginData);
					uni.$showMsg('登录成功！');
					this.show = false;
					this.$emit('success');
				} catch (error) {
					console.error('--- 登录流程在组件层中断！捕获到错误 ---', error.message || error);
					uni.$showMsg(error.message || '操作失败');
				} finally {
					this.loading = false;
				}
			},
			handleClose() {
				if (this.loading) return;
				this.show = false;
				this.$emit('close');
			},
			resetForm() {
				this.form.avatarUrl = '';
				this.form.nickname = '';
				this.loading = false;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.login-container {
		background-color: #ffffff;
		padding: 48rpx 40rpx;
		padding-bottom: calc(30rpx + env(safe-area-inset-bottom));
		display: flex;
		flex-direction: column;
		align-items: center;

		.title {
			font-size: 38rpx;
			font-weight: bold;
			color: #333;
			margin-bottom: 30rpx;
		}

		.avatar-wrapper {
			margin-bottom: 50rpx;
			display: flex;
			flex-direction: column;
			align-items: center;

			.avatar-btn {
				padding: 0;
				border: none;
				background-color: transparent;
				width: 160rpx;
				height: 160rpx;
				border-radius: 50%;
				overflow: hidden;

				&::after {
					border: none;
				}
			}

			.avatar-img {
				width: 100%;
				height: 100%;
			}

			.avatar-tip {
				font-size: 26rpx;
				color: #aaa;
				margin-top: 15rpx;
			}
		}

		.nickname-wrapper {
			width: 100%;
			display: flex;
			align-items: center;
			background-color: #f7f7f7;
			height: 96rpx;
			border-radius: 16rpx;
			padding: 0 30rpx;
			box-sizing: border-box;
			margin-bottom: 40rpx;

			.form-label {
				font-size: 30rpx;
				color: #333;
				margin-right: 20rpx;
			}

			.nickname-input {
				flex: 1;
				font-size: 30rpx;
				color: #333;
			}
		}

		.button-group {
			width: 100%;
			display: flex;
			justify-content: space-between;
			gap: 24rpx;

			.btn {
				flex: 1;
				height: 90rpx;
				line-height: 90rpx;
				margin: 0;
				border-radius: 45rpx;
				font-size: 30rpx;
				font-weight: 500;
				border: none;
				transition: all 0.2s ease;

				&::after {
					border: none;
				}

				&.btn-primary {
					background-color: #07c160;
					color: #ffffff;
					box-shadow: 0 8rpx 16rpx rgba(7, 193, 96, 0.2);

					&[disabled] {
						background-color: #e0f5ea;
						color: #b3dbc7;
						box-shadow: none;
					}
				}

				&.btn-secondary {
					background-color: #f2f3f5;
					color: #666666;
				}
			}
		}
	}
</style>