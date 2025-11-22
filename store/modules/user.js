// store/modules/user.js

const state = {
	// 登录凭证
	token: uni.getStorageSync('token') || '',
	
	// 用户信息
	userInfo: uni.getStorageSync('userInfo') || null,
	
	// 是否已登录
	isLogin: !!uni.getStorageSync('token')
}

const mutations = {
	/**
	 * 设置 token
	 */
	SET_TOKEN(state, token) {
		state.token = token
		state.isLogin = !!token
		
		if (token) {
			uni.setStorageSync('token', token)
		} else {
			uni.removeStorageSync('token')
		}
	},
	
	/**
	 * 设置用户信息
	 */
	SET_USER_INFO(state, userInfo) {
		state.userInfo = userInfo
		
		if (userInfo) {
			uni.setStorageSync('userInfo', userInfo)
		} else {
			uni.removeStorageSync('userInfo')
		}
	},
	
	/**
	 * 退出登录
	 */
	LOGOUT(state) {
		state.token = ''
		state.userInfo = null
		state.isLogin = false
		
		uni.removeStorageSync('token')
		uni.removeStorageSync('userInfo')
	}
}

const actions = {
	/**
	 * 登录操作
	 * @param {Object} loginData - { token, userInfo }
	 */
	login({ commit }, loginData) {
		return new Promise((resolve, reject) => {
			try {
				const { token, userInfo } = loginData
				
				// 保存 token
				commit('SET_TOKEN', token)
				
				// 保存用户信息
				commit('SET_USER_INFO', userInfo)
				
				console.log('✅ Vuex 登录成功')
				resolve()
			} catch (err) {
				console.error('❌ Vuex 登录失败：', err)
				reject(err)
			}
		})
	},
	
	/**
	 * 退出登录
	 */
	logout({ commit }) {
		return new Promise((resolve) => {
			commit('LOGOUT')
			
			// 可选：跳转到首页
			uni.reLaunch({
				url: '/pages/culturalTour/culturalTour'
			})
			
			console.log('✅ 已退出登录')
			resolve()
		})
	},
	
	/**
	 * 更新用户信息
	 */
	updateUserInfo({ commit }, userInfo) {
		commit('SET_USER_INFO', {
			...state.userInfo,
			...userInfo
		})
	}
}

const getters = {
	/**
	 * 是否已登录
	 */
	isLogin: state => state.isLogin,
	
	/**
	 * 获取 token
	 */
	token: state => state.token,
	
	/**
	 * 获取用户信息
	 */
	userInfo: state => state.userInfo,
	
	/**
	 * 获取用户头像
	 */
	avatar: state => {
		return state.userInfo?.avatarUrl || 'https://placehold.co/60x60'
	},
	
	/**
	 * 获取用户昵称
	 */
	nickName: state => {
		return state.userInfo?.nickName || '未登录'
	},
	
	/**
	 * 获取用户手机号（脱敏）
	 */
	phone: state => {
		const phone = state.userInfo?.phone
		if (phone) {
			return phone.replace(/(\d{3})\d{4}(\d{4})/, '$1****$2')
		}
		return ''
	},
	
	/**
	 * 获取用户 ID
	 */
	userId: state => {
		return state.userInfo?.userId || ''
	}
}

export default {
	namespaced: true, // 启用命名空间
	state,
	mutations,
	actions,
	getters
}