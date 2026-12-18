<script setup>
import { computed } from 'vue'
import { iconSvg } from '../icons.js'

const props = defineProps({
  material: { type: String, default: '' },
  id: { type: String, default: '' },
})

const svg = computed(() => iconSvg(props.material, props.id))
</script>

<template>
  <span class="mc-icon" v-html="svg" />
</template>
