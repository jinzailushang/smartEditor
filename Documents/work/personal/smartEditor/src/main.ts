import { createSSRApp } from "vue"
import App from "./App.vue"

const app = createSSRApp(App)

export function createApp() {
  return {
    app
  }
}
