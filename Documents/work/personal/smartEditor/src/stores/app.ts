import { defineStore } from 'pinia'
import { ref, computed, readonly } from 'vue'
import type { AppState, PlatformConfig } from '@/types'

export const useAppStore = defineStore('app', () => {
  // 状态
  const state = ref<AppState>({
    isActive: false,
    theme: 'light',
    language: 'zh-CN',
    networkStatus: 'online',
    platform: 'h5'
  })

  // 平台配置
  const platformConfig = ref<PlatformConfig>({
    h5: {
      baseUrl: 'https://api.example.com',
      apiTimeout: 10000
    },
    mpWeixin: {
      appId: 'wx1234567890abcdef',
      baseUrl: 'https://api.example.com',
      apiTimeout: 15000
    },
    app: {
      baseUrl: 'https://api.example.com',
      apiTimeout: 20000
    }
  })

  // 计算属性
  const isOnline = computed(() => state.value.networkStatus === 'online')
  const isDarkTheme = computed(() => state.value.theme === 'dark')
  const currentPlatform = computed(() => state.value.platform)
  const currentConfig = computed(() => platformConfig.value[state.value.platform])

  // 方法
  const initializeApp = () => {
    // 检测平台
    detectPlatform()
    // 检测网络状态
    detectNetworkStatus()
    // 加载用户偏好设置
    loadUserPreferences()
    // 初始化主题
    initTheme()
  }

  const detectPlatform = () => {
    // #ifdef H5
    state.value.platform = 'h5'
    // #endif
    
    // #ifdef MP-WEIXIN
    state.value.platform = 'mp-weixin'
    // #endif
    
    // #ifdef APP-PLUS
    state.value.platform = 'app'
    // #endif
  }

  const detectNetworkStatus = () => {
    // #ifdef H5
    if (navigator.onLine !== undefined) {
      state.value.networkStatus = navigator.onLine ? 'online' : 'offline'
      
      window.addEventListener('online', () => {
        state.value.networkStatus = 'online'
      })
      
      window.addEventListener('offline', () => {
        state.value.networkStatus = 'offline'
      })
    }
    // #endif
    
    // #ifdef MP-WEIXIN
    uni.getNetworkType({
      success: (res) => {
        state.value.networkStatus = res.networkType === 'none' ? 'offline' : 'online'
      }
    })
    // #endif
  }

  const loadUserPreferences = () => {
    try {
      const theme = uni.getStorageSync('theme')
      const language = uni.getStorageSync('language')
      
      if (theme) state.value.theme = theme
      if (language) state.value.language = language
    } catch (error) {
      console.warn('Failed to load user preferences:', error)
    }
  }

  const initTheme = () => {
    // 应用主题到CSS变量
    const root = document.documentElement
    if (root) {
      if (state.value.theme === 'dark') {
        root.classList.add('dark-theme')
      } else {
        root.classList.remove('dark-theme')
      }
    }
  }

  const setAppActive = (active: boolean) => {
    state.value.isActive = active
  }

  const toggleTheme = () => {
    state.value.theme = state.value.theme === 'light' ? 'dark' : 'light'
    uni.setStorageSync('theme', state.value.theme)
    initTheme()
  }

  const setLanguage = (language: 'zh-CN' | 'en-US') => {
    state.value.language = language
    uni.setStorageSync('language', language)
    // 这里可以触发国际化更新
  }

  const setNetworkStatus = (status: 'online' | 'offline') => {
    state.value.networkStatus = status
  }

  const getPlatformConfig = () => {
    return currentConfig.value
  }

  const updatePlatformConfig = (config: Partial<PlatformConfig>) => {
    Object.assign(platformConfig.value, config)
  }

  return {
    // 状态
    state: readonly(state),
    
    // 计算属性
    isOnline,
    isDarkTheme,
    currentPlatform,
    currentConfig,
    
    // 方法
    initializeApp,
    setAppActive,
    toggleTheme,
    setLanguage,
    setNetworkStatus,
    getPlatformConfig,
    updatePlatformConfig
  }
})
