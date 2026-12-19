import { useEffect } from 'react'

const clamp = n => Math.max(0, Math.min(1, n))

// Keep native scrolling. Read geometry together, then write only to visible scenes.
// The static CSS poses are also the pause and reduced-motion compositions.
export function useSequence(rootRef, enabled) {
  useEffect(() => {
    // Native fragment navigation can precede this lazy route's first render.
    const scenes = rootRef.current.querySelectorAll('[data-scene][id]')
    const target = [...scenes].find(scene => '#' + scene.id === location.hash)
    if (target && !window.scrollY) target.scrollIntoView({ behavior: 'instant' })
  }, [rootRef])

  useEffect(() => {
    const root = rootRef.current
    const scenes = [...root.querySelectorAll('[data-scene]')]
    const hero = scenes[0]
    const links = [...root.querySelectorAll('nav a')]
    const fine = matchMedia('(pointer: fine) and (hover: hover)')
    let frame = 0
    let sample = 0
    let active
    let x = 0, y = 0

    // Short samples on entry and when the full depth stack engages. Don't
    // count a hidden tab or a single long task as a slow compositor.
    let last = 0, slow = 0, frames = 0
    function budget(time) {
      if (document.hidden || !hero.hasAttribute('data-live')) return
      if (last && time - last > 30) slow += time - last > 85 ? 2.5 : 1
      last = time
      if (slow >= 5) root.setAttribute('data-lite', '')
      else if (++frames < 24) sample = requestAnimationFrame(budget)
    }
    function measure() {
      if (root.hasAttribute('data-lite')) return
      cancelAnimationFrame(sample)
      last = slow = frames = 0
      sample = requestAnimationFrame(budget)
    }

    function update() {
      frame = 0
      const height = window.innerHeight
      const boxes = scenes.map(scene => scene.getBoundingClientRect())
      const current = boxes.findIndex(box => box.bottom > height * .42)
      if (current !== active) {
        active = current
        links.forEach(link => {
          if (link.hash === '#' + scenes[current]?.id) link.setAttribute('aria-current', 'location')
          else link.removeAttribute('aria-current')
        })
      }
      if (!enabled) return
      boxes.forEach(({ top, bottom, height: size }, i) => {
        const scene = scenes[i]
        const on = top < height && bottom > 0 && !document.hidden
        if (on !== scene.hasAttribute('data-live')) scene.toggleAttribute('data-live', on)
        if (!on) return
        const set = (name, value) => scene.style.setProperty('--more-' + name, value.toFixed(3))
        const enter = clamp((height - top) / (Math.min(size, height) * .84))
        const exit = clamp(-top / size)
        if (i === 0) {
          set('x', x)
          set('y', y)
          set('exit', exit)
        } else {
          set('in', 1 - (1 - enter) ** 2)
          set('travel', (height - top) / (height + size))
          if (scene.dataset.scene === 'evolution') {
            // The rail tracks the reading position, never completed milestones.
            set('rail', clamp((height * .58 - top) / size))
          }
        }
      })
    }
    function request() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function point(event) {
      if (!fine.matches || event.pointerType === 'touch') return
      x = event.clientX / window.innerWidth - .5
      y = event.clientY / window.innerHeight - .5
      request()
    }
    function reset() {
      x = y = 0
      request()
    }
    if (enabled) {
      hero.addEventListener('pointermove', point)
      hero.addEventListener('pointerleave', reset)
    } else {
      hero.removeAttribute('data-intro')
    }
    const resize = new ResizeObserver(request)
    resize.observe(root)
    window.addEventListener('scroll', request, { passive: true })
    window.addEventListener('resize', request)
    document.addEventListener('visibilitychange', request)
    request()
    if (enabled) measure()
    const recheck = enabled && hero.hasAttribute('data-intro') ? setTimeout(measure, 1500) : null

    return () => {
      cancelAnimationFrame(frame)
      cancelAnimationFrame(sample)
      clearTimeout(recheck)
      resize.disconnect()
      window.removeEventListener('scroll', request)
      window.removeEventListener('resize', request)
      document.removeEventListener('visibilitychange', request)
      hero.removeEventListener('pointermove', point)
      hero.removeEventListener('pointerleave', reset)
      for (const scene of scenes) {
        scene.removeAttribute('data-live')
        scene.removeAttribute('style')
      }
    }
  }, [rootRef, enabled])
}
