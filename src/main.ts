import { createApp } from 'vue'
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'
import App from './App.vue'
import './style.css'

// Register every community feature once for the whole app.
ModuleRegistry.registerModules([AllCommunityModule])

createApp(App).mount('#app')
