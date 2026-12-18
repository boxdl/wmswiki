<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { tipState, itemById, closeTip } from '../tooltip.js'
import { parseMc, segStyle } from '../mc-format.js'
import McIcon from './McIcon.vue'

const item = computed(() => (tipState.id ? itemById(tipState.id) : null))

const nameSegs = computed(() => (item.value ? parseMc(item.value.name) : []))

const loreLines = computed(() => {
  if (!item.value) return []
  return (item.value.lore || []).map((line) => ({ raw: line, segs: parseMc(line) }))
})

const tipStyle = computed(() => {
  if (typeof window === 'undefined') return {}
  const vw = window.innerWidth
  const vh = window.innerHeight
  const x = tipState.x
  const y = tipState.y
  const maxW = Math.min(390, vw - 16)
  const left = Math.max(8, Math.min(x + 16, vw - maxW - 8))
  const top = Math.max(8, Math.min(y + 16, Math.max(8, vh - 360)))
  return {
    left: left + 'px',
    top: top + 'px',
    width: maxW + 'px',
    maxHeight: Math.max(120, vh - top - 8) + 'px',
  }
})

function onDocClick(ev) {
  if (!tipState.pinned) return
  const t = ev.target
  if (t && t.closest && t.closest('.mc-tip, .mc-tip-trigger')) return
  closeTip()
}

function onKey(ev) {
  if (ev.key === 'Escape') closeTip()
}

onMounted(() => {
  document.addEventListener('click', onDocClick, true)
  document.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocClick, true)
  document.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div
    v-if="item"
    class="mc-tip"
    :class="{ 'is-pinned': tipState.pinned }"
    :style="tipStyle"
    role="tooltip"
    @click.stop
  >
    <button v-if="tipState.pinned" type="button" class="mc-tip-close" aria-label="关闭" @click="closeTip">×</button>
    <div class="mc-tip-head">
      <span class="mc-tip-icon"><McIcon :material="item.material" :id="item.id" /></span>
      <span class="mc-tip-name">
        <span v-for="(s, i) in nameSegs" :key="i" :style="segStyle(s)">{{ s.t }}</span>
      </span>
    </div>
    <div class="mc-tip-lore">
      <div v-for="(ln, i) in loreLines" :key="'l' + i" class="mc-tip-line">
        <template v-if="ln.raw"><span v-for="(s, j) in ln.segs" :key="j" :style="segStyle(s)">{{ s.t }}</span></template>
        <template v-else>&nbsp;</template>
      </div>
    </div>
    <div v-if="item.extras && item.extras.length" class="mc-tip-extra">
      <div v-for="(line, i) in item.extras" :key="'x' + i" class="mc-tip-extraline">{{ line }}</div>
    </div>
    <div v-if="tipState.pinned" class="mc-tip-foot">点击空白处或按 Esc 关闭</div>
  </div>
</template>
