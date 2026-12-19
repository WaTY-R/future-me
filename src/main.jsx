import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/space-grotesk'
import '@fontsource/barlow-condensed/latin-800.css'
import '@fontsource/ibm-plex-mono/latin-500.css'
import './base.css'
import Home from './Home'
import { Arrow, Brand } from './Controls'

// Vite resolves these optional files at build time, even on a main-only checkout.
const pages = import.meta.glob('./more/MorePage.jsx')
const styles = import.meta.glob('./more/more.css')
const loadMore = pages['./more/MorePage.jsx']
const MorePage = loadMore && lazy(async () => {
  const [page] = await Promise.all([loadMore(), styles['./more/more.css']?.()])
  return page
})

function Notice({ missing = false }) {
  return (
    <main className="notice">
      <Brand />
      <div>
        <p className="eyebrow">{missing ? '404' : 'WaTY / More'}</p>
        <h1>{missing ? 'Page not found' : 'In progress'}</h1>
        {!missing && <p>I’m putting together a closer look at what I’m learning and where I want to go.</p>}
        <a href={import.meta.env.BASE_URL} className="action"><Arrow direction="left" /> Back home</a>
      </div>
    </main>
  )
}

function route() {
  const path = location.pathname.slice(import.meta.env.BASE_URL.length)
    .replace(/index\.html$/, '').replace(/\/+$/, '')
  if (!path) return <Home />
  if (path === 'more') {
    // The standalone module uses "#/" for links back to the introduction.
    function followHomeLink() {
      if (location.hash === '#/') location.replace(import.meta.env.BASE_URL)
    }
    window.addEventListener('hashchange', followHomeLink)
    followHomeLink()
    document.title = 'More — WaTY / Davit Ayvazyan'
    if (!MorePage) return <Notice />
    return (
      <main>
        <Suspense fallback={<p role="status">Loading…</p>}>
          <MorePage />
        </Suspense>
      </main>
    )
  }
  document.title = 'Page not found — WaTY'
  return <Notice missing />
}

createRoot(document.getElementById('root')).render(<StrictMode>{route()}</StrictMode>)
