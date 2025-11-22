// 测试
export const getlist = async () => {
    const { data: res } = await uni.$http.get('/home/test')

    return res
}
// 获取商品分类
export const getcategoriesList = async () => {
    const { data: res } = await uni.$http.get('/product/categories')
    return res
}

// 获取商品列表
export const getgoodsList = async (goodsListParams) => {
    const { data: res } = await uni.$http.get('/product/list', goodsListParams)
    return res
}

/**
 * 上传用户头像 (使用 uni.uploadFile 封装)
 * @param {string} tempFilePath - uni.chooseAvatar 获取到的临时文件路径
 * @returns {Promise<string>} - 返回成功上传后的永久URL
 */
export const uploadAvatar = (tempFilePath) => {
    return new Promise((resolve, reject) => {
        uni.uploadFile({
            // 重点1：复用你已有的 baseUrl 配置！
            // 这样如果你的服务器地址换了，只需要改一个地方。
            url: uni.$http.baseUrl + '/upload/avatar',

            filePath: tempFilePath,
            name: 'file', // 与后端 @RequestParam("file") 对应

            // 重点2：手动添加请求头（如果需要的话）
            // 因为 uni.uploadFile 不会经过 $http 的拦截器，所以需要手动添加
            header: {
                // 例如，如果你的上传接口也需要token验证
                'Authorization': 'Bearer ' + uni.getStorageSync('token')
            },

            success: (uploadRes) => {
                const res = JSON.parse(uploadRes.data);
                if (res.code === 1) { // 你的后端成功码是 1
                    resolve(res.data); // 成功，返回URL
                } else {
                    uni.showToast({ title: res.msg || '上传失败', icon: 'none' });
                    reject(new Error(res.msg || '上传失败'));
                }
            },
            fail: (err) => {
                uni.showToast({ title: '网络错误，上传失败', icon: 'none' });
                reject(err);
            }
        });
    });
}

/**
 * 微信用户登录
 * @param {object} data - 包含 code, nickname, avatarUrl 的对象
 * @returns {Promise<object>} - 返回成功登录后的数据对象
 */
export const login = async (data) => {
    // login 是普通的数据请求，可以直接使用 uni.$http
    // 假设你的登录接口路径是 /login
    const { data: res } = await uni.$http.post('/login', data);

    // 在这里统一处理错误，让调用方代码更干净
    if (res.code !== 1) {
        uni.$showMsg(res.msg || '登录失败');
        // 抛出错误，外层的 try...catch 可以捕获到
        return Promise.reject(res);
    }

    // 如果成功，只返回有用的 data 部分
    return res.data;
};

// 获取商品详情数据
export const getGoodsDetail = async (id) => {
    const { data: res } = await uni.$http.get(`/product/detail/${id}`)
    return res.data
}

export const getSearchSuggest = async (keyword) => {
    const { data: res } = await uni.$http.get('/product/suggest', { keyword })
    return res
}

// 获取商品推荐列表
export const getRecommend = async (params) => {
    const { data: res } = await uni.$http.get('/product/recommend', params)
    return res.data
}