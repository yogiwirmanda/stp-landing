<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const props = withDefaults(defineProps<{
  /** Text read by screen readers */
  label?: string
  /** Slowly sway left and right until the visitor drags */
  sway?: boolean
}>(), {
  label: '3D model of the bank sampah kiosk with touchscreen and scale. Drag sideways to rotate.',
  sway: true
})

const host = ref<HTMLDivElement>()
const state = ref<'idle' | 'ready' | 'failed'>('idle')
let cleanup: (() => void) | undefined
let unmounted = false
let nearby: IntersectionObserver | undefined

onMounted(() => {
  // download Three.js only when the section is about to appear
  nearby = new IntersectionObserver(([entry]) => {
    if (!entry?.isIntersecting) return
    nearby?.disconnect()
    start().catch((error) => {
      console.warn('Kiosk 3D could not start', error)
      if (!unmounted) state.value = 'failed'
    })
  }, { rootMargin: '300px' })
  nearby.observe(host.value!)
})

onBeforeUnmount(() => {
  unmounted = true
  nearby?.disconnect()
  cleanup?.()
})

async function start() {
  const [THREE, { OrbitControls }, { RoomEnvironment }, { createKioskModel }] = await Promise.all([
    import('three'),
    import('three/addons/controls/OrbitControls.js'),
    import('three/addons/environments/RoomEnvironment.js'),
    import('~/utils/three/kioskModel')
  ])
  const el = host.value
  if (unmounted || !el) return

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5))
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  el.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  const room = pmrem.fromScene(new RoomEnvironment(), 0.04)
  scene.environment = room.texture

  const sun = new THREE.DirectionalLight(0xffffff, 1.35)
  sun.position.set(1.8, 3.4, 3)
  sun.castShadow = true
  sun.shadow.mapSize.set(1024, 1024)
  Object.assign(sun.shadow.camera, { left: -1.6, right: 1.6, top: 1.8, bottom: -1.6, near: 0.5, far: 10 })
  sun.shadow.normalBias = 0.01
  scene.add(sun)

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShadowMaterial({ opacity: 0.22 }))
  floor.rotation.x = -Math.PI / 2
  floor.receiveShadow = true
  scene.add(floor)

  const kiosk = createKioskModel()
  scene.add(kiosk.group)

  const camera = new THREE.PerspectiveCamera(32, 1, 0.05, 40)
  const controls = new OrbitControls(camera, renderer.domElement)
  controls.enableZoom = false // the wheel keeps scrolling the page
  controls.enablePan = false
  controls.enableDamping = !still
  controls.minPolarAngle = 1.0
  controls.maxPolarAngle = Math.PI / 2 - 0.02
  controls.target.set(0, 0.78, 0)
  renderer.domElement.style.touchAction = 'pan-y' // vertical swipes scroll the page

  let visible = false
  let dragged = false
  let raf = 0
  let time = 0
  let last = 0

  const draw = () => renderer.render(scene, camera)
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop)
    time += Math.min(now - (last || now), 50) / 1000
    last = now
    if (props.sway && !dragged) kiosk.group.rotation.y = Math.sin(time * 0.5) * 0.35
    controls.update()
    draw()
  }
  // run only while on screen and in the active tab
  const toggle = () => {
    cancelAnimationFrame(raf)
    last = 0
    if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop)
  }
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = el
    if (!w || !h) return
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    if (!dragged) {
      const fit = Math.max(1, 0.72 / camera.aspect)
      camera.position.set(1.55, 0.6, 2.9).multiplyScalar(fit).add(controls.target)
    }
    controls.update()
    draw()
  }

  controls.addEventListener('start', () => { dragged = true })
  if (still) controls.addEventListener('change', draw)
  const onScreen = new IntersectionObserver(([entry]) => { visible = !!entry?.isIntersecting; toggle() })
  onScreen.observe(el)
  const sizes = new ResizeObserver(resize)
  sizes.observe(el)
  document.addEventListener('visibilitychange', toggle)
  resize()
  state.value = 'ready'

  cleanup = () => {
    cancelAnimationFrame(raf)
    onScreen.disconnect()
    sizes.disconnect()
    document.removeEventListener('visibilitychange', toggle)
    controls.dispose()
    kiosk.dispose()
    floor.geometry.dispose()
    floor.material.dispose()
    sun.dispose()
    room.dispose()
    pmrem.dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }

  // the artwork is drawn on canvas, so repaint it when the fonts arrive
  Promise.all(['800 60px Sora', '700 60px Sora', '500 30px "DM Sans"', '400 30px "DM Sans"'].map(f => document.fonts.load(f)))
    .then(() => { if (!unmounted) { kiosk.repaint(); draw() } })
    .catch(() => {})
}
</script>

<template>
  <div ref="host" class="kiosk" role="img" :aria-label="label">
    <!-- shown while loading and if 3D is unavailable: put a screenshot here -->
    <div v-if="state !== 'ready'" class="kiosk__fallback">
      <slot name="fallback" />
    </div>
  </div>
</template>

<style scoped>
.kiosk { position: relative; width: 100%; height: clamp(420px, 70vh, 640px); overflow: hidden; }
.kiosk :deep(canvas) { position: absolute; inset: 0; width: 100%; height: 100%; display: block; cursor: grab; }
.kiosk :deep(canvas:active) { cursor: grabbing; }
.kiosk__fallback { position: absolute; inset: 0; display: grid; place-items: center; }
</style>
