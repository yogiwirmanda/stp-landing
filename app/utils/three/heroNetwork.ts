// The hero's "connected system": glowing nodes and lines around a core.
// Scrolling gathers the nodes into a flat grid: separate tasks joined into one system.
import {
  AdditiveBlending, BufferAttribute, BufferGeometry, CanvasTexture, Color, DynamicDrawUsage, Group,
  IcosahedronGeometry, InstancedMesh, LineBasicMaterial, LineSegments, Matrix4, Mesh, MeshBasicMaterial,
  Points, PointsMaterial, Sprite, SpriteMaterial
} from 'three'
import { createWordSprites } from './wordAtlas'

const BLUE = new Color('#4d7cff')
const TEAL = new Color('#2dd4bf')

/** Deterministic random numbers, so the network looks the same on every visit */
function random(seed: number) {
  return () => {
    seed = (seed + 0x6D2B79F5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function glowTexture() {
  const c = document.createElement('canvas')
  c.width = c.height = 64
  const g = c.getContext('2d')!
  const gradient = g.createRadialGradient(32, 32, 0, 32, 32, 32)
  gradient.addColorStop(0, 'rgba(255,255,255,0.9)')
  gradient.addColorStop(0.25, 'rgba(255,255,255,0.35)')
  gradient.addColorStop(1, 'rgba(255,255,255,0)')
  g.fillStyle = gradient
  g.fillRect(0, 0, 64, 64)
  return new CanvasTexture(c)
}

/** height of a word sprite in world units */
const WORD_HEIGHT = 0.42

export function createHeroNetwork(count: number, words: string[], wordOpacity = 1) {
  const rand = random(7)
  const group = new Group()

  // start positions: points spread over a thick sphere
  const sphere = Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count
    const radius = Math.sqrt(1 - y * y)
    const angle = i * 2.39996
    const r = 2.5 + rand() * 1.9
    return [Math.cos(angle) * radius * r, y * r, Math.sin(angle) * radius * r] as const
  })
  const grid = new Float32Array(count * 3)
  const positions = new Float32Array(count * 3)
  const colors = new Float32Array(count * 3)
  const sizes = sphere.map(() => 0.035 + rand() * 0.05)

  const nodes = new InstancedMesh(new IcosahedronGeometry(1, 0), new MeshBasicMaterial(), count)
  nodes.instanceMatrix.setUsage(DynamicDrawUsage)
  nodes.frustumCulled = false
  sphere.forEach((_, i) => {
    const color = BLUE.clone().lerp(TEAL, rand())
    color.toArray(colors, i * 3)
    nodes.setColorAt(i, color)
  })

  const glow = glowTexture()
  const haloGeometry = new BufferGeometry()
  haloGeometry.setAttribute('position', new BufferAttribute(positions, 3).setUsage(DynamicDrawUsage))
  haloGeometry.setAttribute('color', new BufferAttribute(colors, 3))
  const halos = new Points(haloGeometry, new PointsMaterial({
    map: glow, size: 1.5, vertexColors: true, transparent: true, depthWrite: false, blending: AdditiveBlending
  }))
  halos.frustumCulled = false

  /* lines: nearest neighbours while scattered, horizontal and vertical links once in the grid */
  const networkEdges: [number, number][] = []
  const seen = new Set<string>()
  sphere.forEach((a, i) => {
    sphere
      .map((b, j) => [j, Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2])] as const)
      .filter(([j]) => j !== i)
      .sort((x, y) => x[1] - y[1])
      .slice(0, 3)
      .forEach(([j]) => {
        const key = i < j ? `${i}-${j}` : `${j}-${i}`
        if (!seen.has(key)) { seen.add(key); networkEdges.push([i, j]) }
      })
  })

  function lines(edges: number) {
    const geometry = new BufferGeometry()
    geometry.setAttribute('position', new BufferAttribute(new Float32Array(edges * 6), 3).setUsage(DynamicDrawUsage))
    const material = new LineBasicMaterial({ color: '#5b8cff', transparent: true, depthWrite: false, blending: AdditiveBlending })
    const mesh = new LineSegments(geometry, material)
    mesh.frustumCulled = false
    return mesh
  }
  const network = lines(networkEdges.length)
  const lattice = lines(count * 2)
  let gridEdges: [number, number][] = []

  /* spokes from the core to some of the nodes */
  const spokeNodes = Array.from({ length: Math.ceil(count / 10) }, (_, i) => i * 10)
  const spokes = lines(spokeNodes.length)

  /* some of the nodes are words; they turn back into dots as the grid forms */
  const labels = createWordSprites(words, ['#ffffff', '#a5c4ff', '#7ff0dc'])
  const wordNodes = new Map(words.map((_, i) => [Math.floor(((i + 0.5) * count) / words.length), i]))

  const core = new Group()
  const coreSolid = new Mesh(new IcosahedronGeometry(0.55, 0), new MeshBasicMaterial({ color: '#2450e6', transparent: true }))
  const coreShell = new Mesh(new IcosahedronGeometry(1.05, 1), new MeshBasicMaterial({ color: '#2dd4bf', wireframe: true, transparent: true }))
  const coreGlow = new Sprite(new SpriteMaterial({ map: glow, color: '#3a6bfb', transparent: true, depthWrite: false, blending: AdditiveBlending }))
  coreGlow.scale.setScalar(5)
  core.add(coreGlow, coreSolid, coreShell)

  group.add(network, lattice, spokes, nodes, halos, core, ...labels.sprites)

  let offsetX = 0
  let scale = 1

  /** Fit the network and its grid to the area visible at depth 0 (world units) */
  function layout(width: number, height: number) {
    const wide = width / height > 1.1
    // on wide screens the network sits to the right of the headline
    offsetX = wide ? width * (width / height < 1.6 ? 0.28 : 0.22) : 0
    // keep the words inside the right edge on narrower desktop screens
    scale = Math.min(1, width / 9.5, wide ? (width / 2 - offsetX + 0.4) / 4.6 : 1)

    const columns = Math.max(4, Math.round(Math.sqrt((count * width) / height)))
    const rows = Math.ceil(count / columns)
    const stepX = (width * 0.92) / Math.max(1, columns - 1)
    const stepY = (height * 0.82) / Math.max(1, rows - 1)

    // top nodes go to top rows and left nodes to the left, so paths cross less
    const byHeight = sphere.map((_, i) => i).sort((a, b) => sphere[b]![1] - sphere[a]![1])
    const cells: number[] = new Array(count)
    for (let row = 0; row < rows; row++) {
      byHeight.slice(row * columns, (row + 1) * columns)
        .sort((a, b) => sphere[a]![0] - sphere[b]![0])
        .forEach((node, column) => {
          cells[row * columns + column] = node
          grid[node * 3] = (column - (columns - 1) / 2) * stepX
          grid[node * 3 + 1] = ((rows - 1) / 2 - row) * stepY
          grid[node * 3 + 2] = 0
        })
    }
    gridEdges = []
    for (let i = 0; i < count; i++) {
      if ((i + 1) % columns && i + 1 < count) gridEdges.push([cells[i]!, cells[i + 1]!])
      if (i + columns < count) gridEdges.push([cells[i]!, cells[i + columns]!])
    }
    lattice.geometry.setDrawRange(0, gridEdges.length * 2)
  }

  function segments(mesh: LineSegments, edges: [number, number][], opacity: number) {
    const material = mesh.material as LineBasicMaterial
    material.opacity = opacity
    mesh.visible = opacity > 0.005
    if (!mesh.visible) return
    const attribute = mesh.geometry.getAttribute('position') as BufferAttribute
    const array = attribute.array as Float32Array
    edges.forEach(([a, b], i) => {
      array.set(positions.subarray(a * 3, a * 3 + 3), i * 6)
      array.set(positions.subarray(b * 3, b * 3 + 3), i * 6 + 3)
    })
    attribute.needsUpdate = true
  }

  const matrix = new Matrix4()

  /** `time` in seconds, `progress` from 0 (scattered) to 1 (flat grid) */
  function update(time: number, progress: number) {
    const p = progress * progress * (3 - 2 * progress)
    const spin = time * 0.14
    const cos = Math.cos(spin)
    const sin = Math.sin(spin)
    const cx = offsetX * (1 - p)

    for (let i = 0; i < count; i++) {
      const [x, y, z] = sphere[i]!
      // each node also drifts a little on its own; the drift fades out in the grid
      const sx = (x * cos + z * sin + 0.16 * Math.sin(time * 0.9 + i * 1.3)) * scale + offsetX
      const sy = (y + 0.16 * Math.cos(time * 0.75 + i * 2.1)) * scale
      const sz = (z * cos - x * sin) * scale
      const nx = sx + (grid[i * 3]! - sx) * p
      const ny = sy + (grid[i * 3 + 1]! - sy) * p
      const nz = sz * (1 - p)
      positions[i * 3] = nx
      positions[i * 3 + 1] = ny
      positions[i * 3 + 2] = nz
      const word = wordNodes.get(i)
      if (word !== undefined) {
        const sprite = labels.sprites[word]!
        sprite.position.set(nx, ny, nz)
        sprite.scale.set(WORD_HEIGHT * labels.aspects[word]!, WORD_HEIGHT, 1)
        // farther words are fainter, which keeps the near ones readable
        const near = Math.min(1, Math.max(0, (nz + 4) / 8))
        sprite.material.opacity = (0.35 + 0.65 * near) * (1 - p) * wordOpacity
        sprite.visible = labels.isPainted() && sprite.material.opacity > 0.01
      }
      const size = sizes[i]! * (1 + 0.15 * Math.sin(time * 1.6 + i)) * (word === undefined ? 1 : p)
      nodes.setMatrixAt(i, matrix.makeScale(size, size, size).setPosition(nx, ny, nz))
    }
    nodes.instanceMatrix.needsUpdate = true
    haloGeometry.getAttribute('position').needsUpdate = true

    segments(network, networkEdges, 0.55 * (1 - p))
    segments(lattice, gridEdges, 0.34 * p)

    core.position.x = cx
    core.scale.setScalar(Math.max(0.001, scale * (1 - p)))
    coreShell.rotation.set(time * 0.15, -time * 0.22, 0)
    coreSolid.rotation.set(-time * 0.3, time * 0.25, 0)

    const spokeMaterial = spokes.material as LineBasicMaterial
    spokeMaterial.opacity = 0.35 * (1 - p)
    spokes.visible = p < 0.98
    const attribute = spokes.geometry.getAttribute('position') as BufferAttribute
    const array = attribute.array as Float32Array
    spokeNodes.forEach((node, i) => {
      array.set([cx, 0, 0], i * 6)
      array.set(positions.subarray(node * 3, node * 3 + 3), i * 6 + 3)
    })
    attribute.needsUpdate = true
  }

  function dispose() {
    group.remove(...labels.sprites)
    labels.dispose()
    group.traverse((object) => {
      const { geometry, material } = object as Mesh
      // sprites share one built-in geometry
      if (!(object instanceof Sprite)) geometry?.dispose()
      if (material) (material as MeshBasicMaterial).dispose()
    })
    nodes.dispose()
    glow.dispose()
  }

  return { group, layout, update, dispose, wordsReady: labels.ready }
}
