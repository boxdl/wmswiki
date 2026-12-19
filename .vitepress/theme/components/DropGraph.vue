<script setup>
import { computed, onMounted, ref, watch } from 'vue'
import { wikiData } from '../wiki-data.js'

const props = defineProps({
  tier: { type: [String, Number], default: null },
})

function parseTier(v) {
  if (v === null || v === undefined || v === '') return null
  const m = String(v).match(/\d+/)
  return m ? parseInt(m[0], 10) : null
}

function pctText(chance) {
  const val = Number(chance) * 100
  if (!isFinite(val)) return String(chance)
  return val.toFixed(3).replace(/0+$/, '').replace(/\.$/, '') + '%'
}

function chanceClass(c) {
  const n = Number(c)
  if (n >= 0.9999) return 'c-guaranteed'
  if (n >= 0.1) return 'c-high'
  if (n >= 0.01) return 'c-mid'
  return 'c-low'
}

function strokeWidth(c) {
  const n = Number(c)
  if (n >= 0.9999) return 4.2
  if (n >= 0.1) return 3
  if (n >= 0.01) return 2.2
  return 1.6
}

function labelWidth(txt) {
  return Math.max(40, String(txt).length * 8 + 16)
}

function kindClass(kind) {
  if (kind === 'BOSS') return 'kind-boss'
  if (kind === '精英') return 'kind-elite'
  return 'kind-small'
}

const tiers = computed(() => wikiData.mobs || [])
const fixedTier = computed(() => parseTier(props.tier))
const activeTier = ref(fixedTier.value != null ? fixedTier.value : 0)
watch(fixedTier, (v) => { if (v != null) activeTier.value = v })

const kindFilter = ref('全部')
const catFilter = ref('全部')
const query = ref('')
const hoverKey = ref('')
const pinnedKey = ref('')
const viewMode = ref('graph')
const kindOptions = ['全部', '小怪', '精英', 'BOSS']
const catOptions = ['全部', '材料', '装备', '原版']

onMounted(() => {
  if (typeof window !== 'undefined' && window.matchMedia &&
      window.matchMedia('(max-width: 720px)').matches) {
    viewMode.value = 'table'
  }
})

const tierData = computed(() => {
  return tiers.value.find((t) => t.tier === activeTier.value) || tiers.value[0] || { mobs: [] }
})

function buildView(mobs) {
  const items = []
  const itemMap = {}
  for (const m of mobs) {
    for (const d of m.drops) {
      if (!itemMap[d.id]) {
        itemMap[d.id] = { id: d.id, name: d.name, cat: d.cat, maxChance: d.chance }
        items.push(itemMap[d.id])
      } else if (d.chance > itemMap[d.id].maxChance) {
        itemMap[d.id].maxChance = d.chance
      }
    }
  }
  items.sort((a, b) => b.maxChance - a.maxChance || a.name.localeCompare(b.name, 'zh'))
  const edges = []
  for (const m of mobs) {
    const n = m.drops.length
    m.drops.forEach((d, k) => {
      edges.push({
        mobKey: 'mob:' + m.idx,
        itemKey: 'item:' + d.id,
        mobName: m.name,
        mobKind: m.kind,
        itemId: d.id,
        amount: d.amount,
        chance: d.chance,
        pct: d.pct || pctText(d.chance),
        cat: d.cat,
        sourcePos: k,
        sourceCount: n,
      })
    })
  }
  return { mobs, items, edges }
}

const view = computed(() => {
  const td = tierData.value
  let mobs = (td.mobs || []).map((m, idx) => ({
    ...m,
    idx,
    drops: m.drops.map((d) => ({ ...d })),
  }))
  if (kindFilter.value !== '全部') {
    mobs = mobs.filter((m) => m.kind === kindFilter.value)
  }
  const q = query.value.trim().toLowerCase()
  const out = []
  for (const m of mobs) {
    const nameHit = q && m.name.toLowerCase().includes(q)
    let drops = m.drops
    if (q && !nameHit) {
      drops = drops.filter((d) => d.name.toLowerCase().includes(q) || String(d.id).toLowerCase().includes(q))
    }
    if (catFilter.value !== '全部') {
      drops = drops.filter((d) => d.cat === catFilter.value)
    }
    if ((q && !nameHit && !drops.length) || (catFilter.value !== '全部' && !drops.length)) {
      continue
    }
    out.push({ ...m, drops })
  }
  return buildView(out)
})

