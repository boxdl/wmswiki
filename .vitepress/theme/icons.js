const P = {
  stone: { m: '#a8a8a8', d: '#6f6f6f', l: '#d8d8d8', dd: '#464646', acc: '#8a8a8a', glow: '#ffffff' },
  leather: { m: '#a87445', d: '#724a26', l: '#d1a271', dd: '#452b15', acc: '#c99562', glow: '#ffe3b8' },
  iron: { m: '#d4d8dd', d: '#8b929b', l: '#f6f8fa', dd: '#50565e', acc: '#aeb5be', glow: '#ffffff' },
  chain: { m: '#b9bec6', d: '#727983', l: '#e3e7ec', dd: '#454b54', acc: '#969da7', glow: '#ffffff' },
  gold: { m: '#f4cf35', d: '#b8860b', l: '#fff08a', dd: '#6d5008', acc: '#d9a520', glow: '#fffbd0' },
  diamond: { m: '#59dce0', d: '#1f98a3', l: '#c8ffff', dd: '#0c4f57', acc: '#39bfc8', glow: '#e8ffff' },
  netherite: { m: '#544157', d: '#2b1f2f', l: '#8a718f', dd: '#150e17', acc: '#3b2c3f', glow: '#cbb4d0' },
  bone: { m: '#e9e3d1', d: '#a79f88', l: '#ffffff', dd: '#5c5647', acc: '#cbc3ac', glow: '#fffbe8' },
  wood: { m: '#986332', d: '#5d3b19', l: '#c9955f', dd: '#31200c', acc: '#7a4c24', glow: '#e4bb8b' },
  paper: { m: '#e5dfcb', d: '#b3ab93', l: '#fffdf2', dd: '#625b4a', acc: '#cfc7af', glow: '#ffffff' },
  purple: { m: '#b765e8', d: '#6d2ca3', l: '#efc4ff', dd: '#35115a', acc: '#9142c7', glow: '#ffffff' },
  orange: { m: '#f08a24', d: '#a45010', l: '#ffd07a', dd: '#5c2b06', acc: '#cf6a16', glow: '#fff0c2' },
  red: { m: '#d94a4a', d: '#8c2020', l: '#ff9d9d', dd: '#4b0e0e', acc: '#b63232', glow: '#ffe0e0' },
  cyan: { m: '#6adbd3', d: '#288f8d', l: '#d6fffb', dd: '#0c4547', acc: '#45b9b5', glow: '#f0fffe' },
  amethyst: { m: '#b78cff', d: '#6e3dc4', l: '#eadcff', dd: '#32165f', acc: '#9366df', glow: '#ffffff' },
  flint: { m: '#77787d', d: '#45464b', l: '#b4b6bd', dd: '#222327', acc: '#5c5d62', glow: '#e5e6ea' },
  feather: { m: '#eef0f3', d: '#aeb4bf', l: '#ffffff', dd: '#5c626c', acc: '#cdd2da', glow: '#ffffff' },
  ember: { m: '#f05c5c', d: '#9c2626', l: '#ffb3b3', dd: '#501010', acc: '#c93e3e', glow: '#ffe5e5' },
}

function paletteFor(m, id) {
  if (id.includes('符文护甲')) return P.gold
  if (id.includes('符文') || id.includes('李奥瑞克')) return P.diamond
  if (id.includes('幸运')) return P.gold
  if (id.includes('龙血')) return P.red
  if (id.includes('虚渊结晶')) return P.purple
  if (id.includes('混沌核心')) return P.purple
  if (id.includes('骷髅头')) return P.bone
  if (m.startsWith('NETHERITE')) return P.netherite
  if (m.startsWith('DIAMOND')) return P.diamond
  if (m.startsWith('GOLDEN') || m === 'GOLD_INGOT') return P.gold
  if (m.startsWith('IRON')) return P.iron
  if (m.startsWith('CHAINMAIL')) return P.chain
  if (m.startsWith('LEATHER')) return P.leather
  if (m === 'GOLD_NUGGET') return P.orange
  if (m === 'MAGMA_CREAM') return P.orange
  if (m === 'GHAST_TEAR') return P.red
  if (m === 'NETHER_STAR') return P.purple
  if (m === 'PRISMARINE_SHARD') return P.cyan
  if (m === 'AMETHYST_SHARD') return P.amethyst
  if (m === 'FLINT') return P.flint
  if (m === 'FEATHER') return P.feather
  if (m === 'PAPER') return P.paper
  if (m === 'STICK') return P.wood
  if (m === 'SKELETON_SKULL' || m === 'BONE') return P.bone
  if (m === 'GUNPOWDER') return P.flint
  if (m === 'BLAZE_ROD') return P.orange
  if (m === 'EMERALD') return { ...P.diamond, m: '#33d17a', d: '#118a4a', l: '#b6ffd6', dd: '#06432a' }
  return P.stone
}

