import { useEffect, useRef, useState } from 'react'

export function Arrow({ direction = 'right' }) {
  return (
    <svg className={'arrow ' + direction} aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path stroke="currentColor" strokeWidth="1.8" d="M2 12h19m-8-8 8 8-8 8" />
    </svg>
  )
}

export function Brand() {
  return (
    <a href={import.meta.env.BASE_URL + '#home'} className="brand" aria-label="Future Me home">
      <img src={import.meta.env.BASE_URL + 'mark.svg'} width="42" height="28" alt="" />
      Future <span>/</span> Me
    </a>
  )
}

export function useMotion() {
  const [media] = useState(() => matchMedia('(prefers-reduced-motion: reduce)'))
  const [reduced, setReduced] = useState(media.matches)
  const [paused, setPaused] = useState(() => {
    try { return localStorage.getItem('future-me:pause-motion') === 'true' }
    catch { return false }
  })

  useEffect(() => {
    const update = () => setReduced(media.matches)
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [media])

  const enabled = !reduced && !paused
  useEffect(() => {
    document.documentElement.classList.toggle('animated', enabled)
    return () => document.documentElement.classList.remove('animated')
  }, [enabled])

  function toggle() {
    setPaused(!paused)
    try { localStorage.setItem('future-me:pause-motion', String(!paused)) }
    catch { /* The toggle still works for this visit. */ }
  }
  return { enabled, reduced, toggle }
}

const sections = ['Home', 'About', 'Future']

export function Header({ active, motion }) {
  const [open, setOpen] = useState(false)
  const menu = useRef(null)
  const header = useRef(null)

  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        menu.current.focus()
      } else if (!header.current.contains(event.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('keydown', dismiss)
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    return () => {
      document.removeEventListener('keydown', dismiss)
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
    }
  }, [open])

  return (
    <header ref={header} className={'masthead' + (open ? ' expanded' : '')}
      onClick={event => { if (event.target.closest('a')) setOpen(false) }}>
      <div className="progress" aria-hidden="true" />
      <Brand />
      <button ref={menu} className="menu-button" aria-controls="navigation"
        aria-expanded={open} aria-label="Menu" onClick={() => setOpen(!open)}>
        <span /><span />
      </button>
      <nav id="navigation" aria-label="Main">
        {sections.map(label => (
          <a key={label} href={'#' + label.toLowerCase()}
            aria-current={active === label.toLowerCase() ? 'location' : undefined}>{label}</a>
        ))}
        <a href={import.meta.env.BASE_URL + 'more/'}>More <Arrow direction="diagonal" /></a>
      </nav>
      {motion.reduced ? (
        <span className="motion">Motion off</span>
      ) : (
        <button className="motion" aria-label="Motion" aria-pressed={motion.enabled} onClick={motion.toggle}>
          <span className="signal" aria-hidden="true"><i /><i /><i /><i /><i /></span>
          Motion {motion.enabled ? 'on' : 'off'}
        </button>
      )}
    </header>
  )
}
