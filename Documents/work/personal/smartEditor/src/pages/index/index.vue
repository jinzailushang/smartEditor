<template>
  <view class="page">
    <!-- 头部区域 -->
    <view class="header">
      <text class="title">智能编辑器</text>
    </view>
    
    <!-- 功能卡片区域 -->
    <view class="feature-cards">
      <view class="card" @click="navigateTo('/pages/player/player')">
        <view class="card-icon">🎵</view>
        <text class="card-title">多媒体播放器</text>
        <text class="card-desc">音频视频播放，性能优化</text>
      </view>
      
      <view class="card" @click="navigateTo('/pages/chart/chart')">
        <view class="card-icon">📊</view>
        <text class="card-title">数据可视化</text>
        <text class="card-desc">图表展示，数据分析</text>
      </view>
      
      <view class="card" @click="navigateTo('/pages/profile/profile')">
        <view class="card-icon">👤</view>
        <text class="card-title">个人中心</text>
        <text class="card-desc">用户管理，设置配置</text>
      </view>
    </view>
    
    <!-- 技术特性展示 -->
    <view class="tech-features">
      <text class="section-title">技术特性</text>
      <view class="feature-grid">
        <view class="feature-item">
          <text class="feature-icon">⚡</text>
          <text class="feature-text">Vue3 + TypeScript</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">📱</text>
          <text class="feature-text">跨平台支持</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">🎨</text>
          <text class="feature-text">响应式设计</text>
        </view>
        <view class="feature-item">
          <text class="feature-icon">🔧</text>
          <text class="feature-text">工程化配置</text>
        </view>
      </view>
    </view>
    
    <!-- 项目信息 -->
    <view class="project-info">
      <text class="info-title">项目亮点</text>
      <view class="info-list">
        <text class="info-item">• 完整项目架构，代码规范清晰</text>
        <text class="info-item">• 性能优化，用户体验优先</text>
        <text class="info-item">• 跨平台兼容，一次开发多端运行</text>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
// 页面导航方法
const navigateTo = (url: string): void => {
  uni.navigateTo({ url })
}
</script>

<style scoped>
.page {
  padding: 40rpx;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
}

.header {
  text-align: center;
  margin-bottom: 60rpx;
  padding: 40rpx 0;
}

.title {
  font-size: 56rpx;
  font-weight: bold;
  color: #007aff;
  display: block;
  margin-bottom: 20rpx;
  text-shadow: 0 2rpx 4rpx rgba(0, 122, 255, 0.1);
}

.subtitle {
  font-size: 28rpx;
  color: #6c757d;
  line-height: 1.5;
}

.feature-cards {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30rpx;
  margin-bottom: 60rpx;
}

.card {
  background: white;
  border-radius: 24rpx;
  padding: 40rpx 20rpx;
  text-align: center;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  cursor: pointer;
}

.card:hover {
  transform: translateY(-8rpx);
  box-shadow: 0 16rpx 48rpx rgba(0, 0, 0, 0.12);
}

.card-icon {
  font-size: 64rpx;
  margin-bottom: 24rpx;
  display: block;
}

.card-title {
  font-size: 30rpx;
  font-weight: 600;
  color: #212529;
  display: block;
  margin-bottom: 12rpx;
}

.card-desc {
  font-size: 24rpx;
  color: #6c757d;
  line-height: 1.4;
}

.tech-features {
  background: white;
  border-radius: 24rpx;
  padding: 40rpx;
  margin-bottom: 40rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
}

.section-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #212529;
  margin-bottom: 32rpx;
  display: block;
  text-align: center;
}

.feature-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 32rpx;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 20rpx;
  padding: 20rpx;
  background: #f8f9fa;
  border-radius: 16rpx;
}

.feature-icon {
  font-size: 36rpx;
}

.feature-text {
  font-size: 28rpx;
  color: #495057;
  font-weight: 500;
}

.project-info {
  background: white;
  border-radius: 24rpx;
  padding: 40rpx;
  box-shadow: 0 8rpx 32rpx rgba(0, 0, 0, 0.08);
}

.info-title {
  font-size: 36rpx;
  font-weight: 600;
  color: #212529;
  margin-bottom: 24rpx;
  display: block;
  text-align: center;
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: 16rpx;
}

.info-item {
  font-size: 26rpx;
  color: #6c757d;
  line-height: 1.6;
  padding-left: 20rpx;
}

@media (max-width: 750rpx) {
  .feature-cards {
    grid-template-columns: 1fr;
  }
  
  .feature-grid {
    grid-template-columns: 1fr;
  }
}
</style>
