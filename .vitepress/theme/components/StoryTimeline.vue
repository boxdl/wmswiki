<script setup>
import { computed } from 'vue'
import { wikiData } from '../wiki-data.js'

const nodes = computed(() => wikiData.storyline || [])
</script>

<template>
  <div class="tl-wrap">
    <div class="tl-item" v-for="(n, i) in nodes" :key="n.id" :class="{ 'tl-prologue': n.isPrologue }">
      <div class="tl-rail">
        <span class="tl-index">{{ String(i + 1).padStart(2, '0') }}</span>
        <span class="tl-dot" :class="'tl-dot-' + n.tierNum"></span>
      </div>
      <div class="tl-card">
        <div class="tl-head">
          <span class="tier-badge">{{ n.tier }}</span>
          <a class="tl-title" :href="'/maps/' + n.id + '.html'">{{ n.name }}</a>
          <span class="tl-theme">{{ n.theme }}</span>
        </div>
        <div class="tl-tagline">「{{ n.tagline }}」</div>
        <p class="tl-excerpt">{{ n.excerpt }}</p>
        <div class="tl-meta">
          <span v-if="n.boss">本层 BOSS：{{ n.boss }}</span>
          <span v-if="n.par">S 基准 {{ n.par }} 秒</span>
          <span>入场 Lv.{{ n.level }}</span>
          <a class="tl-link" :href="'/maps/' + n.id + '.html'">查看副本 →</a>
        </div>
      </div>
    </div>
  </div>
</template>
