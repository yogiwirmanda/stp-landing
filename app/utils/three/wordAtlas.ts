// Draws every word into one canvas, so all the word sprites share a single GPU texture.
import { CanvasTexture, SRGBColorSpace, Sprite, SpriteMaterial } from 'three'

const HEIGHT = 512
const ROW = 64
const PAD = 14
const FONT = '600 38px Sora, "DM Sans", system-ui, sans-serif'
/** words drawn between pauses, so drawing never blocks the page for long */
const BATCH = 2

const pause = () => new Promise(resolve => setTimeout(resolve))

export function createWordSprites(words: string[], colors: string[]) {
  const canvas = document.createElement('canvas')
  // phones show fewer words, which fit a smaller texture
  const WIDTH = words.length > 20 ? 2048 : 1024
  canvas.width = WIDTH
  canvas.height = HEIGHT
  const atlas = new CanvasTexture(canvas)
  atlas.colorSpace = SRGBColorSpace

  const sprites = words.map((_, i) => {
    const sprite = new Sprite(new SpriteMaterial({
      map: atlas.clone(), color: colors[i % colors.length], transparent: true, depthWrite: false
    }))
    // drawn after the lines and glows, so those never cross the letters
    sprite.renderOrder = 1
    sprite.visible = false
    return sprite
  })
  /** width divided by height, per word */
  const aspects: number[] = new Array(words.length).fill(1)

  let painted = false
  let disposed = false

  async function paint() {
    const g = canvas.getContext('2d')!
    g.font = FONT
    g.textBaseline = 'middle'
    g.fillStyle = '#fff'
    let x = 0
    let y = 0
    for (const [i, word] of words.entries()) {
      if (i % BATCH === 0) await pause()
      if (disposed) return
      const width = Math.ceil(g.measureText(word).width) + PAD * 2
      if (x + width > WIDTH) { x = 0; y += ROW }
      g.fillText(word, x + PAD, y + ROW / 2)
      const map = sprites[i]!.material.map!
      map.repeat.set(width / WIDTH, ROW / HEIGHT)
      map.offset.set(x / WIDTH, 1 - (y + ROW) / HEIGHT)
      aspects[i] = width / ROW
      x += width
    }
    sprites.forEach((sprite) => { sprite.material.map!.needsUpdate = true })
    painted = true
  }

  /** Draws once, after the web font has arrived. Show the sprites only when `isPainted()`. */
  const ready = document.fonts.load(FONT).then(paint, paint)

  function dispose() {
    disposed = true
    sprites.forEach((sprite) => {
      sprite.material.map?.dispose()
      sprite.material.dispose()
    })
    atlas.dispose()
  }

  return { sprites, aspects, ready, isPainted: () => painted, dispose }
}
