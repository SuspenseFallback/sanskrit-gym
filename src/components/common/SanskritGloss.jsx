import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { wordAtPoint } from '../../utils/devanagariWords.js'
import { describeSanskrit } from '../../utils/wordInfo.js'

const OPEN_DELAY_MS = 350
const SWITCH_DELAY_MS = 120
// Time to cross the gap from a word to its tooltip. Started once when the pointer leaves the
// word and never restarted, so the tooltip closes on time even while the pointer keeps moving.
const CLOSE_DELAY_MS = 150
// Matches the gloss-out animation in App.css.
const FADE_MS = 120
const EDGE_GAP = 8
// Taps on these keep their usual behaviour on touch screens; the tooltip never opens over them.
const INTERACTIVE = 'a, button, summary, label, input, select, textarea, [role="button"], [contenteditable="true"]'

function GlossEntry({ info, label, isSentence }) {
  return (
    <div className={`gloss-entry ${isSentence ? 'is-sentence' : ''}`}>
      {isSentence && <p className="gloss-label">{label}</p>}
      <p className="gloss-sanskrit" lang="sa">{info.text}</p>
      <p className="gloss-iast" lang="sa-Latn">{info.iast}</p>
      {!isSentence && <p className="gloss-itrans">type: <code>{info.itrans}</code></p>}
    </div>
  )
}

