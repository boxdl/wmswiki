<script setup>
import { computed, ref } from 'vue'
import { wikiData } from '../wiki-data.js'

const query = ref('')
const catFilter = ref('全部')
const catOptions = ['全部', '材料', '装备', '原版']
const quickTerms = ['蜂王浆', '蜂巢精华', '骷髅王', '混沌核心', '雷罚结晶']

const allEdges = computed(() => {
  const rows = []
  for (const t of wikiData.mobs || []) {
    for (const m of t.mobs || []) {
      for (const d of m.drops || []) {
        rows.push({
          itemId: d.id,
          itemName: d.name,
          cat: d.cat,
          mobName: m.name,
          mobKind: m.kind,
          amount: d.amount,
          chance: Number(d.chance),
          pct: d.pct,
          tier: t.tier,
          tierLabel: t.label,
          map: t.map,
          mapName: t.mapName,
        })
      }
    }
  }
  rows.sort((a, b) => b.chance - a.chance || a.tier - b.tier || a.mobName.localeCompare(b.mobName, 'zh'))
  return rows
})

const filtered = computed(() => {
  const q = query.value.trim().toLowerCase()
  let rows = allEdges.value
  if (catFilter.value !== '全部') {
    rows = rows.filter((r) => r.cat === catFilter.value)
  }
  if (q) {
    rows = rows.filter((r) =>
      r.itemName.toLowerCase().includes(q) ||
      String(r.itemId).toLowerCase().includes(q) ||
      r.mobName.toLowerCase().includes(q) ||
      r.tierLabel.toLowerCase() === q ||
      r.mapName.toLowerCase().includes(q)
    )
  }
  return rows
})

const stats = computed(() => {
  const rows = filtered.value
  const items = new Set(rows.map((r) => r.itemId))
  const mobs = new Set(rows.map((r) => r.tierLabel + ':' + r.mobName))
  return { total: rows.length, items: items.size, mobs: mobs.size }
})

const shown = computed(() => filtered.value.slice(0, 240))
const truncated = computed(() => filtered.value.length > shown.value.length)

function setQuery(term) {
  query.value = term
}

function reset() {
  query.value = ''
  catFilter.value = '全部'
}

function pctClass(chance) {
  const n = Number(chance)
  if (n >= 0.9999) return 'c-guaranteed'
  if (n >= 0.1) return 'c-high'
  if (n >= 0.01) return 'c-mid'
  return 'c-low'
}
</script>

<template>
  <div class="dl-wrap">
    <div class="dl-toolbar">
      <input
        v-model="query"
        class="dl-search"
        type="search"
        placeholder="搜索掉落物 / 怪物 / 副本，例如：蜂王浆、采蜜者、T2…"
        aria-label="全层级掉落反查"
      />
      <div class="dg-chips" role="tablist" aria-label="掉落物类别">
        <button
          v-for="c in catOptions"
          :key="c"
          type="button"
          class="dg-chip dg-chip-sm"
          :class="{ active: catFilter === c }"
          @click="catFilter = c"
        >{{ c === '全部' ? '全部类别' : c }}</button>
      </div>
      <button type="button" class="dg-chip dg-chip-sm dg-reset" @click="reset">重置</button>
    </div>
    <div class="dl-quick">
      <span class="dl-quick-label">试查：</span>
      <button
        v-for="term in quickTerms"
        :key="term"
        type="button"
        class="dg-chip dg-chip-sm"
        @click="setQuery(term)"
      >{{ term }}</button>
    </div>
    <div class="dl-summary">
      共 <strong>{{ stats.total }}</strong> 条掉落记录 · <strong>{{ stats.items }}</strong> 种掉落物 · <strong>{{ stats.mobs }}</strong> 只怪物
      <span v-if="truncated">（当前显示前 {{ shown.length }} 条，缩小关键词可查看更精确结果）</span>
    </div>

    <div v-if="!shown.length" class="dg-empty">没有找到匹配的掉落记录，换个关键词试试（支持掉落物名、怪物名、副本名与 T0~T11）。</div>
    <div v-else class="dl-table-wrap">
      <table class="dl-table">
        <thead>
          <tr>
            <th>掉落物</th>
            <th>类别</th>
            <th>来源怪物</th>
            <th>层级 / 副本</th>
            <th>数量</th>
            <th>概率</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(r, i) in shown" :key="i">
            <td class="dl-item">{{ r.itemName }}</td>
            <td><span class="dl-cat">{{ r.cat }}</span></td>
            <td>
              <span class="dl-mob">{{ r.mobName }}</span>
              <span class="dg-ttag" :class="r.mobKind === 'BOSS' ? 'kind-boss' : (r.mobKind === '精英' ? 'kind-elite' : 'kind-small')">{{ r.mobKind }}</span>
            </td>
            <td class="dl-where">
              <a :href="'/maps/' + r.map + '.html'">{{ r.tierLabel }} · {{ r.mapName }}</a>
            </td>
            <td>×{{ r.amount }}</td>
            <td><span class="dg-tpct" :class="pctClass(r.chance)">{{ r.pct }}</span></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
