<script setup>
import { computed, ref } from 'vue'
import { wikiData } from '../wiki-data.js'

const tiers = computed(() => wikiData.tierMaterials || [])
const tierFilter = ref('全部')
const query = ref('')

const tierOptions = computed(() => ['全部'].concat(tiers.value.map((t) => t.label)))

function pctClass(chance) {
  const n = Number(chance)
  if (n >= 0.9999) return 'c-guaranteed'
  if (n >= 0.1) return 'c-high'
  if (n >= 0.01) return 'c-mid'
  return 'c-low'
}

function materialMatches(m, q) {
  if (!q) return true
  const parts = [m.name, m.kind, m.flavor, m.source, m.refinedTarget || '']
  for (const d of m.drops || []) parts.push(d.mob, d.kind)
  for (const u of m.usedFor || []) parts.push(u)
  if (m.refine) {
    for (const ing of m.refine.ingredients || []) parts.push(ing.name)
  }
  return parts.join(' ').toLowerCase().includes(q)
}

const filteredTiers = computed(() => {
  const q = query.value.trim().toLowerCase()
  return tiers.value
    .filter((t) => tierFilter.value === '全部' || t.label === tierFilter.value)
    .map((t) => ({
      ...t,
      materials: (t.materials || []).filter((m) => materialMatches(m, q)),
    }))
    .filter((t) => t.materials.length)
})

const totalShown = computed(() => filteredTiers.value.reduce((n, t) => n + t.materials.length, 0))

function refineText(m) {
  if (!m.refine) return ''
  const ins = (m.refine.ingredients || []).map((i) => `${i.name} ×${i.amount}`).join(' + ')
  return `${ins} → ${m.refine.name} ×${m.refine.resultAmount}`
}

function reset() {
  tierFilter.value = '全部'
  query.value = ''
}
</script>

<template>
  <div class="mc-wrap">
    <div class="mc-toolbar">
      <div class="dg-chips" role="tablist" aria-label="选择层级">
        <button
          v-for="t in tierOptions"
          :key="t"
          type="button"
          class="dg-chip"
          :class="{ active: tierFilter === t }"
          @click="tierFilter = t"
        >{{ t }}</button>
      </div>
      <input
        v-model="query"
        class="dl-search"
        type="search"
        placeholder="搜索材料 / 怪物 / 装备，例如：蜂王浆、采蜜者、毒蜂…"
        aria-label="搜索材料"
      />
      <button type="button" class="dg-chip dg-chip-sm dg-reset" @click="reset">重置</button>
    </div>
    <div class="dl-summary">
      当前显示 <strong>{{ filteredTiers.length }}</strong> 个层级、<strong>{{ totalShown }}</strong> 个专属材料
      <span>（T2~T11 每层 5 个：3 原材料 + 1 精炼品 + 1 核心）</span>
    </div>

    <div v-if="!filteredTiers.length" class="dg-empty">没有匹配的材料，换个关键词试试。</div>

    <section v-for="t in filteredTiers" :key="t.label" :id="'t' + t.tier" class="mc-tier">
      <div class="mc-tier-head">
        <span class="tier-badge">{{ t.label }}</span>
        <a class="mc-map-link" :href="'/maps/' + t.map + '.html'">{{ t.mapName }}</a>
        <span class="mc-set-tag">{{ t.setName }}套装</span>
        <a class="mc-more-link" :href="'/mobs.html#t' + t.tier">本层掉落连线图 →</a>
      </div>
      <div class="mc-table-wrap">
        <table class="mc-table">
          <thead>
            <tr>
              <th>材料</th>
              <th>类型</th>
              <th>获取来源与概率</th>
              <th>精炼配方</th>
              <th>用于装备</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="m in t.materials" :key="m.id">
              <td class="mc-mat-cell">
                <div class="mc-mat-name">{{ m.name }}</div>
                <div class="mc-mat-flavor">{{ m.flavor }}</div>
              </td>
              <td><span class="mc-kind" :class="'mc-kind-' + m.kind">{{ m.kind }}</span></td>
              <td class="mc-source-cell">
                <template v-if="m.drops && m.drops.length">
                  <div v-for="(d, di) in m.drops" :key="di" class="mc-drop">
                    <span class="mc-drop-mob">{{ d.mob }}</span>
                    <span class="dg-ttag" :class="d.kind === 'BOSS' ? 'kind-boss' : (d.kind === '精英' ? 'kind-elite' : 'kind-small')">{{ d.kind }}</span>
                    <span class="dg-tpct" :class="pctClass(d.chance)">{{ d.pct }}</span>
                    <span class="mc-drop-amt">×{{ d.amount }}</span>
                  </div>
                </template>
                <div v-else-if="m.refine" class="mc-src-note">熔炉工坊精炼合成</div>
                <div v-else class="mc-src-note">{{ m.source || '—' }}</div>
              </td>
              <td class="mc-refine-cell">
                <template v-if="m.refine">
                  <div>{{ refineText(m) }}</div>
                  <div class="mc-refine-note">精炼损耗 20% · 精炼等级 Lv.{{ m.refine.level }}</div>
                </template>
                <template v-else-if="m.refinedTarget">用于精炼 {{ m.refinedTarget }}</template>
                <template v-else>—</template>
              </td>
              <td class="mc-used-cell">
                <template v-if="m.usedFor && m.usedFor.length">
                  <div class="mc-used-count">{{ m.usedFor.length }} 件 · {{ t.setName }}套装</div>
                  <div class="mc-used-list">{{ m.usedFor.join('、') }}</div>
                </template>
                <template v-else>—</template>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  </div>
</template>
