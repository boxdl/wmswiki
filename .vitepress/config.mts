import { defineConfig } from 'vitepress'

const nav = [
  {
    "text": "首页",
    "link": "/"
  },
  {
    "text": "副本",
    "link": "/maps/"
  },
  {
    "text": "故事线",
    "link": "/storyline"
  },
  {
    "text": "图鉴",
    "items": [
      {
        "text": "装备图鉴",
        "link": "/equipment"
      },
      {
        "text": "升级路线",
        "link": "/upgrade"
      },
      {
        "text": "套装志",
        "link": "/sets"
      },
      {
        "text": "怪物图鉴",
        "link": "/mobs"
      },
      {
        "text": "材料速查",
        "link": "/materials"
      },
      {
        "text": "BOSS 图鉴",
        "link": "/bosses"
      }
    ]
  },
  {
    "text": "资料",
    "items": [
      {
        "text": "冥界抽奖",
        "link": "/lottery"
      },
      {
        "text": "机制说明",
        "link": "/mechanics"
      },
      {
        "text": "常见问题",
        "link": "/faq"
      },
      {
        "text": "速通榜",
        "link": "/records"
      },
      {
        "text": "等级榜",
        "link": "/progress"
      }
    ]
  }
]
const sidebar = [
  {
    "text": "概览",
    "items": [
      {
        "text": "首页",
        "link": "/"
      },
      {
        "text": "副本图鉴",
        "link": "/maps/"
      },
      {
        "text": "十二层故事线",
        "link": "/storyline"
      },
      {
        "text": "装备图鉴",
        "link": "/equipment"
      },
      {
        "text": "升级路线",
        "link": "/upgrade"
      },
      {
        "text": "套装志",
        "link": "/sets"
      }
    ]
  },
  {
    "text": "资料",
    "items": [
      {
        "text": "怪物图鉴",
        "link": "/mobs"
      },
      {
        "text": "材料速查",
        "link": "/materials"
      },
      {
        "text": "BOSS 图鉴",
        "link": "/bosses"
      },
      {
        "text": "冥界抽奖",
        "link": "/lottery"
      },
      {
        "text": "机制说明",
        "link": "/mechanics"
      },
      {
        "text": "常见问题",
        "link": "/faq"
      }
    ]
  },
  {
    "text": "排行榜",
    "items": [
      {
        "text": "速通榜",
        "link": "/records"
      },
      {
        "text": "等级榜",
        "link": "/progress"
      }
    ]
  },
  {
    "text": "副本图鉴",
    "collapsed": false,
    "items": [
      {
        "text": "全部副本",
        "link": "/maps/"
      },
      {
        "text": "T0 · 序章 · 灰烬旷野",
        "link": "/maps/t0_ash"
      },
      {
        "text": "T0 · 序章 · 灰烬旷野 · 深处",
        "link": "/maps/t0_deep"
      },
      {
        "text": "T1 · 铁匠铺 · 熔岩矿洞",
        "link": "/maps/klc"
      },
      {
        "text": "T2 · 森林 · 翠影之森",
        "link": "/maps/t2_forest"
      },
      {
        "text": "T3 · 教堂 · 圣光回廊",
        "link": "/maps/t3_church"
      },
      {
        "text": "T4 · 暗影街 · 混沌裂隙",
        "link": "/maps/t4_shadow"
      },
      {
        "text": "T5 · 牧师塔 · 白烛镇",
        "link": "/maps/t5_priest"
      },
      {
        "text": "T6 · 镇长府 · 深渊回廊",
        "link": "/maps/t6_mayor"
      },
      {
        "text": "T7 · 骷髅王座 · 冥界之门",
        "link": "/maps/t7_skeletonking"
      },
      {
        "text": "T8 · 亡者之地 · 不朽王座",
        "link": "/maps/t8_undying"
      },
      {
        "text": "T9 · 神话前线 · 龙脊",
        "link": "/maps/t9_mythfront"
      },
      {
        "text": "T10 · 神域 · 诸神黄昏",
        "link": "/maps/t10_divine"
      },
      {
        "text": "T11 · 终末 · 虚渊王座",
        "link": "/maps/t11_endgame"
      }
    ]
  }
]

export default defineConfig({
  lang: 'zh-CN',
  title: 'WMS Wiki',
  description: 'WMS 26.3 剧情副本百科：副本概览、装备图鉴、升级路线、怪物与 BOSS 图鉴、掉落概率与排行榜',
  srcExclude: ['README.md'],
  head: [['link', { rel: 'icon', href: '/favicon.svg' }]],
  themeConfig: {
    nav,
    sidebar,
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一页', next: '下一页' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '菜单',
    darkModeSwitchLabel: '外观',
    lightModeSwitchTitle: '切换到浅色模式',
    darkModeSwitchTitle: '切换到深色模式',
    search: {
      provider: 'local',
      options: {
        translations: {
        "button": {
                "buttonText": "搜索文档",
                "buttonAriaLabel": "搜索文档"
        },
        "modal": {
                "displayDetails": "显示详细列表",
                "resetButtonTitle": "清除查询",
                "backButtonTitle": "关闭搜索",
                "noResultsText": "没有找到相关内容",
                "footer": {
                        "selectText": "选择",
                        "selectKeyAriaLabel": "回车",
                        "navigateText": "切换",
                        "navigateUpKeyAriaLabel": "上方向键",
                        "navigateDownKeyAriaLabel": "下方向键",
                        "closeText": "关闭",
                        "closeKeyAriaLabel": "退出键"
                }
        }
}
      }
    },
    notFound: {
      title: '页面不存在',
      quote: '这里没有你要找的内容',
      linkLabel: '返回首页',
      linkText: '返回首页'
    }
  }
})
