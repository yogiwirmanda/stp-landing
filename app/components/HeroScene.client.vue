<script setup lang="ts">
import type { TresContext } from '@tresjs/core'
import { NoToneMapping, type PerspectiveCamera } from 'three'
import { networkWords } from '~/data/content'
import { createHeroNetwork } from '~/utils/three/heroNetwork'

const props = defineProps<{
  /** 0 to 1: how far the hero has scrolled out of view */
  progress: number
  /** Show one still frame: no spin, parallax or scroll effect */
  still: boolean
}>()

const DISTANCE = 14
const FOV = 45

const host = useTemplateRef<HTMLDivElement>('host')
const camera = shallowRef<PerspectiveCamera>()
// phones get fewer, fainter words so the headline stays easy to read
const phone = matchMedia('(max-width: 767px)').matches
const network = phone
  ? createHeroNetwork(60, networkWords.slice(0, 16), 0.55)
  : createHeroNetwork(150, networkWords.slice(0, 32))

let context: TresContext | undefined
let visible = true
let time = 0
let shown = 0
const pointer = { x: 0, y: 0 }

function fit() {
  const el = host.value
  if (!el?.clientWidth || !el.clientHeight) return
  const height = 2 * DISTANCE * Math.tan((FOV * Math.PI) / 360)
  network.layout(height * (el.clientWidth / el.clientHeight), height)
  network.update(time, shown)
  context?.renderer.invalidate()
}

function frame({ delta }: { delta: number }) {
  if (props.still) return
  const step = Math.min(delta, 0.05)
  time += step
  const ease = 1 - Math.exp(-step * 8)
  shown += (props.progress - shown) * ease
  network.update(time, shown)
  if (camera.value) {
    camera.value.position.x += (pointer.x * 1.1 - camera.value.position.x) * ease * 0.5
    camera.value.position.y += (-pointer.y * 0.8 - camera.value.position.y) * ease * 0.5
    camera.value.lookAt(0, 0, 0)
  }
}

// render only while the hero is on screen and the tab is active
function sync() {
  const loop = context?.renderer.loop
  if (!loop) return
  if (visible && !document.hidden) loop.start()
  else loop.stop()
}

function ready(tres: TresContext) {
  context = tres
  fit()
  sync()
}

function move(event: PointerEvent) {
  if (event.pointerType === 'touch') return
  pointer.x = (event.clientX / innerWidth) * 2 - 1
  pointer.y = (event.clientY / innerHeight) * 2 - 1
}

let onScreen: IntersectionObserver | undefined
let sizes: ResizeObserver | undefined

onMounted(() => {
  fit()
  // the words appear once drawn; this also redraws the still frame
  network.wordsReady.then(fit)
  onScreen = new IntersectionObserver(([entry]) => {
    visible = !!entry?.isIntersecting
    sync()
  })
  // the section, not the canvas, which moves while scrolling
  onScreen.observe(host.value!.closest('section') ?? host.value!)
  sizes = new ResizeObserver(fit)
  sizes.observe(host.value!)
  document.addEventListener('visibilitychange', sync)
  addEventListener('pointermove', move, { passive: true })
})

onBeforeUnmount(() => {
  onScreen?.disconnect()
  sizes?.disconnect()
  document.removeEventListener('visibilitychange', sync)
  removeEventListener('pointermove', move)
  network.dispose()
})
</script>

<template>
  <div ref="host" class="size-full">
    <TresCanvas
      alpha
      :clear-alpha="0"
      :dpr="[1, 1.5]"
      :tone-mapping="NoToneMapping"
      :render-mode="still ? 'on-demand' : 'always'"
      @ready="ready"
      @before-loop="frame"
    >
      <TresPerspectiveCamera ref="camera" :position="[0, 0, DISTANCE]" :fov="FOV" />
      <primitive :object="network.group" />
    </TresCanvas>
  </div>
</template>
