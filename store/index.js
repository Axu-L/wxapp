// store/index.js

// 1. 引入你封装的 login API
import { login } from '../api/api.js'; // 请确保路径正确
import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

const store = new Vuex.Store({
    state: {
        token: uni.getStorageSync('token') || '',
        userInfo: uni.getStorageSync('userInfo') || {}
    },
    mutations: {
        SET_LOGIN_INFO(state, payload) {
            state.token = payload.token;
            state.userInfo = payload.userInfo;
            uni.setStorageSync('token', payload.token);
            uni.setStorageSync('userInfo', payload.userInfo);
        },
        CLEAR_LOGIN_INFO(state) {
            state.token = '';
            state.userInfo = {};
            uni.removeStorageSync('token');
            uni.removeStorageSync('userInfo');
        }
    },
    getters: {
        isLoggedIn: state => !!state.token
    },
    actions: {
        // 2. 修改 loginAction
        async loginAction({ commit }, loginData) {
            // loginData 包含 { code, nickname, avatarUrl }

            try {
                // 调用真实的登录接口
                const result = await login(loginData);
                // result 是后端返回的 data 对象: { id, openid, token }

                // 准备要存储到 Vuex 和本地的数据
                const loginInfo = {
                    token: result.token,
                    userInfo: {
                        // 后端返回的数据
                        id: result.id,
                        openid: result.openid,
                        // 前端已有的数据，一起存起来方便使用
                        nickname: loginData.nickname,
                        avatarUrl: loginData.avatarUrl
                    }
                };

                // 调用 mutation 更新 state
                commit('SET_LOGIN_INFO', loginInfo);
                
                // 返回一个成功的 Promise
                return Promise.resolve();

            } catch (error) {
                // 错误已在 API 层提示，这里直接返回失败的 Promise
                console.error('loginAction failed:', error);
                return Promise.reject(error);
            }
        },
        
        logoutAction({ commit }) {
            commit('CLEAR_LOGIN_INFO');
        }
    }
})

export default store