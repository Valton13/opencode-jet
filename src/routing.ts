import type { MouseEvent } from 'react'
import { useSyncExternalStore } from 'react'
import { aircraftById } from './data/aircraft'

const routeEvent = 'airpower:route'
const snapshot = () => location.hash
function subscribe(notify: () => void) {
  window.addEventListener('hashchange', notify)
  window.addEventListener('popstate', notify)
  window.addEventListener(routeEvent, notify)
  return () => {
    window.removeEventListener('hashchange', notify)
    window.removeEventListener('popstate', notify)
    window.removeEventListener(routeEvent, notify)
  }
}

export function useRoute() {
  return useSyncExternalStore(subscribe, snapshot)
}

export function jetFromHash(hash: string) {
  const id = /^#\/jet\/([a-z0-9-]+)$/.exec(hash)?.[1]
  return id ? aircraftById.get(id) : undefined
}

export function openJetLink(event: MouseEvent<HTMLAnchorElement>) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  event.preventDefault()
  history.pushState({ airpowerDetail: true }, '', event.currentTarget.hash)
  window.dispatchEvent(new Event(routeEvent))
}

export function replaceJet(id: string) {
  replaceRouteHash(`#/jet/${id}`)
}

export function replaceRouteHash(hash: string) {
  if (location.hash === hash) return
  history.replaceState(history.state, '', hash)
  window.dispatchEvent(new Event(routeEvent))
}

export function closeJet() {
  if (history.state?.airpowerDetail) {
    history.back()
  } else {
    history.replaceState(null, '', '#fleet')
    window.dispatchEvent(new Event(routeEvent))
    document.getElementById('fleet')?.scrollIntoView()
  }
}
