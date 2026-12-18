const COLORS = {
  '0': '#000000', '1': '#0000AA', '2': '#00AA00', '3': '#00AAAA',
  '4': '#AA0000', '5': '#AA00AA', '6': '#FFAA00', '7': '#AAAAAA',
  '8': '#555555', '9': '#5555FF', 'a': '#55FF55', 'b': '#55FFFF',
  'c': '#FF5555', 'd': '#FF55FF', 'e': '#FFFF55', 'f': '#FFFFFF',
}

export function parseMc(text) {
  const out = []
  let st = { color: null, bold: false, italic: false, underline: false, strike: false }
  let buf = ''
  const flush = () => {
    if (buf) {
      out.push({ t: buf, ...st })
      buf = ''
    }
  }
  const s = String(text == null ? '' : text)
  for (let i = 0; i < s.length; i++) {
    const ch = s[i]
    if ((ch === '&' || ch === '\u00a7') && i + 1 < s.length) {
      const c = s[i + 1].toLowerCase()
      if (/[0-9a-fk-or]/.test(c)) {
        i++
        flush()
        if (COLORS[c]) {
          st = { ...st, color: COLORS[c] }
        } else if (c === 'l') {
          st = { ...st, bold: true }
        } else if (c === 'o') {
          st = { ...st, italic: true }
        } else if (c === 'n') {
          st = { ...st, underline: true }
        } else if (c === 'm') {
          st = { ...st, strike: true }
        } else if (c === 'r') {
          st = { color: null, bold: false, italic: false, underline: false, strike: false }
        }
        continue
      }
    }
    buf += ch
  }
  flush()
  return out
}

export function plainMc(text) {
  return parseMc(text).map((x) => x.t).join('')
}

export function segStyle(seg) {
  const deco = []
  if (seg.underline) deco.push('underline')
  if (seg.strike) deco.push('line-through')
  return {
    color: seg.color || undefined,
    fontWeight: seg.bold ? 700 : undefined,
    fontStyle: seg.italic ? 'italic' : undefined,
    textDecoration: deco.length ? deco.join(' ') : undefined,
  }
}

export function fmtMoney(v) {
  if (v == null || v === '') return '—'
  const n = Number(v)
  if (!Number.isFinite(n)) return String(v)
  const s = Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10)
  const parts = s.split('.')
  parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return parts.join('.')
}
