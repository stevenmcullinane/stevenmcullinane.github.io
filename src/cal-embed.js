const EVENTS = {
  consult: {
    calLink: 'steven-cullinane-zynyth/initial-consultation',
    selector: '#cal-consult',
  },
  session: {
    calLink: 'steven-cullinane-zynyth/hour-session',
    selector: '#cal-session',
  },
}

;(function (C, A, L) {
  let p = function (a, ar) {
    a.q.push(ar)
  }
  let d = C.document
  C.Cal =
    C.Cal ||
    function () {
      let cal = C.Cal
      let ar = arguments
      if (!cal.loaded) {
        cal.ns = {}
        cal.q = cal.q || []
        d.head.appendChild(d.createElement('script')).src = A
        cal.loaded = true
      }
      if (ar[0] === L) {
        const api = function () {
          p(api, arguments)
        }
        const namespace = ar[1]
        api.q = api.q || []
        if (typeof namespace === 'string') {
          cal.ns[namespace] = cal.ns[namespace] || api
          p(cal.ns[namespace], ar)
          p(cal, ['initNamespace', namespace])
        } else p(cal, ar)
        return
      }
      p(cal, ar)
    }
})(window, 'https://app.cal.com/embed/embed.js', 'init')

const loaded = new Set()

function currentEvent() {
  return location.hash === '#session' ? 'session' : 'consult'
}

function loadEvent(key) {
  if (loaded.has(key)) return
  const event = EVENTS[key]
  Cal('init', key, { origin: 'https://cal.com' })
  Cal.ns[key]('inline', {
    elementOrSelector: event.selector,
    calLink: event.calLink,
    config: { layout: 'month_view' },
  })
  Cal.ns[key]('ui', {
    theme: 'light',
    styles: { branding: { brandColor: '#6f8f78' } },
    hideEventTypeDetails: false,
    layout: 'month_view',
  })
  loaded.add(key)
}

function showEvent(key) {
  const next = EVENTS[key] ? key : 'consult'

  document.querySelectorAll('[data-event]').forEach((button) => {
    const active = button.dataset.event === next
    button.classList.toggle('is-active', active)
    button.setAttribute('aria-pressed', String(active))
  })

  document.querySelectorAll('.cal-panel').forEach((panel) => {
    panel.hidden = panel.dataset.calPanel !== next
  })

  document.querySelectorAll('[data-fallback]').forEach((link) => {
    link.hidden = link.dataset.fallback !== next
  })

  loadEvent(next)
}

document.querySelectorAll('[data-event]').forEach((button) => {
  button.addEventListener('click', () => {
    const key = button.dataset.event
    if (location.hash !== `#${key}`) {
      history.replaceState(null, '', `#${key}`)
    }
    showEvent(key)
  })
})

window.addEventListener('hashchange', () => {
  showEvent(currentEvent())
})

showEvent(currentEvent())
