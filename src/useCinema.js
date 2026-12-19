import { useEffect, useLayoutEffect, useRef, useState } from 'react'

const introKey = 'future-me:assembled'

export function useEntrance(enabled) {
  const [opening, setOpening] = useState(() => {
    if (!enabled || location.hash || scrollY > 0 ||
      performance.getEntriesByType('navigation')[0]?.type === 'back_forward') return false
    try { return !sessionStorage.getItem(introKey) }
    catch { return true }
  })

  useEffect(() => {
    try { sessionStorage.setItem(introKey, '1') }
    catch { /* Storage is optional in private browsing. */ }
    if (!opening) return
    if (!enabled) { setOpening(false); return }
    const end = () => {
      if (document.activeElement?.matches('.skip-intro')) {
        document.querySelector('.intro .action')?.focus({ preventScroll: true })
      }
      setOpening(false)
    }
    const onKey = e => { if (e.key === 'Escape') end() }
    const timer = setTimeout(end, 1800)
    window.addEventListener('keydown', onKey)
    window.addEventListener('scroll', end, { once: true })
    window.addEventListener('pagehide', end)
    return () => {
      clearTimeout(timer)
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('scroll', end)
      window.removeEventListener('pagehide', end)
    }
  }, [opening, enabled])

  return [opening && enabled, event => {
    if (!event.detail) document.querySelector('.intro .action')?.focus({ preventScroll: true })
    setOpening(false)
  }]
}

export function useQuality(enabled) {
  const [compact] = useState(() => matchMedia('(max-width: 800px), (pointer: coarse)'))
  const [mobile, setMobile] = useState(compact.matches)
  useEffect(() => {
    const change = () => setMobile(compact.matches)
    compact.addEventListener('change', change)
    return () => compact.removeEventListener('change', change)
  }, [compact])
  const [light, setLight] = useState(() => navigator.hardwareConcurrency <= 4 ||
    navigator.deviceMemory <= 4 || Boolean(navigator.connection?.saveData))

  // A short probe catches software rendering even on machines reporting many cores.
  // Never keep a JS animation clock running after the first 32 visible frames.
  useEffect(() => {
    if (!enabled || mobile || light) return
    let handle, previous, slow = 0, samples = 0
    function sample(now) {
      if (document.hidden) return
      if (previous && now - previous > 25) slow++
      previous = now
      if (++samples < 32) handle = requestAnimationFrame(sample)
      else if (slow >= 6) setLight(true)
    }
    handle = requestAnimationFrame(sample)
    return () => cancelAnimationFrame(handle)
  }, [enabled, mobile, light])
  return mobile ? 'compact' : light ? 'light' : 'full'
}

const clamp = n => Math.min(1, Math.max(0, n))

