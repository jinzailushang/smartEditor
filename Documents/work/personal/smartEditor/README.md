# 智能编辑器 (SmartEditor)

一个基于 UniApp + Vue3 + TypeScript 的跨平台智能编辑器应用，支持 H5、微信小程序和 App 多端运行。

## ✨ 功能特性

- 📝 **智能编辑器** - 富文本编辑功能
- 🎵 **多媒体播放器** - 音视频播放支持
- 📊 **数据可视化** - 图表展示功能
- 👤 **个人中心** - 用户信息管理
- 🌐 **跨平台支持** - H5、微信小程序、App 一套代码多端运行
- 🌍 **国际化支持** - 中英文切换
- 📱 **响应式设计** - 适配不同屏幕尺寸

## 🛠️ 技术栈

- **框架**: UniApp 3.x + Vue 3.x
- **语言**: TypeScript
- **状态管理**: Pinia
- **国际化**: Vue-i18n
- **工具库**: Lodash-es, Day.js
- **构建工具**: Vite
- **代码规范**: ESLint + Prettier + Husky

## 📦 项目结构

```
smartEditor/
├── src/
│   ├── components/          # 全局组件
│   ├── directives/          # 自定义指令
│   ├── locales/            # 国际化文件
│   │   ├── en-US.ts        # 英文语言包
│   │   └── zh-CN.ts        # 中文语言包
│   ├── mixins/             # 混入
│   ├── pages/              # 页面文件
│   │   ├── index/          # 编辑器页面
│   │   ├── player/         # 播放器页面
│   │   ├── chart/          # 图表页面
│   │   └── profile/        # 个人中心页面
│   ├── stores/             # Pinia 状态管理
│   ├── types/              # TypeScript 类型定义
│   ├── App.vue             # 根组件
│   ├── main.ts             # 入口文件
│   ├── manifest.json       # 应用配置
│   └── pages.json          # 页面路由配置
├── static/                 # 静态资源
│   └── tabbar/            # 底部导航图标
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
├── vite.config.ts         # Vite 配置
└── README.md              # 项目说明
```

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 7.0.0

### 安装依赖

```bash
npm install
```

### 开发运行

```bash
# H5 开发
npm run dev:h5

# 微信小程序开发
npm run dev:mp-weixin

# App 开发
npm run dev:app
```

### 生产构建

```bash
# H5 构建
npm run build:h5

# 微信小程序构建
npm run build:mp-weixin

# App 构建
npm run build:app
```

## 🔧 开发工具

### 代码规范

```bash
# 代码检查
npm run lint

# 自动修复
npm run lint:fix

# 代码格式化
npm run format
```

### Git 提交规范

项目已配置 Husky 和 lint-staged，提交代码时会自动进行代码检查和格式化。

## 📱 页面说明

### 1. 编辑器页面 (`pages/index`)
- 智能文本编辑功能
- 支持富文本格式
- 实时预览

### 2. 播放器页面 (`pages/player`)
- 音频播放支持
- 视频播放支持
- 播放控制功能

### 3. 图表页面 (`pages/chart`)
- 数据可视化展示
- 多种图表类型
- 交互式图表

### 4. 个人中心 (`pages/profile`)
- 用户信息管理
- 设置功能
- 个性化配置

## 🌐 多端适配

### H5 端
- 访问地址：`http://localhost:5173`
- 支持现代浏览器

### 微信小程序
- 使用微信开发者工具导入项目
- 构建目录：`dist/build/mp-weixin`

### App 端
- 支持 Android/iOS
- 使用 HBuilderX 打包

## 🔧 配置说明

### 应用配置 (`manifest.json`)
- 应用基本信息
- 平台特定配置
- 权限设置

### 页面配置 (`pages.json`)
- 页面路由配置
- 导航栏样式
- 底部 TabBar 配置

## 🤝 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 打开 Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 查看 [LICENSE](LICENSE) 文件了解详情

## 📞 联系方式

- 作者：Your Name
- 邮箱：your.email@example.com
- 项目地址：[GitHub Repository](https://github.com/yourusername/smartEditor)

## 🙏 致谢

感谢以下开源项目：

- [UniApp](https://uniapp.dcloud.io/) - 跨平台应用开发框架
- [Vue.js](https://vuejs.org/) - 渐进式 JavaScript 框架
- [TypeScript](https://www.typescriptlang.org/) - JavaScript 的超集
- [Vite](https://vitejs.dev/) - 下一代前端构建工具

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！