const geometry = computed(() => {
  const v = view.value
  const MON_ROW = 66
  const MON_H = 46
  const MON_W = 218
  const LEFT_X = 8
  const ITEM_ROW = 32
  const ITEM_H = 26
  const ITEM_W = 420
  const RIGHT_X = 594
  const W = 1024
  const TOP = 34
  const mobNodes = v.mobs.map((m, i) => ({
    key: 'mob:' + m.idx,
    x: LEFT_X,
    y: TOP + i * MON_ROW,
    w: MON_W,
    h: MON_H,
    ...m,
  }))
  const itemNodes = v.items.map((it, i) => ({
    key: 'item:' + it.id,
    x: RIGHT_X,
    y: TOP + i * ITEM_ROW,
    w: ITEM_W,
    h: ITEM_H,
    maxPct: pctText(it.maxChance),
    ...it,
  }))
  const mobPos = {}
  mobNodes.forEach((n) => { mobPos[n.key] = n })
  const itemPos = {}
  itemNodes.forEach((n) => { itemPos[n.key] = n })
  const edges = v.edges.map((e) => {
    const mn = mobPos[e.mobKey]
    const it = itemPos[e.itemKey]
    if (!mn || !it) return null
    const spread = e.sourceCount > 1 ? (e.sourcePos / (e.sourceCount - 1) - 0.5) * 24 : 0
    const x1 = mn.x + mn.w
    const y1 = mn.y + mn.h / 2 + spread
    const x2 = it.x
    const y2 = it.y + it.h / 2
    const dx = (x2 - x1) * 0.5
    const d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${(x1 + dx).toFixed(1)} ${y1.toFixed(1)}, ${(x2 - dx).toFixed(1)} ${y2.toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`
    const isBoss = mn.kind === 'BOSS'
    return {
      ...e,
      d,
      lx: x1 + (x2 - x1) * 0.52,
      ly: y1 + (y2 - y1) * 0.52,
      cls: chanceClass(e.chance),
      isBoss,
      sw: strokeWidth(e.chance) + (isBoss ? 0.9 : 0),
    }
  }).filter(Boolean)
  const height = Math.max(TOP + mobNodes.length * MON_ROW, TOP + itemNodes.length * ITEM_ROW) + 14
  return { W, TOP, height, mobNodes, itemNodes, edges, LEFT_X, RIGHT_X, MON_W, MON_H, ITEM_W, ITEM_H }
})

watch([kindFilter, catFilter, query, activeTier], () => {
  pinnedKey.value = ''
  hoverKey.value = ''
})

const activeKey = computed(() => hoverKey.value || pinnedKey.value)

const activeNeighbors = computed(() => {
  const a = activeKey.value
  const set = new Set()
  if (!a) return set
  set.add(a)
  for (const e of geometry.value.edges) {
    if (e.mobKey === a) set.add(e.itemKey)
    if (e.itemKey === a) set.add(e.mobKey)
  }
  return set
})

function isEdgeActive(e) {
  const a = activeKey.value
  return !!a && (e.mobKey === a || e.itemKey === a)
}

const activeInfo = computed(() => {
  const a = activeKey.value
  if (!a) return null
  if (a.startsWith('mob:')) {
    const mob = view.value.mobs.find((m) => 'mob:' + m.idx === a)
    if (!mob) return null
    const rows = mob.drops.slice().sort((x, y) => y.chance - x.chance).map((d) => ({
      left: d.name + ' ×' + d.amount,
      pct: d.pct || pctText(d.chance),
      chance: Number(d.chance),
      cls: chanceClass(d.chance),
    }))
    return {
      type: 'mob',
      title: mob.name,
      tag: mob.kind,
      sub: `生命 ${mob.hp} · 伤害 ${mob.dmg} · 护甲 ${mob.armor} · 掉落 ${rows.length} 种`,
      rows,
    }
  }
  const id = a.slice(5)
  const item = view.value.items.find((it) => it.id === id)
  const rows = view.value.edges.filter((e) => e.itemId === id).map((e) => ({
    left: e.mobName,
    pct: e.pct,
    chance: Number(e.chance),
    cls: chanceClass(e.chance),
  })).sort((x, y) => y.chance - x.chance)
  return {
    type: 'item',
    title: item ? item.name : id,
    tag: item ? item.cat : '',
    sub: `最高概率 ${item ? pctText(item.maxChance) : '—'} · ${rows.length} 只怪掉落`,
    rows,
  }
})

function enterNode(key) { hoverKey.value = key }
function leaveNode() { hoverKey.value = '' }
function clickNode(key) { pinnedKey.value = pinnedKey.value === key ? '' : key }
function clearActive() { pinnedKey.value = ''; hoverKey.value = '' }
function selectTier(t) {
  activeTier.value = t
  pinnedKey.value = ''
  hoverKey.value = ''
  query.value = ''
  kindFilter.value = '全部'
  catFilter.value = '全部'
}

function onlyBoss() {
  kindFilter.value = 'BOSS'
  catFilter.value = '全部'
  query.value = ''
}

function onlyMaterials() {
  kindFilter.value = '全部'
  catFilter.value = '材料'
  query.value = ''
}

function resetFilters() {
  kindFilter.value = '全部'
  catFilter.value = '全部'
  query.value = ''
  pinnedKey.value = ''
  hoverKey.value = ''
}
</script>

<template>
  <div class="dg-wrap" :class="'dg-mode-' + viewMode">
    <div class="dg-toolbar">
      <div v-if="fixedTier == null" class="dg-chips" role="tablist" aria-label="选择层级">
        <button
          v-for="t in tiers"
          :key="t.tier"
          type="button"
          class="dg-chip"
          :class="{ active: activeTier === t.tier }"
          @click="selectTier(t.tier)"
        >{{ t.label }}</button>
      </div>
      <div v-else class="dg-fixed-label">
        <span class="dg-chip active">{{ tierData.label }}</span>
        <span>{{ tierData.mapName }}</span>
      </div>
      <div class="dg-controls">
        <div class="dg-chips" role="tablist" aria-label="选择怪物类别">
          <button
            v-for="k in kindOptions"
            :key="k"
            type="button"
            class="dg-chip"
            :class="{ active: kindFilter === k }"
            @click="kindFilter = k"
          >{{ k }}</button>
        </div>
        <input
          v-model="query"
          class="dg-search"
          type="search"
          placeholder="搜索怪物 / 掉落物…"
          aria-label="搜索怪物或掉落物"
        />
        <div class="dg-views" role="tablist" aria-label="切换显示方式">
          <button
            type="button"
            class="dg-chip"
            :class="{ active: viewMode === 'graph' }"
            @click="viewMode = 'graph'"
          >连线图</button>
          <button
            type="button"
            class="dg-chip"
            :class="{ active: viewMode === 'table' }"
            @click="viewMode = 'table'"
          >表格</button>
        </div>
      </div>
    </div>

    <div class="dg-quick">
      <div class="dg-chips" role="tablist" aria-label="筛选掉落类别">
        <button
          v-for="c in catOptions"
          :key="c"
          type="button"
          class="dg-chip dg-chip-sm"
          :class="{ active: catFilter === c }"
          @click="catFilter = c"
        >{{ c === '全部' ? '全部掉落' : c }}</button>
      </div>
      <div class="dg-quick-actions">
        <button type="button" class="dg-chip dg-chip-sm" :class="{ active: kindFilter === 'BOSS' }" @click="onlyBoss">只看 BOSS</button>
        <button type="button" class="dg-chip dg-chip-sm" :class="{ active: catFilter === '材料' }" @click="onlyMaterials">只看材料</button>
        <button type="button" class="dg-chip dg-chip-sm dg-reset" @click="resetFilters">重置筛选</button>
        <a v-if="fixedTier == null" class="dg-link" href="#drop-lookup">全层级反查 ↓</a>
      </div>
    </div>

    <div class="dg-legend">
      <span><i class="dg-dot c-guaranteed"></i>必掉 100%</span>
      <span><i class="dg-dot c-high"></i>≥ 10%</span>
      <span><i class="dg-dot c-mid"></i>1% ~ 10%</span>
      <span><i class="dg-dot c-low"></i>&lt; 1%</span>
      <span class="dg-legend-note">线越粗表示掉率越高 · BOSS 连线加粗 · 悬停或点击节点高亮</span>
    </div>

    <div v-if="!view.mobs.length" class="dg-empty">没有匹配的怪物或掉落物。</div>

    <template v-else-if="viewMode === 'table'">
      <div class="dg-table-wrap">
        <table class="dg-table">
          <thead>
            <tr><th>怪物</th><th>掉落物</th><th>数量</th><th>概率</th></tr>
          </thead>
          <tbody v-for="m in view.mobs" :key="m.idx" class="dg-tbody">
            <tr class="dg-tgroup">
              <td colspan="4">
                <strong>{{ m.name }}</strong>
                <span class="dg-ttag" :class="kindClass(m.kind)">{{ m.kind }}</span>
                <span class="dg-tstats">生命 {{ m.hp }} · 伤害 {{ m.dmg }} · 护甲 {{ m.armor }}</span>
              </td>
            </tr>
            <tr v-for="(d, di) in m.drops" :key="di">
              <td class="dg-tmon">{{ m.name }}</td>
              <td>{{ d.name }} <span class="dg-tcat">{{ d.cat }}</span></td>
              <td>×{{ d.amount }}</td>
              <td><span class="dg-tpct" :class="chanceClass(d.chance)">{{ d.pct || pctText(d.chance) }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </template>

    <template v-else>
      <div class="dg-scroll">
        <svg
          class="dg-svg"
          :viewBox="`0 0 ${geometry.W} ${geometry.height}`"
          role="img"
          aria-label="怪物掉落连线图"
        >
          <rect
            class="dg-bg"
            x="0"
            y="0"
            :width="geometry.W"
            :height="geometry.height"
            @click="clearActive"
          />
          <text class="dg-col-title" :x="geometry.LEFT_X + 4" y="18">怪物</text>
          <text class="dg-col-title" :x="geometry.RIGHT_X + 4" y="18">掉落物（{{ view.items.length }} 种）</text>

          <path
            v-for="(e, i) in geometry.edges"
            :key="'edge' + i"
            :d="e.d"
            class="dg-edge"
            :class="[e.cls, { active: isEdgeActive(e), dim: !!activeKey && !isEdgeActive(e), 'edge-boss': e.isBoss }]"
            :stroke-width="e.sw"
            fill="none"
          />

          <g
            v-for="e in geometry.edges"
            v-show="isEdgeActive(e)"
            :key="'lbl' + e.mobKey + e.itemKey"
            class="dg-edge-label"
            :transform="`translate(${e.lx}, ${e.ly})`"
          >
            <rect
              :x="-labelWidth(e.pct) / 2"
              y="-9"
              :width="labelWidth(e.pct)"
              height="18"
              rx="9"
              class="dg-label-bg"
            />
            <text x="0" y="3.5" text-anchor="middle" class="dg-label-text">{{ e.pct }}</text>
          </g>

          <g
            v-for="n in geometry.mobNodes"
            :key="n.key"
            class="dg-node dg-mob"
            :class="[kindClass(n.kind), { active: activeKey === n.key, dim: !!activeKey && !activeNeighbors.has(n.key) }]"
            @mouseenter="enterNode(n.key)"
            @mouseleave="leaveNode"
            @click="clickNode(n.key)"
          >
            <rect :x="n.x" :y="n.y" :width="n.w" :height="n.h" rx="9" class="dg-box" />
            <rect :x="n.x" :y="n.y + 8" width="4" :height="n.h - 16" rx="2" class="dg-kind-bar" />
            <text :x="n.x + 14" :y="n.y + 18" class="dg-mob-name">{{ n.name }}</text>
            <text :x="n.x + n.w - 10" :y="n.y + 18" text-anchor="end" class="dg-kind-text">{{ n.kind }}</text>
            <text :x="n.x + 14" :y="n.y + 36" class="dg-mob-stats">生命 {{ n.hp }} · 伤害 {{ n.dmg }} · 护甲 {{ n.armor }}</text>
          </g>

          <g
            v-for="n in geometry.itemNodes"
            :key="n.key"
            class="dg-node dg-item"
            :class="{ active: activeKey === n.key, dim: !!activeKey && !activeNeighbors.has(n.key) }"
            @mouseenter="enterNode(n.key)"
            @mouseleave="leaveNode"
            @click="clickNode(n.key)"
          >
            <rect :x="n.x" :y="n.y" :width="n.w" :height="n.h" rx="8" class="dg-box" />
            <text :x="n.x + 12" :y="n.y + 17" class="dg-item-name">{{ n.name }}</text>
            <text :x="n.x + n.w - 10" :y="n.y + 17" text-anchor="end" class="dg-item-meta">{{ n.cat }} · 最高 {{ n.maxPct }}</text>
          </g>
        </svg>
      </div>

      <div class="dg-detail" :class="{ empty: !activeInfo }">
        <template v-if="activeInfo">
          <div class="dg-detail-head">
            <span class="dg-detail-type">{{ activeInfo.type === 'mob' ? '怪物' : '掉落物' }}</span>
            <strong>{{ activeInfo.title }}</strong>
            <span class="dg-detail-tag">{{ activeInfo.tag }}</span>
            <span class="dg-detail-sub">{{ activeInfo.sub }}</span>
          </div>
          <div class="dg-detail-rows">
            <div v-for="(r, i) in activeInfo.rows" :key="i" class="dg-detail-row">
              <span class="dg-detail-left">{{ r.left }}</span>
              <span class="dg-detail-bar">
                <i
                  :class="r.cls"
                  :style="{ width: (r.chance > 0 ? Math.max(5, Math.min(100, r.chance * 100)) : 5) + '%' }"
                ></i>
              </span>
              <span class="dg-detail-pct">{{ r.pct }}</span>
            </div>
          </div>
        </template>
        <template v-else>
          <span class="dg-detail-hint">👆 悬停或点击任意怪物 / 掉落物节点：高亮连线并查看每次掉落的概率；再次点击节点或点击空白处取消锁定。</span>
        </template>
      </div>
    </template>
  </div>
</template>
