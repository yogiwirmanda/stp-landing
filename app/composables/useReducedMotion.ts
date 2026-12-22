/** True when the visitor asked the system for less motion. Always false on the server. */
export function useReducedMotion() {
  const reduced = ref(import.meta.client && matchMedia('(prefers-reduced-motion: reduce)').matches)
  let query: MediaQueryList | undefined
  const update = () => { reduced.value = !!query?.matches }

  onMounted(() => {
    query = matchMedia('(prefers-reduced-motion: reduce)')
    query.addEventListener('change', update)
    update()
  })
  onBeforeUnmount(() => query?.removeEventListener('change', update))

  return reduced
}
