<script setup>
import { computed, ref } from 'vue'
import { wikiData } from '../wiki-data.js'
import { parseMc, segStyle } from '../mc-format.js'
import { showTip, moveTip, hideTip, toggleTip } from '../tooltip.js'
import McIcon from './McIcon.vue'
import McTooltipHost from './McTooltipHost.vue'

const GROUP_ORDER = ['T0','T1','T2','T3','T4','T5','T6','T7','T8','T9','T10','T11','新手装备','特殊锻造','骷髅王','材料']
const groups = ['全部', ...GROUP_ORDER]
const active = ref('全部')
const query = ref('')

const all = computed(() => wikiData.equipment)

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  return all.value.filter((it) => {
    if (active.value !== '全部' && it.group !== active.value) return false
    if (!q) return true
    return (it.search || '').toLowerCase().includes(q)
  })
})

const grouped = computed(() => {
  const out = []
  for (const g of GROUP_ORDER) {
    const items = filtered.value.filter((it) => it.group === g)
    if (items.length) out.push({ name: g, items })
  }
  return out
})

function nameSegs(it) {
  return parseMc(it.name)
}
function enter(id, ev) { showTip(id, ev) }
function move(ev) { moveTip(ev) }
function leave() { hideTip() }
function click(id, ev) { toggleTip(id, ev) }
</script>

<template>
  <div class="eq-codex">
    <div class="eq-toolbar">
      <input v-model="query" class="eq-search" type="search" placeholder="搜索名称、套装或属性…" aria-label="搜索装备" />
      <div class="eq-chips" role="tablist" aria-label="装备分类">
        <button
          v-for="g in groups"
          :key="g"
          type="button"
          class="eq-chip"
          :class="{ active: active === g }"
          @click="active = g"
        >{{ g }}</button>
      </div>
    </div>
    <p class="eq-hint">
      悬停查看 Minecraft 风格 Tooltip；点击卡片可固定，按 Esc 或点击空白关闭。当前显示 {{ filtered.length }} 件。
    </p>
    <div v-if="!filtered.length" class="eq-empty">没有找到匹配的装备。</div>
    <section v-for="grp in grouped" :key="grp.name" class="eq-group">
      <h2 class="eq-group-title">{{ grp.name }} <span class="eq-count">{{ grp.items.length }} 件</span></h2>
      <div class="eq-grid">
        <button
          v-for="it in grp.items"
          :key="it.id"
          type="button"
          class="eq-card mc-tip-trigger"
          @mouseenter="enter(it.id, $event)"
          @mousemove="move"
          @mouseleave="leave"
          @click="click(it.id, $event)"
          @keydown.enter.prevent="click(it.id, $event)"
          @keydown.space.prevent="click(it.id, $event)"
        >
          <span class="eq-icon"><McIcon :material="it.material" :id="it.id" /></span>
          <span class="eq-info">
            <span class="eq-name"><span v-for="(s, i) in nameSegs(it)" :key="i" :style="segStyle(s)">{{ s.t }}</span></span>
            <span class="eq-sub">{{ it.subtitle }}</span>
          </span>
        </button>
      </div>
    </section>
    <McTooltipHost />
  </div>
</template>
