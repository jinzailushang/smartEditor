// 基础类型定义
export interface BaseResponse<T = any> {
  code: number
  message: string
  data: T
  success: boolean
}

// 用户相关类型
export interface User {
  id: string
  username: string
  avatar: string
  email: string
  phone: string
  createTime: string
  lastLoginTime: string
}

// 编辑器相关类型
export interface EditorContent {
  id: string
  title: string
  content: string
  type: 'markdown' | 'rich-text' | 'code'
  tags: string[]
  createTime: string
  updateTime: string
  isPublic: boolean
}

export interface EditorHistory {
  id: string
  contentId: string
  content: string
  createTime: string
}

// 播放器相关类型
export interface MediaItem {
  id: string
  title: string
  artist: string
  album: string
  duration: number
  url: string
  cover: string
  type: 'audio' | 'video'
  quality: 'low' | 'medium' | 'high'
}

export interface Playlist {
  id: string
  name: string
  description: string
  cover: string
  items: MediaItem[]
  createTime: string
  updateTime: string
}

// 图表相关类型
export interface ChartData {
  id: string
  name: string
  type: 'line' | 'bar' | 'pie' | 'radar'
  data: any[]
  config: ChartConfig
  createTime: string
}

export interface ChartConfig {
  title: string
  xAxis: string[]
  yAxis: string[]
  colors: string[]
  showLegend: boolean
  showGrid: boolean
}

// 应用状态类型
export interface AppState {
  isActive: boolean
  theme: 'light' | 'dark'
  language: 'zh-CN' | 'en-US'
  networkStatus: 'online' | 'offline'
  platform: 'h5' | 'mp-weixin' | 'app'
}

// 路由类型
export interface RouteMeta {
  title: string
  requiresAuth: boolean
  keepAlive: boolean
  permissions?: string[]
}

// 组件属性类型
export interface ComponentProps {
  size?: 'small' | 'medium' | 'large'
  type?: 'primary' | 'success' | 'warning' | 'error' | 'info'
  disabled?: boolean
  loading?: boolean
}

// 事件类型
export interface EventCallback<T = any> {
  (data: T): void
}

export interface EventEmitter {
  on(event: string, callback: EventCallback): void
  off(event: string, callback: EventCallback): void
  emit(event: string, data?: any): void
}

// API请求类型
export interface RequestConfig {
  url: string
  method: 'GET' | 'POST' | 'PUT' | 'DELETE'
  data?: any
  params?: Record<string, any>
  headers?: Record<string, string>
  timeout?: number
  retry?: number
}

// 本地存储类型
export interface StorageItem {
  key: string
  value: any
  expire?: number
}

// 平台特定类型
export interface PlatformConfig {
  h5: {
    baseUrl: string
    apiTimeout: number
  }
  mpWeixin: {
    appId: string
    baseUrl: string
    apiTimeout: number
  }
  app: {
    baseUrl: string
    apiTimeout: number
  }
}