// Shows a transliteration tooltip for any Devanagari word the pointer
// rests on (or that is tapped on a touch screen). Mounted once for the whole site, so no page
// needs to opt in. Elements marked data-no-gloss are skipped; inside an element marked
// data-gloss-sentence, the whole sentence is offered too.
export default function SanskritGloss() {
  const [gloss, setGloss] = useState(null)
  const [position, setPosition] = useState(null)
  const [closing, setClosing] = useState(false)
  const tooltipRef = useRef(null)
  const glossRef = useRef(null)
  const pendingRef = useRef(null)
  const openTimer = useRef(0)
  const closeTimer = useRef(0)
  const fadeTimer = useRef(0)
  const closingRef = useRef(false)

  useEffect(() => {
    let lastMove = 0
    let trailingMove = 0
    let touchStart = null

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    const cancelOpen = () => {
      window.clearTimeout(openTimer.current)
      pendingRef.current = null
    }
    // Keeps the tooltip: stops a pending close and brings it back if it is fading out.
    const keepOpen = () => {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = 0
      if (!closingRef.current) return
      window.clearTimeout(fadeTimer.current)
      closingRef.current = false
      setClosing(false)
    }
    const remove = () => {
      window.clearTimeout(fadeTimer.current)
      closingRef.current = false
      glossRef.current = null
      setClosing(false)
      setGloss(null)
    }
    const open = (hit) => {
      cancelOpen()
      keepOpen()
      glossRef.current = hit
      setGloss(hit)
    }
    // Fades the tooltip out; `instant` removes it at once (used when the page scrolls).
    const close = ({ instant = false } = {}) => {
      cancelOpen()
      window.clearTimeout(closeTimer.current)
      closeTimer.current = 0
      if (!glossRef.current) return
      if (instant || reducedMotion?.matches) {
        remove()
        return
      }
      if (closingRef.current) return
      closingRef.current = true
      setClosing(true)
      fadeTimer.current = window.setTimeout(remove, FADE_MS)
    }
    const closeInstantly = () => close({ instant: true })
    const scheduleClose = () => {
      cancelOpen()
      if (!glossRef.current || closingRef.current || closeTimer.current) return
      closeTimer.current = window.setTimeout(() => close(), CLOSE_DELAY_MS)
    }
    const sameWord = (a, b) => a && b && a.node === b.node && a.key === b.key

    function handleHover(x, y, target) {
      if (tooltipRef.current?.contains(target)) {
        if (!closingRef.current) keepOpen()
        return
      }
      if (target?.closest?.('[data-no-gloss]')) {
        scheduleClose()
        return
      }
      const hit = wordAtPoint(x, y)
      if (!hit) {
        scheduleClose()
        return
      }
      if (sameWord(glossRef.current, hit)) {
        cancelOpen()
        keepOpen()
        return
      }
      // Moving onto another word: the tooltip stays until it switches to the new one.
      if (glossRef.current && !closingRef.current) {
        window.clearTimeout(closeTimer.current)
        closeTimer.current = 0
      }
      if (sameWord(pendingRef.current, hit)) return
      window.clearTimeout(openTimer.current)
      pendingRef.current = hit
      openTimer.current = window.setTimeout(() => open(hit), glossRef.current ? SWITCH_DELAY_MS : OPEN_DELAY_MS)
    }

    // At most one hit test every 30 ms, plus one after the pointer stops.
    function onPointerMove(event) {
      if (event.pointerType === 'touch') return
      const { clientX, clientY, target } = event
      window.clearTimeout(trailingMove)
      const now = performance.now()
      if (now - lastMove >= 30) {
        lastMove = now
        handleHover(clientX, clientY, target)
      } else {
        trailingMove = window.setTimeout(() => handleHover(clientX, clientY, target), 30)
      }
    }

    function onPointerDown(event) {
      touchStart = event.pointerType === 'touch' ? { x: event.clientX, y: event.clientY, time: Date.now() } : null
    }

    // A tap (not a scroll) on Sanskrit text opens the tooltip on touch screens.
    function onPointerUp(event) {
      if (event.pointerType !== 'touch' || !touchStart) return
      const moved = Math.hypot(event.clientX - touchStart.x, event.clientY - touchStart.y)
      const quick = Date.now() - touchStart.time < 600
      touchStart = null
      if (tooltipRef.current?.contains(event.target)) return
      if (moved > 10 || !quick) return
      if (event.target?.closest?.(`${INTERACTIVE}, [data-no-gloss]`)) {
        close()
        return
      }
      const hit = wordAtPoint(event.clientX, event.clientY)
      if (hit && !sameWord(glossRef.current, hit)) open(hit)
      else close()
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') close()
    }

    // The pointer left the window.
    function onPointerOut(event) {
      if (!event.relatedTarget && event.pointerType !== 'touch') scheduleClose()
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerdown', onPointerDown, { passive: true })
    document.addEventListener('pointerup', onPointerUp)
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerout', onPointerOut)
    window.addEventListener('scroll', closeInstantly, { capture: true, passive: true })
    window.addEventListener('resize', closeInstantly)
    return () => {
      window.clearTimeout(trailingMove)
      cancelOpen()
      window.clearTimeout(closeTimer.current)
      window.clearTimeout(fadeTimer.current)
      document.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('pointerup', onPointerUp)
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerout', onPointerOut)
      window.removeEventListener('scroll', closeInstantly, { capture: true })
      window.removeEventListener('resize', closeInstantly)
    }
  }, [])

  // Place the tooltip above the word (below it if there is no room), kept inside the window.
  useLayoutEffect(() => {
    if (!gloss || !tooltipRef.current) return
    const { width, height } = tooltipRef.current.getBoundingClientRect()
    const { rect } = gloss
    const above = rect.top - height - EDGE_GAP
    const top = above >= EDGE_GAP ? above : Math.min(rect.bottom + EDGE_GAP, window.innerHeight - height - EDGE_GAP)
    const centred = rect.left + rect.width / 2 - width / 2
    const left = Math.max(EDGE_GAP, Math.min(centred, window.innerWidth - width - EDGE_GAP))
    setPosition({ top, left, below: above < EDGE_GAP })
  }, [gloss])

  if (!gloss) return null

  const wordInfo = describeSanskrit(gloss.word)
  const sentenceInfo = gloss.sentence && gloss.sentence !== gloss.word ? describeSanskrit(gloss.sentence) : null

  return (
    <div
      ref={tooltipRef}
      className={`sanskrit-gloss ${position?.below ? 'is-below' : ''} ${closing ? 'is-closing' : ''}`}
      role="dialog"
      aria-label={`Sanskrit: ${wordInfo.iast}`}
      style={position ? { top: position.top, left: position.left } : { top: -9999, left: -9999 }}
    >
      <GlossEntry info={wordInfo} />
      {sentenceInfo && (
        <GlossEntry info={sentenceInfo} label="Whole sentence" isSentence />
      )}
    </div>
  )
}