function shapeFor(m, id) {
  if (m.endsWith('_SWORD') || m === 'SWORD') return 'sword'
  if (m.includes('HELMET')) return 'helmet'
  if (m.includes('CHESTPLATE')) return 'chest'
  if (m.includes('LEGGINGS')) return 'leggings'
  if (m.includes('BOOTS')) return 'boots'
  if (m === 'GOLD_NUGGET') return 'nugget'
  if (m === 'MAGMA_CREAM') return 'blob'
  if (m === 'GHAST_TEAR') return 'tear'
  if (m === 'NETHER_STAR') return 'star'
  if (m === 'DIAMOND') return 'gem'
  if (m === 'EMERALD') return 'gem'
  if (m === 'SKELETON_SKULL' || m === 'BONE') return 'skull'
  if (m === 'FEATHER') return 'feather'
  if (m === 'PAPER') return 'paper'
  if (m === 'STICK') return 'stick'
  if (m === 'BLAZE_ROD') return 'rod'
  if (m.endsWith('_INGOT')) return 'ingot'
  if (m === 'NETHER_BRICK') return 'brick'
  if (m.endsWith('_SHARD') || m === 'FLINT' || m === 'GUNPOWDER') return 'shard'
  return 'gem'
}

const SHAPES = {
  sword: [
    [6, 1, 4, 10, 'dd'], [7, 1, 2, 9, 'm'], [7, 1, 1, 8, 'l'], [8, 3, 1, 7, 'd'],
    [4, 10, 8, 2, 'dd'], [5, 10, 6, 1, 'acc'],
    [6, 12, 4, 4, 'dd'], [7, 12, 2, 4, 'wood'], [7, 12, 1, 3, 'l'],
    [6, 14, 4, 2, 'm'], [7, 14, 2, 1, 'l'],
  ],
  helmet: [
    [5, 2, 6, 1, 'dd'], [4, 3, 8, 1, 'dd'], [3, 4, 10, 2, 'dd'], [2, 6, 12, 5, 'dd'],
    [3, 11, 10, 2, 'dd'], [5, 13, 6, 1, 'dd'],
    [5, 3, 6, 1, 'm'], [4, 4, 8, 2, 'm'], [3, 6, 10, 4, 'm'], [4, 10, 8, 2, 'm'], [5, 12, 6, 1, 'm'],
    [5, 3, 4, 1, 'l'], [4, 4, 3, 2, 'l'], [3, 6, 2, 3, 'l'],
    [4, 7, 2, 3, 'dd'], [10, 7, 2, 3, 'dd'], [7, 7, 2, 5, 'm'], [7, 7, 1, 4, 'l'],
    [4, 11, 2, 1, 'd'], [10, 11, 2, 1, 'd'],
  ],
  chest: [
    [5, 2, 6, 2, 'dd'], [3, 3, 3, 3, 'dd'], [10, 3, 3, 3, 'dd'], [2, 5, 12, 3, 'dd'],
    [4, 8, 8, 6, 'dd'],
    [5, 3, 6, 1, 'm'], [3, 4, 3, 2, 'm'], [10, 4, 3, 2, 'm'], [2, 5, 12, 2, 'm'],
    [4, 7, 8, 6, 'm'],
    [5, 3, 3, 1, 'l'], [3, 4, 1, 2, 'l'], [4, 7, 1, 4, 'l'], [4, 12, 8, 1, 'd'],
    [6, 2, 4, 2, 'dd'], [4, 10, 8, 1, 'd'], [4, 11, 8, 1, 'm'],
  ],
  leggings: [
    [4, 2, 8, 2, 'dd'], [4, 4, 4, 10, 'dd'], [8, 4, 4, 10, 'dd'],
    [5, 3, 6, 1, 'm'], [5, 4, 2, 10, 'm'], [9, 4, 2, 10, 'm'],
    [5, 3, 3, 1, 'l'], [5, 4, 1, 6, 'l'], [9, 4, 1, 6, 'l'],
    [5, 5, 6, 1, 'd'], [5, 13, 2, 1, 'd'], [9, 13, 2, 1, 'd'],
  ],
  boots: [
    [2, 5, 5, 8, 'dd'], [2, 12, 6, 2, 'dd'], [9, 5, 5, 8, 'dd'], [8, 12, 6, 2, 'dd'],
    [3, 5, 3, 8, 'm'], [3, 12, 4, 1, 'm'], [10, 5, 3, 8, 'm'], [9, 12, 4, 1, 'm'],
    [3, 5, 1, 5, 'l'], [10, 5, 1, 5, 'l'], [3, 13, 4, 1, 'd'], [9, 13, 4, 1, 'd'],
  ],
  gem: [
    [6, 2, 4, 1, 'dd'], [4, 3, 8, 2, 'dd'], [3, 5, 10, 5, 'dd'], [4, 10, 8, 2, 'dd'], [6, 12, 4, 2, 'dd'],
    [6, 3, 4, 1, 'm'], [5, 4, 6, 2, 'm'], [4, 6, 8, 3, 'm'], [5, 9, 6, 2, 'm'], [7, 11, 2, 1, 'm'],
    [6, 3, 2, 1, 'l'], [5, 4, 2, 2, 'l'], [4, 6, 2, 1, 'l'],
    [9, 5, 3, 2, 'd'], [10, 7, 2, 2, 'd'], [8, 10, 3, 2, 'd'],
  ],
  star: [
    [7, 1, 2, 3, 'dd'], [5, 3, 2, 2, 'dd'], [9, 3, 2, 2, 'dd'], [3, 5, 2, 2, 'dd'],
    [11, 5, 2, 2, 'dd'], [1, 7, 4, 2, 'dd'], [11, 7, 4, 2, 'dd'],
    [3, 9, 2, 2, 'dd'], [11, 9, 2, 2, 'dd'], [5, 11, 2, 2, 'dd'], [9, 11, 2, 2, 'dd'], [7, 12, 2, 3, 'dd'],
    [7, 2, 2, 4, 'm'], [4, 5, 2, 2, 'm'], [10, 5, 2, 2, 'm'], [2, 7, 3, 2, 'm'], [11, 7, 3, 2, 'm'],
    [4, 9, 2, 2, 'm'], [10, 9, 2, 2, 'm'], [7, 10, 2, 4, 'm'],
    [6, 5, 4, 6, 'l'], [5, 7, 6, 2, 'l'], [7, 7, 2, 2, 'glow'],
  ],
  nugget: [
    [5, 5, 6, 2, 'dd'], [4, 7, 8, 4, 'dd'], [5, 11, 6, 2, 'dd'],
    [6, 5, 4, 2, 'm'], [5, 7, 6, 4, 'm'], [6, 11, 4, 1, 'd'],
    [6, 5, 2, 1, 'l'], [5, 7, 2, 2, 'l'], [9, 9, 2, 2, 'd'],
  ],
  blob: [
    [5, 4, 6, 8, 'dd'], [4, 5, 8, 6, 'dd'],
    [6, 5, 4, 6, 'm'], [5, 6, 6, 4, 'm'],
    [6, 5, 2, 2, 'l'], [5, 7, 2, 2, 'l'], [9, 9, 2, 2, 'd'],
    [6, 11, 4, 1, 'd'], [4, 3, 2, 2, 'acc'],
  ],
  tear: [
    [7, 2, 2, 2, 'dd'], [6, 4, 4, 2, 'dd'], [5, 6, 6, 4, 'dd'], [6, 10, 4, 3, 'dd'],
    [7, 3, 2, 2, 'm'], [6, 5, 4, 2, 'm'], [5, 7, 6, 3, 'm'], [6, 10, 4, 2, 'm'],
    [6, 6, 2, 3, 'l'], [7, 5, 1, 2, 'l'], [9, 9, 2, 2, 'd'],
  ],
  shard: [
    [9, 2, 3, 3, 'dd'], [7, 4, 4, 5, 'dd'], [5, 8, 4, 5, 'dd'], [4, 12, 3, 2, 'dd'],
    [10, 2, 2, 3, 'm'], [8, 4, 2, 4, 'l'], [8, 5, 2, 4, 'm'], [6, 9, 2, 4, 'm'], [6, 9, 1, 3, 'l'], [4, 12, 2, 1, 'd'],
  ],
  feather: [
    [10, 2, 2, 2, 'dd'], [9, 4, 3, 2, 'dd'], [8, 6, 3, 2, 'dd'], [7, 8, 3, 2, 'dd'],
    [6, 10, 2, 2, 'dd'], [4, 12, 3, 2, 'dd'], [3, 13, 2, 1, 'dd'],
    [10, 2, 1, 2, 'l'], [9, 4, 2, 2, 'm'], [8, 6, 2, 2, 'l'], [7, 8, 2, 2, 'm'],
    [6, 10, 1, 2, 'l'], [4, 12, 2, 1, 'd'], [3, 13, 1, 1, 'm'],
  ],
  paper: [
    [4, 2, 8, 12, 'dd'], [5, 3, 6, 10, 'm'], [5, 3, 6, 1, 'l'], [4, 7, 1, 7, 'd'],
    [6, 5, 4, 1, 'd'], [6, 7, 4, 1, 'd'], [6, 9, 4, 1, 'd'], [6, 11, 3, 1, 'd'],
    [10, 2, 2, 2, 'l'],
  ],
  stick: [
    [10, 2, 2, 2, 'dd'], [9, 4, 2, 2, 'dd'], [8, 6, 2, 2, 'dd'], [7, 8, 2, 2, 'dd'],
    [6, 10, 2, 2, 'dd'], [5, 12, 2, 2, 'dd'],
    [10, 2, 1, 2, 'm'], [9, 4, 1, 2, 'l'], [8, 6, 1, 2, 'm'], [7, 8, 1, 2, 'l'],
    [6, 10, 1, 2, 'm'], [5, 12, 1, 2, 'm'],
  ],
  rod: [
    [10, 2, 2, 2, 'dd'], [9, 4, 2, 2, 'dd'], [8, 6, 2, 2, 'dd'], [7, 8, 2, 2, 'dd'],
    [6, 10, 2, 2, 'dd'], [5, 12, 2, 2, 'dd'],
    [10, 2, 1, 2, 'm'], [9, 4, 1, 2, 'l'], [8, 6, 1, 2, 'm'], [7, 8, 1, 2, 'l'],
    [6, 10, 1, 2, 'm'], [5, 12, 1, 2, 'acc'],
  ],
  ingot: [
    [4, 4, 8, 2, 'dd'], [3, 6, 10, 4, 'dd'], [2, 10, 11, 3, 'dd'],
    [4, 4, 7, 1, 'l'], [4, 6, 8, 3, 'm'], [3, 10, 9, 2, 'm'],
    [4, 7, 3, 1, 'l'], [3, 11, 8, 1, 'd'], [10, 8, 2, 2, 'd'],
  ],
  brick: [
    [2, 4, 12, 8, 'dd'], [3, 5, 10, 6, 'm'],
    [3, 5, 10, 1, 'l'], [3, 7, 10, 1, 'd'], [7, 5, 1, 3, 'd'], [5, 8, 1, 3, 'd'], [10, 8, 1, 3, 'd'],
    [3, 10, 10, 1, 'd'],
  ],
  skull: [
    [5, 2, 6, 1, 'dd'], [4, 3, 8, 1, 'dd'], [3, 5, 10, 4, 'dd'], [4, 9, 8, 3, 'dd'], [5, 12, 6, 2, 'dd'],
    [5, 3, 6, 1, 'm'], [4, 4, 8, 1, 'm'], [3, 5, 10, 3, 'm'], [4, 8, 8, 3, 'm'], [5, 11, 6, 2, 'm'],
    [5, 3, 3, 1, 'l'], [4, 4, 3, 1, 'l'],
    [5, 6, 2, 2, 'dd'], [9, 6, 2, 2, 'dd'], [7, 8, 2, 2, 'dd'],
    [6, 11, 1, 2, 'dd'], [9, 11, 1, 2, 'dd'], [7, 11, 2, 1, 'dd'],
  ],
}

export function iconSvg(material, id) {
  const m = String(material || '').toUpperCase()
  const key = String(id || '')
  const pal = paletteFor(m, key)
  const shape = shapeFor(m, key)
  const defs = SHAPES[shape] || SHAPES.gem
  const rects = defs.map(([x, y, w, h, c]) => {
    let fill = pal[c] || c
    if (c === 'wood') fill = P.wood.m
    if (c === 'glow') fill = pal.glow || '#ffffff'
    return `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`
  }).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">${rects}</svg>`
}
