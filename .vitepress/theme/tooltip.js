import { reactive } from 'vue'
import { wikiData } from './wiki-data.js'

const byId = {}
for (const it of wikiData.equipment) byId[it.id] = it

export const tipState = reactive({
  id: null,
  pinned: false,
  x: 0,
  y: 0,
})

function setPos(ev) {
  if (ev && typeof ev.clientX === 'number') {
    tipState.x = ev.clientX
    tipState.y = ev.clientY
  } else if (typeof window !== 'undefined') {
    tipState.x = Math.round(window.innerWidth / 2)
    tipState.y = Math.round(window.innerHeight / 3)
  }
}

export function itemById(id) {
  return byId[id] || null
}

export function showTip(id, ev) {
  if (!byId[id]) return
  if (tipState.pinned) return
  setPos(ev)
  tipState.id = id
  tipState.pinned = false
}

export function moveTip(ev) {
  if (!tipState.pinned && tipState.id) setPos(ev)
}

export function hideTip() {
  if (tipState.pinned) return
  tipState.id = null
}

export function toggleTip(id, ev) {
  if (!byId[id]) return
  if (tipState.pinned && tipState.id === id) {
    closeTip()
    return
  }
  setPos(ev)
  tipState.id = id
  tipState.pinned = true
}

export function closeTip() {
  tipState.id = null
  tipState.pinned = false
}
