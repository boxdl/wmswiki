<script setup>
import { computed } from 'vue'
import { wikiData } from '../wiki-data.js'
import { fmtMoney } from '../mc-format.js'
import McItem from './McItem.vue'
import McTooltipHost from './McTooltipHost.vue'

const tiers = computed(() => wikiData.tiers)
const newbie = computed(() => wikiData.newbie)
const special = computed(() => wikiData.special)
const skull = computed(() => wikiData.skull)

function matText(ing) {
  return ing.name + ' ×' + ing.amount
}
</script>

<template>
  <div class="upg">
    <nav class="upg-jump" aria-label="升级路线目录">
      <a href="#tier-forge">层级锻造 T0→T11</a>
      <a href="#newbie">新手与铁匠之刃</a>
      <a href="#special">特殊锻造</a>
      <a href="#skull">骷髅王双路线</a>
    </nav>

    <section id="tier-forge" class="upg-section">
      <h2>层级锻造主线 T0 → T11</h2>
      <p class="upg-intro">
        在熔炉工坊（<code>/forge</code>）使用锻造台打造本层装备。每层包含 4 件防具与 1 件武器；
        “套装总攻击”为四件防具与武器的攻击加成合计。解锁条件与副本菜单一致。
      </p>
      <div class="upg-tier-grid">
        <article v-for="t in tiers" :key="t.label" class="upg-card upg-tier-card">
          <header class="upg-card-head">
            <span class="tier-badge">{{ t.label }}</span>
            <span class="upg-set">{{ t.set }}</span>
            <a class="upg-map-link" :href="'/maps/' + t.map + '.html'">{{ t.mapName }} →</a>
          </header>
          <div class="upg-stat-row">
            <div class="upg-stat"><span>套装总攻击</span><strong>{{ t.totalAttack }}</strong></div>
            <div class="upg-stat"><span>套装护甲</span><strong>{{ t.totalArmor }}</strong></div>
            <div class="upg-stat"><span>套装韧性</span><strong>{{ t.totalToughness }}</strong></div>
          </div>
          <div class="upg-line"><span class="upg-label">解锁</span><span>{{ t.unlockText }}</span></div>
          <div class="upg-items">
            <McItem v-for="id in t.items" :key="id" :id="id" />
          </div>
          <div class="upg-forge-grid">
            <div><span>成功率</span><strong>{{ t.forge.chance }}%</strong></div>
            <div><span>加工费</span><strong>{{ fmtMoney(t.forge.fee) }} 金币</strong></div>
            <div><span>冷却</span><strong>{{ t.forge.cooldown }} 秒</strong></div>
            <div><span>经验</span><strong>+{{ t.forge.xp }}</strong></div>
            <div><span>锻造等级</span><strong>{{ t.forge.level > 0 ? ('Lv.' + t.forge.level) : '无额外限制' }}</strong></div>
            <div><span>失败产出</span><strong>{{ t.forge.fail.name }} ×{{ t.forge.fail.amount }}</strong></div>
          </div>
          <div class="upg-line upg-mats">
            <span class="upg-label">材料</span>
            <span class="upg-mat-list">
              <span v-for="(ing, i) in t.forge.ingredients" :key="i" class="upg-mat">
                <template v-if="ing.id"><McItem :id="ing.id" plain /> ×{{ ing.amount }}</template>
                <template v-else>{{ ing.name }} ×{{ ing.amount }}</template>
              </span>
            </span>
          </div>
        </article>
      </div>
    </section>

    <section id="newbie" class="upg-section">
      <h2>新手装备与铁匠之刃升级链</h2>
      <p class="upg-intro">
        新手区域与低阶怪物会掉落过渡装备；铁匠之刃可按四段路线升级，属性与升级材料以物品真实数据为准。
      </p>
      <div class="upg-chain">
        <div v-for="(step, idx) in newbie.chain" :key="step.id" class="upg-chain-step">
          <div class="upg-chain-head">
            <span class="upg-step-no">{{ idx + 1 }}</span>
            <span class="upg-step-label">{{ step.label }}</span>
          </div>
          <McItem :id="step.id" />
          <div v-if="step.mats && step.mats.length" class="upg-chain-mats">
            <span class="upg-label">升级消耗</span>
            <span v-for="(m, i) in step.mats" :key="i" class="upg-mat">
              <template v-if="m.id"><McItem :id="m.id" plain /> ×{{ m.amount }}</template>
              <template v-else>{{ m.name }} ×{{ m.amount }}</template>
            </span>
          </div>
          <div v-else class="upg-chain-source">{{ step.source }}</div>
        </div>
      </div>

      <div class="upg-newbie-grid">
        <div v-for="set in newbie.sets" :key="set.name" class="upg-card">
          <header class="upg-card-head">
            <span class="upg-set">{{ set.name }}</span>
          </header>
          <div class="upg-note">{{ set.note }}</div>
          <div class="upg-items">
            <McItem v-for="id in set.items" :key="id" :id="id" />
          </div>
        </div>
      </div>
    </section>

    <section id="special" class="upg-section">
      <h2>特殊锻造 · WMS 符文与幸运装备</h2>
      <p class="upg-intro">
        熔炉工坊中的三条特殊配方，失败会产出锻造废料，成品可回收。
      </p>
      <div class="upg-special-grid">
        <article v-for="s in special" :key="s.id" class="upg-card">
          <header class="upg-card-head">
            <span class="upg-set">{{ s.label }}</span>
          </header>
          <div class="upg-items"><McItem :id="s.id" /></div>
          <div class="upg-forge-grid">
            <div><span>成功率</span><strong>{{ s.recipe.chance }}%</strong></div>
            <div><span>加工费</span><strong>{{ fmtMoney(s.recipe.fee) }} 金币</strong></div>
            <div><span>需求等级</span><strong>Lv.{{ s.recipe.level }}</strong></div>
            <div><span>冷却</span><strong>{{ s.recipe.cooldown }} 秒</strong></div>
            <div><span>经验</span><strong>+{{ s.recipe.xp }}</strong></div>
            <div><span>失败产出</span><strong>{{ s.recipe.fail.name }} ×{{ s.recipe.fail.amount }}</strong></div>
          </div>
          <div class="upg-line upg-mats">
            <span class="upg-label">材料</span>
            <span class="upg-mat-list">
              <span v-for="(ing, i) in s.recipe.ingredients" :key="i" class="upg-mat">
                <template v-if="ing.id"><McItem :id="ing.id" plain /> ×{{ ing.amount }}</template>
                <template v-else>{{ ing.name }} ×{{ ing.amount }}</template>
              </span>
            </span>
          </div>
          <div v-if="s.recycle != null" class="upg-line"><span class="upg-label">回收价</span><span>{{ fmtMoney(s.recycle) }} 金币</span></div>
        </article>
      </div>
    </section>

    <section id="skull" class="upg-section">
      <h2>骷髅王套装双路线 · 亡灵壁垒 / 亡灵复仇</h2>
      <p class="upg-intro">
        骷髅王-李奥瑞克掉落对应部位的基础骷髅王装备与升级材料。每件装备可沿“亡灵壁垒”（防御）或“亡灵复仇”（攻击）路线升级到 I / II / III 级，
        两条路线共用同一套升级消耗。
      </p>

      <div class="upg-skull-grid">
        <article v-for="r in skull.routes" :key="r.key" class="upg-card upg-skull-card">
          <header class="upg-card-head">
            <span class="upg-set">{{ r.name }}</span>
            <span class="tag">{{ r.tag }}</span>
          </header>
          <p class="upg-note">{{ r.desc }}</p>
          <div v-for="lv in r.levels" :key="lv.level" class="upg-skull-level">
            <h3>{{ r.name }} {{ lv.level }} 级</h3>
            <div class="upg-table-wrap">
              <table class="upg-table">
                <thead>
                  <tr><th v-for="c in lv.cols" :key="c">{{ c }}</th></tr>
                </thead>
                <tbody>
                  <tr v-for="(row, ri) in lv.rows" :key="ri">
                    <td v-for="(cell, ci) in row" :key="ci">{{ cell }}</td>
                  </tr>
                  <tr class="upg-total-row">
                    <td v-for="(cell, ci) in lv.total" :key="ci">{{ cell }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="upg-items">
              <McItem v-for="id in lv.items" :key="id" :id="id" />
            </div>
          </div>
        </article>
      </div>

      <div class="upg-card upg-upgrade-box">
        <h3>升级消耗（单件，双路线共用）</h3>
        <div class="upg-table-wrap">
          <table class="upg-table">
            <thead>
              <tr><th>等级</th><th>单件消耗</th></tr>
            </thead>
            <tbody>
              <tr v-for="u in skull.upgradeSingle" :key="u.level">
                <td><strong>{{ u.level }} 级</strong></td>
                <td>{{ u.text }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="upg-note">单条路线全套（4 件）合计：{{ skull.upgradeTotal }}</p>
        <h3>材料来源</h3>
        <ul class="upg-mat-sources">
          <li v-for="m in skull.materials" :key="m.id">
            <McItem :id="m.id" plain />：{{ m.source }}
          </li>
        </ul>
        <p class="upg-note">
          升级材料与基底展示：<McItem id="骷髅王头" plain /> / <McItem id="骷髅王胸" plain /> /
          <McItem id="骷髅王腿" plain /> / <McItem id="骷髅王脚" plain />（对应部位基底），
          <McItem id="李奥瑞克的宝石" plain />、<McItem id="恐怖的骷髅头" plain />、
          <McItem id="混沌核心" plain />。
        </p>
      </div>
    </section>

    <McTooltipHost />
  </div>
</template>
