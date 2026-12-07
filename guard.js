// Only show the site when it is served over http(s), not opened as a file.
if (location.protocol === 'file:') {
  window.stop()
  document.documentElement.innerHTML = `
    <head><meta charset="UTF-8"><title>Start the server</title></head>
    <body style="font-family:system-ui,sans-serif;max-width:34rem;margin:15vh auto;padding:0 1.5rem;line-height:1.6;color:#111">
      <h1 style="font-size:1.6rem">This site needs a server</h1>
      <p>It can’t be opened as a file. Start a local server, then open the address it shows.</p>
      <p><strong>Terminal:</strong> <code>python3 -m http.server 8000</code> in this folder, then visit <code>http://localhost:8000</code></p>
      <p><strong>VS Code:</strong> right-click <code>index.html</code> → Open with Live Server</p>
    </body>`
}

/* ===== Creative <-> Professional switch with splash ===== */
;(() => {
  if (location.protocol === 'file:') return
  const SRC = document.currentScript && document.currentScript.src
  if (!SRC) return
  const root = new URL('.', SRC).pathname
  const inCreative = location.pathname.startsWith(root + 'creative/')
  let rel = location.pathname.slice(root.length)
  rel = inCreative ? rel.slice('creative/'.length) : 'creative/' + rel // open the matching page on the other site
  if (rel === '' || rel.endsWith('/')) rel += 'index.html'
  const target = new URL(rel, SRC).href
  const COLOR = inCreative ? '#42c6ee' : '#06082d' // splash takes the destination's mood
  const KEY = 'joshway-switch'
  const EASE = 'cubic-bezier(.65, 0, .35, 1)'
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
  const clip = (r, x, y) => `circle(${r} at ${x}px ${y}px)`
  const overlay = (color) => {
    const el = document.createElement('div')
    el.dataset.splash = ''
    el.setAttribute('aria-hidden', 'true')
    el.style.cssText = `position:fixed;inset:0;z-index:2147483000;pointer-events:none;background:${color}`
    return el
  }

  /* Arriving: the colour shrinks back to where the button was */
  let stored = null
  try { stored = JSON.parse(sessionStorage.getItem(KEY)); sessionStorage.removeItem(KEY) } catch {}
  if (stored && !reduce) {
    const el = overlay(stored.color)
    el.style.clipPath = clip('150vmax', stored.x, stored.y)
    document.documentElement.append(el)
    addEventListener('load', () => setTimeout(() => {
      el.animate(
        [{ clipPath: clip('150vmax', stored.x, stored.y) }, { clipPath: clip('0px', stored.x, stored.y) }],
        { duration: 750, easing: EASE, fill: 'forwards' },
      ).finished.then(() => el.remove())
    }, 120), { once: true })
    setTimeout(() => el.remove(), 4000)
  }
  addEventListener('pageshow', (e) => { if (e.persisted) document.querySelectorAll('[data-splash]').forEach((el) => el.remove()) })

  /* The button */
  addEventListener('DOMContentLoaded', () => {
    const style = document.createElement('style')
    style.textContent = `
      .mode-switch{position:fixed;right:1.25rem;bottom:1.25rem;z-index:50;display:inline-flex;align-items:center;gap:.65rem;
        padding:1rem 1.45rem;border:2px solid currentColor;border-radius:999px;font:800 .9rem/1 'Rethink Sans',system-ui,sans-serif;letter-spacing:.08em;
        text-transform:uppercase;text-decoration:none;color:#fff;background:#111;box-shadow:0 10px 30px rgba(0,0,0,.28);
        transition:transform .25s ease,box-shadow .25s ease}
      .mode-switch i{font-style:normal;font-size:1rem;color:#42c6ee;transition:transform .6s cubic-bezier(.2,.8,.2,1)}
      .mode-switch:hover{transform:translateY(-3px);box-shadow:0 16px 36px rgba(0,0,0,.35)}
      .mode-switch:hover i{transform:rotate(180deg) scale(1.3)}
      .mode-switch:focus-visible{outline:3px solid #111a3c;outline-offset:3px;box-shadow:0 0 0 6px #fff}
      .mode-switch--creative{background:#fff;color:#06082d;border-color:#06082d}
      .mode-switch--creative i{color:#ff6b4a}
      .mode-hint{position:fixed;right:1.25rem;bottom:10.25rem;z-index:51;display:flex;align-items:flex-start;gap:.35rem;
        max-width:min(17rem,calc(100vw - 2.5rem));padding:.85rem .6rem .85rem 1.1rem;border:2px solid #06082d;border-radius:1rem;
        background:#fff;color:#06082d;font:700 1rem/1.4 'Rethink Sans',system-ui,sans-serif;box-shadow:0 12px 30px rgba(0,0,0,.25);
        opacity:0;transform:translateY(10px) scale(.92);transform-origin:85% 100%;transition:opacity .35s ease,transform .45s cubic-bezier(.2,1.4,.4,1)}
      .mode-hint.is-shown{opacity:1;transform:none}
      .mode-hint__arrow{position:absolute;top:calc(100% + 2px);right:1.6rem;width:72px;height:80px;overflow:visible;pointer-events:none}
      .mode-hint__arrow path{fill:none;stroke-linecap:round;stroke-linejoin:round}
      .mode-hint__arrow .halo{stroke:#fff;stroke-width:9}
      .mode-hint__arrow .ink{stroke:#06082d;stroke-width:4}
      .mode-hint__arrow .line{stroke-dasharray:1;stroke-dashoffset:1}
      .mode-hint__arrow .head{opacity:0}
      .mode-hint.is-shown .mode-hint__arrow .line{transition:stroke-dashoffset .9s cubic-bezier(.45,0,.3,1) .35s;stroke-dashoffset:0}
      .mode-hint.is-shown .mode-hint__arrow .head{transition:opacity .2s ease 1.2s;opacity:1}
      .mode-hint a{color:inherit;text-decoration:none;padding:.1rem 0}
      .mode-hint a:hover{text-decoration:underline}
      .mode-hint button{flex:none;display:grid;place-items:center;width:2.25rem;height:2.25rem;margin:-.35rem 0;border:0;border-radius:50%;
        background:transparent;color:#06082d;font:700 1.35rem/1 system-ui,sans-serif;cursor:pointer}
      .mode-hint button:hover{background:#e8ecf5}
      .mode-hint a:focus-visible,.mode-hint button:focus-visible{outline:3px solid #06082d;outline-offset:2px}
      @media (prefers-reduced-motion: reduce){.mode-hint{transition:opacity .2s ease;transform:none}
        .mode-hint__arrow .line,.mode-hint__arrow .head{transition:none!important;stroke-dashoffset:0;opacity:1}}`
    document.head.append(style)
    const a = document.createElement('a')
    a.className = 'mode-switch' + (inCreative ? ' mode-switch--creative' : '')
    a.href = target
    a.innerHTML = (inCreative ? 'Switch to professional' : 'Switch to creative') + ' <i aria-hidden="true">✦</i>'
    document.body.append(a)

    /* A speech bubble with a swirly arrow pointing at "Switch to creative" (professional pages only, until dismissed this visit) */
    const HINT_KEY = 'joshway-hint-dismissed'
    let hintGone = inCreative
    try { hintGone = hintGone || sessionStorage.getItem(HINT_KEY) === '1' } catch {}
    let hint = null
    const dismissHint = () => {
      try { sessionStorage.setItem(HINT_KEY, '1') } catch {}
      if (!hint) return
      const h = hint; hint = null
      h.classList.remove('is-shown')
      setTimeout(() => h.remove(), 400)
    }
    if (!hintGone) {
      hint = document.createElement('div')
      hint.className = 'mode-hint'
      hint.setAttribute('role', 'note')
      const swirl = 'M14 2 C 4 20, 8 38, 26 38 C 44 38, 46 18, 32 16 C 16 14, 14 40, 30 54 C 40 63, 50 68, 56 76', head = 'M44 72 L57 77 L56 63'
      hint.innerHTML = '<a tabindex="-1">Click here for a more interactive experience!</a>' +
        '<button type="button" aria-label="Close this tip">×</button>' +
        '<svg class="mode-hint__arrow" viewBox="0 0 72 80" aria-hidden="true">' +
        `<path class="halo line" pathLength="1" d="${swirl}"/><path class="halo head" d="${head}"/>` +
        `<path class="ink line" pathLength="1" d="${swirl}"/><path class="ink head" d="${head}"/></svg>`
      hint.querySelector('a').href = target
      hint.querySelector('a').addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
        e.preventDefault(); dismissHint(); a.click()
      })
      hint.querySelector('button').addEventListener('click', dismissHint)
      document.body.append(hint)
      setTimeout(() => hint && hint.classList.add('is-shown'), 1200)
    }

    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return
      e.preventDefault()
      dismissHint()
      const r = a.getBoundingClientRect()
      const x = r.left + r.width / 2, y = r.top + r.height / 2
      try { sessionStorage.setItem(KEY, JSON.stringify({ x, y, color: COLOR })) } catch {}
      if (reduce) { location.href = target; return }
      const el = overlay(COLOR)
      el.style.clipPath = clip('0px', x, y)
      document.documentElement.append(el)
      el.animate(
        [{ clipPath: clip('0px', x, y) }, { clipPath: clip('150vmax', x, y) }],
        { duration: 650, easing: EASE, fill: 'forwards' },
      ).finished.then(() => { location.href = target })
    })
  })
})()
