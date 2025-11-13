// 测试
export const getlist = async () => {
	const {data: res} = await uni.$http.get('/home/test')

	return res
}
// 获取商品分类
export const getcategoriesList = async () => {
	const {data: res} = await uni.$http.get('/product/categories')
	return res
}

// 获取商品列表
export const getgoodsList = async (goodsListParams) => {
	const {data: res} = await uni.$http.get('/product/list', goodsListParams)
	return res
}