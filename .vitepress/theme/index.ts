import DefaultTheme from 'vitepress/theme'
import './custom.css'
import EquipmentCodex from './components/EquipmentCodex.vue'
import UpgradeRoutes from './components/UpgradeRoutes.vue'
import McItem from './components/McItem.vue'
import McIcon from './components/McIcon.vue'
import DropGraph from './components/DropGraph.vue'
import DropLookup from './components/DropLookup.vue'
import MaterialCodex from './components/MaterialCodex.vue'
import StoryTimeline from './components/StoryTimeline.vue'

export default {
  extends: DefaultTheme,
  enhanceApp({ app }) {
    app.component('EquipmentCodex', EquipmentCodex)
    app.component('UpgradeRoutes', UpgradeRoutes)
    app.component('McItem', McItem)
    app.component('McIcon', McIcon)
    app.component('DropGraph', DropGraph)
    app.component('DropLookup', DropLookup)
    app.component('MaterialCodex', MaterialCodex)
    app.component('StoryTimeline', StoryTimeline)
  },
}
