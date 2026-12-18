---
title: BOSS 图鉴
---

# 12 层 BOSS

包含生命、基础伤害、触发间隔与效果摘要。带 <span class="tag">通用</span> 标记的是 12 层统一追加的技能。

## T00 · 灰烬领主 {#T00}

- **生命**：1430
- **基础伤害**：7
- **所属副本**：[序章 · 灰烬旷野](/maps/t0_ash.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T00_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T00_Boss_技能 | ~onTimer:80 | 伤害 6、粒子、音效 |
| T00_Boss_火环_旧焰 | ~onTimer:200 | 粒子、伤害 4、点燃、音效 |
| T00_Boss_召唤 | ~onTimer:320 | 召唤 T00_灰烬矿工、粒子、音效 |
| T00_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T00_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 3、药水 SLOWNESS |
| T00_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 4、药水 POISON |
| T00_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T00_灰烬矿工、伤害 4、播报 |
| T00_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T00_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 2 |
| T00_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 3 |
| T00_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 3、药水 SLOWNESS |

## T01 · 熔炉之主 {#T01}

- **生命**：2580
- **基础伤害**：9.6
- **所属副本**：[铁匠铺 · 熔岩矿洞](/maps/klc.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T01_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T01_Boss_技能 | ~onTimer:200 | 伤害 4.8、粒子、药水 SLOWNESS |
| T01_Boss_技能 | ~onTimer:320 | 伤害 4.8、粒子、药水 SLOWNESS |
| T01_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T01_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 4、药水 SLOWNESS |
| T01_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 6、药水 POISON |
| T01_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T01_矿洞恶犬、伤害 6、播报 |
| T01_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T01_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 2 |
| T01_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 3 |
| T01_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 4、药水 SLOWNESS |

## T02 · 蜂巢女王 {#T02}

- **生命**：2820
- **基础伤害**：15
- **所属副本**：[森林 · 翠影之森](/maps/t2_forest.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T02_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T02_Boss_技能 | ~onTimer:150 | 伤害 12、粒子、药水 POISON、音效 |
| T02_Boss_毒雾 | ~onTimer:200 | 粒子、伤害 7、药水 POISON、音效 |
| T02_Boss_蜂潮 | ~onTimer:340 | 召唤 T02_毒蜂后、粒子、音效 |
| T02_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T02_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 7、药水 SLOWNESS |
| T02_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 9、药水 POISON |
| T02_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T02_森林蛛、伤害 8、播报 |
| T02_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T02_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 4 |
| T02_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 5 |
| T02_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 6、药水 SLOWNESS |

## T03 · 混沌魔导师 {#T03}

- **生命**：3600
- **基础伤害**：20.4
- **所属副本**：[教堂 · 圣光回廊](/maps/t3_church.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T03_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T03_Boss_技能 | ~onTimer:200 | 伤害 10.2、粒子、药水 SLOWNESS |
| T03_Boss_技能 | ~onTimer:320 | 伤害 10.2、粒子、药水 SLOWNESS |
| T03_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T03_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 9、药水 SLOWNESS |
| T03_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 12、药水 POISON |
| T03_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T03_圣光执事、伤害 12、播报 |
| T03_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T03_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 5 |
| T03_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 7 |
| T03_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 8、药水 SLOWNESS |

## T04 · 暗影领主 {#T04}

- **生命**：6000
- **基础伤害**：27.6
- **所属副本**：[暗影街 · 混沌裂隙](/maps/t4_shadow.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T04_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T04_Boss_技能 | ~onTimer:200 | 伤害 13.8、粒子、药水 SLOWNESS |
| T04_Boss_技能 | ~onTimer:320 | 伤害 13.8、粒子、药水 SLOWNESS |
| T04_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T04_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 12、药水 SLOWNESS |
| T04_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 17、药水 POISON |
| T04_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T04_暗影信徒、伤害 16、播报 |
| T04_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T04_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 7 |
| T04_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 10 |
| T04_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 11、药水 SLOWNESS |

## T05 · 牧师 {#T05}

- **生命**：9600
- **基础伤害**：36
- **所属副本**：[牧师塔 · 白烛镇](/maps/t5_priest.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T05_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T05_Boss_技能 | ~onTimer:200 | 伤害 18、粒子、药水 SLOWNESS |
| T05_Boss_技能 | ~onTimer:320 | 伤害 18、粒子、药水 SLOWNESS |
| T05_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T05_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 16、药水 SLOWNESS |
| T05_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 22、药水 POISON |
| T05_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T05_白烛信徒、伤害 22、播报 |
| T05_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T05_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 9 |
| T05_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 13 |
| T05_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 14、药水 SLOWNESS |

## T06 · 镇长 {#T06}

- **生命**：15000
- **基础伤害**：45.6
- **所属副本**：[镇长府 · 深渊回廊](/maps/t6_mayor.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T06_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T06_Boss_技能 | ~onTimer:200 | 伤害 22.8、粒子、药水 SLOWNESS |
| T06_Boss_技能 | ~onTimer:320 | 伤害 22.8、粒子、药水 SLOWNESS |
| T06_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T06_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 21、药水 SLOWNESS |
| T06_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 27、药水 POISON |
| T06_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T06_深渊守卫、伤害 28、播报 |
| T06_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T06_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 11 |
| T06_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 16 |
| T06_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 18、药水 SLOWNESS |

## T07 · 骷髅王 {#T07}

- **生命**：21500
- **基础伤害**：57.6
- **所属副本**：[骷髅王座 · 冥界之门](/maps/t7_skeletonking.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T07_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T07_Boss_技能 | ~onTimer:200 | 伤害 28.8、粒子、药水 SLOWNESS |
| T07_Boss_技能 | ~onTimer:320 | 伤害 28.8、粒子、药水 SLOWNESS |
| T07_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T07_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 26、药水 SLOWNESS |
| T07_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 35、药水 POISON |
| T07_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T07_骷髅小兵、伤害 34、播报 |
| T07_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T07_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 14 |
| T07_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 20 |
| T07_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 23、药水 SLOWNESS |

## T08 · 黑暗领主 {#T08}

- **生命**：28100
- **基础伤害**：72
- **所属副本**：[亡者之地 · 不朽王座](/maps/t8_undying.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T08_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T08_Boss_技能 | ~onTimer:200 | 伤害 36、粒子、药水 SLOWNESS |
| T08_Boss_技能 | ~onTimer:320 | 伤害 36、粒子、药水 SLOWNESS |
| T08_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T08_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 32、药水 SLOWNESS |
| T08_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 43、药水 POISON |
| T08_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T08_暗影克隆、伤害 44、播报 |
| T08_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T08_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 18 |
| T08_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 25 |
| T08_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 29、药水 SLOWNESS |

## T09 · 远古巨龙 {#T09}

- **生命**：36300
- **基础伤害**：88.8
- **所属副本**：[神话前线 · 龙脊](/maps/t9_mythfront.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T09_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T09_Boss_技能 | ~onTimer:200 | 伤害 44.4、粒子、药水 SLOWNESS |
| T09_Boss_技能 | ~onTimer:320 | 伤害 44.4、粒子、药水 SLOWNESS |
| T09_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T09_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 40、药水 SLOWNESS |
| T09_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 53、药水 POISON |
| T09_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T09_九尾幻影、伤害 54、播报 |
| T09_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T09_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 22 |
| T09_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 31 |
| T09_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 36、药水 SLOWNESS |

## T10 · 诸神黄昏 {#T10}

- **生命**：39800
- **基础伤害**：108
- **所属副本**：[神域 · 诸神黄昏](/maps/t10_divine.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T10_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T10_Boss_技能 | ~onTimer:200 | 伤害 54、粒子、药水 SLOWNESS |
| T10_Boss_技能 | ~onTimer:320 | 伤害 54、粒子、药水 SLOWNESS |
| T10_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T10_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 49、药水 SLOWNESS |
| T10_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 65、药水 POISON |
| T10_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T10_神域守卫、伤害 64、播报 |
| T10_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T10_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 27 |
| T10_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 38 |
| T10_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 43、药水 SLOWNESS |

## T11 · 虚渊之王 {#T11}

- **生命**：56900
- **基础伤害**：132
- **所属副本**：[终末 · 虚渊王座](/maps/t11_endgame.md)

| 技能 | 触发 | 效果摘要 |
| --- | --- | --- |
| T11_Boss_登场 | ~onSpawn | 大字幕、粒子、音效、播报 |
| T11_Boss_技能 | ~onTimer:200 | 伤害 66、粒子、药水 SLOWNESS |
| T11_Boss_技能 | ~onTimer:320 | 伤害 66、粒子、药水 SLOWNESS |
| T11_Boss_开场特效 <span class="tag">通用</span> | ~onSpawn | 粒子、音效、大字幕、播报 |
| T11_Boss_领域 <span class="tag">通用</span> | ~onTimer:120 | 粒子、音效、伤害 59、药水 SLOWNESS |
| T11_Boss_爆裂 <span class="tag">通用</span> | ~onTimer:210 | 大字幕、粒子、音效、伤害 79、药水 POISON |
| T11_Boss_终末 <span class="tag">通用</span> | ~onTimer:330 | 粒子、音效、召唤 T11_虚渊爪牙、伤害 80、播报 |
| T11_Boss_陨落 <span class="tag">通用</span> | ~onDeath | 粒子、音效、播报 |
| T11_Boss_黑雾 <span class="tag">通用</span> | ~onTimer:150 | 粒子、音效、药水 BLINDNESS、伤害 33 |
| T11_Boss_火环 <span class="tag">通用</span> | ~onTimer:250 | 粒子、音效、伤害 46 |
| T11_Boss_雷击 <span class="tag">通用</span> | ~onTimer:310 | 粒子、音效、伤害 53、药水 SLOWNESS |
