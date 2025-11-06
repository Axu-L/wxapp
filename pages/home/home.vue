<template>
	<view class="home-page">
		<uni-nav-bar title="标题" fixed="true" :border="false" status-bar />
		
		<view class="content">
			<view class="card" v-for="item in 2" :key="item">
				这是一个卡片 {{ item }}
			</view>
		</view>
		
		<view class="container">
		    <input v-model="userInput" placeholder="请输入您的问题" class="input" />
		    <button @click="generatePoem" type="primary">生成</button>
		    <view class="result" v-html="poemResult"></view>
		</view>
	</view>
</template>

<script>
	export default {
	  data() {
	    return {
	      userInput: "",
	      poemResult: "",
	      isLoading: false
	    };
	  },
	  methods: {
	    async generatePoem() {
	      if (!this.userInput) {
	        uni.showToast({ title: "请输入主题", icon: "none" });
	        return;
	      }
	      this.isLoading = true;
	      this.poemResult = "生成中...";
	
	      try {
	        // 1. 创建 DeepSeek 模型实例
	        const model = wx.cloud.extend.AI.createModel("hunyuan-exp");
	
	        // 2. 设定系统提示词（严格遵循格律要求）
	        const systemPrompt = "你现在是一个非常了解古代名人的文学家，你现在需要扮演一个文创商店的客服";
	
	        // 3. 调用模型流式生成文本
	        const res = await model.streamText({
	          data: {
	            model: "hunyuan-lite", // 指定模型版本
	            messages: [
	              { role: "system", content: systemPrompt },
	              { role: "user", content: this.userInput }
	            ]
	          }
	        });
	
	        // 4. 接收流式响应（uni-app 中兼容 for await 语法）
	        let fullText = "";
	        for await (let str of res.textStream) {
	          fullText += str;
	          this.poemResult = fullText.replace(/\n/g, "<br/>"); // 适配页面换行
	        }
	      } catch (err) {
	        console.error("生成失败：", err);
	        this.poemResult = "生成失败，请重试";
	      } finally {
	        this.isLoading = false;
	      }
	    }
	  }
	};
</script>

<style lang="scss" scoped>
.home-page {
	
}

.content {
	
	padding: 30rpx;
}

.card {
	background: white;
	border-radius: 10rpx;
	padding: 30rpx;
	margin-bottom: 20rpx;
	box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.1);
}

::v-deep .uni-nav-bar {
  border-bottom: none !important;
}

.container {
  padding: 20rpx;
}
.input {
  border: 1px solid #eee;
  padding: 15rpx;
  border-radius: 8rpx;
  margin-bottom: 20rpx;
}
.result {
  margin-top: 20rpx;
  padding: 20rpx;
  background: #f5f5f5;
  border-radius: 8rpx;
  white-space: pre-line;
}
</style>