/**
 * Fades and slides up every `[data-reveal]` element inside `root` as it scrolls into view.
 * Elements sharing a row are revealed one by one. The page is fully visible without this:
 * the hidden state is only applied here, and never to something already on screen.
 */
export function useScrollReveal(root: Readonly<Ref<HTMLElement | null>>) {
  let revert: (() => void) | undefined
  let unmounted = false
  let cancel: (() => void) | undefined

  onMounted(() => {
    cancel = onFirstInteraction(async () => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')])
      if (unmounted || !root.value) return
      gsap.registerPlugin(ScrollTrigger)

      const targets = [...root.value.querySelectorAll<HTMLElement>('[data-reveal]')]
        .filter(el => el.getBoundingClientRect().top > innerHeight)
      if (!targets.length) return

      const context = gsap.context(() => {
        gsap.set(targets, { autoAlpha: 0, y: 32 })
        ScrollTrigger.batch(targets, {
          start: 'top 88%',
          once: true,
          onEnter: batch => gsap.to(batch, { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.15 })
        })
      })
      // keyboard users can jump to a hidden element, so show it at once
      const onFocus = (event: FocusEvent) => {
        const hidden = (event.target as HTMLElement).closest<HTMLElement>('[data-reveal]')
        if (hidden) gsap.set(hidden, { autoAlpha: 1, y: 0 })
      }
      const el = root.value
      el.addEventListener('focusin', onFocus)
      revert = () => {
        el.removeEventListener('focusin', onFocus)
        context.revert()
      }
    })
  })

  onBeforeUnmount(() => {
    unmounted = true
    cancel?.()
    revert?.()
  })
}