// Only read layout when sections resize. Motion writes stay local to the affected layer.
export function useChapters(root, enabled, quality) {
  const [active, setActive] = useState('home')
  useLayoutEffect(() => {
    if (window.scrollY === 0 && location.hash) {
      const target = document.getElementById(location.hash.slice(1))
      if (target?.matches('.chapter')) target.scrollIntoView({ behavior: 'instant' })
    }
  }, [])

  useLayoutEffect(() => {
    const page = root.current
    const [home, about, future] = page.querySelectorAll('.chapter')
    const drawing = about.querySelector('.blueprint')
    const progress = page.querySelector('.progress')
    const blades = future.querySelector('.blades')
    let frame, idle, middle, end, futureHeight, lastY = scrollY, previous, current
    function update() {
      frame = 0
      const y = Math.max(0, scrollY)
      const center = y + innerHeight * .5
      const chapter = center >= end ? future : center >= middle ? about : home
      if (chapter !== current) {
        current = chapter
        setActive(chapter.id)
        chapter.classList.add('visible')
      }
      const travel = clamp(y / Math.max(1, end + futureHeight - innerHeight))
      progress.style.transform = 'scaleX(' + travel + ')'
      if (!enabled) return
      const velocity = Math.min(1, Math.abs(y - lastY) / 90)
      lastY = y
      if (velocity) {
        progress.style.opacity = String(.65 + .35 * velocity)
        progress.style.scale = '1 ' + (1 + 1.6 * velocity)
        clearTimeout(idle)
        idle = setTimeout(() => {
          progress.style.scale = ''
          progress.style.opacity = ''
        }, 130)
      }
      const departure = clamp(y / middle)
      if (departure !== previous) {
        home.style.setProperty('--departure', departure.toFixed(3))
        previous = departure
      }
      if (quality !== 'compact') {
        const entry = clamp((middle - y) / innerHeight)
        const next = clamp((end - y) / innerHeight)
        drawing.style.setProperty('--entry', entry.toFixed(3))
        blades.style.setProperty('--entry', next.toFixed(3))
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    function measure() {
      middle = about.offsetTop
      end = future.offsetTop
      futureHeight = future.offsetHeight
      schedule()
    }
    const observer = new ResizeObserver(measure)
    for (const section of [home, about, future]) observer.observe(section)
    measure()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
      window.removeEventListener('scroll', schedule)
      cancelAnimationFrame(frame)
      clearTimeout(idle)
      progress.removeAttribute('style')
      home.style.removeProperty('--departure')
      drawing.style.removeProperty('--entry')
      blades.style.removeProperty('--entry')
    }
  }, [root, enabled, quality])
  return active
}

export function usePointer(root, enabled, active, compact) {
  useEffect(() => {
    if (!enabled || compact || !matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const page = root.current
    const scene = page.querySelector('.scene')
    const light = page.querySelector('.glint')
    const dial = page.querySelector('.dial')
    let frame, magnet, point
    function paint() {
      frame = 0
      const { clientX, clientY, target } = point
      const button = target.closest?.('.action, .text-link, .motion, .blueprint button')
      const box = button?.getBoundingClientRect()
      if (button !== magnet) magnet?.style.removeProperty('translate')
      magnet = button
      if (button) {
        const x = (clientX - box.left - box.width / 2) * .075
        const y = (clientY - box.top - box.height / 2) * .14
        button.style.translate = x.toFixed(2) + 'px ' + y.toFixed(2) + 'px'
      }
      if (active !== 'home') return
      const x = clientX / innerWidth - .5
      const y = clientY / innerHeight - .5
      scene.style.transform = 'perspective(1050px) translate3d(' + x * 26 + 'px,' + y * 18 +
        'px,0) rotateY(' + x * 12 + 'deg) rotateX(' + -y * 10 + 'deg)'
      light.style.translate = x * 90 + '% ' + y * 32 + '%'
      dial.style.translate = -x * 14 + 'px ' + -y * 10 + 'px'
    }
    function move(e) {
      if (e.pointerType === 'touch') return
      point = e
      if (!frame) frame = requestAnimationFrame(paint)
    }
    function reset() {
      cancelAnimationFrame(frame)
      frame = 0
      magnet?.style.removeProperty('translate')
      scene.style.removeProperty('transform')
      light.style.removeProperty('translate')
      dial.style.removeProperty('translate')
    }
    window.addEventListener('pointermove', move)
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    window.addEventListener('keydown', reset)
    return () => {
      window.removeEventListener('pointermove', move)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      window.removeEventListener('keydown', reset)
      reset()
    }
  }, [root, enabled, active, compact])
}

// Keep actual anchors for keyboard, modifier clicks, new tabs and static hosting.
export function useDeparture(root, enabled) {
  const pending = useRef(null)
  useEffect(() => {
    const page = root.current
    function reset() {
      clearTimeout(pending.current)
      pending.current = null
      page.removeAttribute('data-leaving')
    }
    window.addEventListener('pageshow', reset)
    return () => {
      window.removeEventListener('pageshow', reset)
      reset()
    }
  }, [root, enabled])

  return event => {
    const link = event.target.closest('a')
    if (!enabled || !link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        link.getAttribute('href') !== import.meta.env.BASE_URL + 'more/') return
    event.preventDefault()
    if (pending.current !== null) return
    root.current.dataset.leaving = 'true'
    pending.current = setTimeout(() => location.assign(link.href), 260)
  }
}
