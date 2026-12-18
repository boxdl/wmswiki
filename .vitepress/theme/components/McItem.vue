<script setup>
import { computed } from 'vue'
import { itemById, showTip, moveTip, hideTip, toggleTip } from '../tooltip.js'
import { parseMc, segStyle } from '../mc-format.js'
import McIcon from './McIcon.vue'

const props = defineProps({
  id: { type: String, required: true },
  plain: { type: Boolean, default: false },
})

const item = computed(() => itemById(props.id))
const nameSegs = computed(() => (item.value ? parseMc(item.value.name) : []))

function enter(ev) {
  if (item.value) showTip(item.value.id, ev)
}
function move(ev) {
  moveTip(ev)
}
function leave() {
  hideTip()
}
function click(ev) {
  if (item.value) toggleTip(item.value.id, ev)
}
</script>

<template>
  <button
    v-if="item"
    type="button"
    class="mc-item mc-tip-trigger"
    :class="{ 'is-plain': plain }"
    @mouseenter="enter"
    @mousemove="move"
    @mouseleave="leave"
    @click="click"
    @keydown.enter.prevent="click"
    @keydown.space.prevent="click"
  >
    <span v-if="!plain" class="mc-item-icon"><McIcon :material="item.material" :id="item.id" /></span>
    <span class="mc-item-name">
      <span v-for="(s, i) in nameSegs" :key="i" :style="segStyle(s)">{{ s.t }}</span>
    </span>
  </button>
  <span v-else class="mc-item-missing">{{ id }}</span>
</template>
