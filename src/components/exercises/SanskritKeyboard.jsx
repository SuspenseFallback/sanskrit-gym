import {
  consonantRows,
  insertAtSelection,
  lastSequenceLength,
  semivowelKeys,
  sequenceToInsert,
  sibilantKeys,
  vowelKeys,
} from './keyboardLayout.js'

// The अं and अः keys add a mark to the letter before, so they say so in their tooltip.
const KEY_HINTS = {
  aM: 'Anusvāra: adds ं to the letter before (or अं on its own)',
  aH: 'Visarga: adds ः to the letter before (or अः on its own)',
}

function CharacterButton({ character, sequence, isVowel = false, disabled, onInsert, className = '' }) {
  return (
    <button
      type="button"
      className={`keyboard-key ${className}`}
      title={KEY_HINTS[sequence] ?? `${character} · on a keyboard, type ${sequence}`}
      disabled={disabled}
      onMouseDown={(event) => event.preventDefault()}
      onClick={() => onInsert(sequence, isVowel)}
      aria-label={`Insert ${character}`}
    >
      <span className="keyboard-key-glyph" lang="sa">{character}</span>
    </button>
  )
}

// On touch devices, focusing the text field opens the system keyboard on top of this one,
// so only move focus back when the field already had it or the device has a fine pointer.
function shouldRestoreFocus(input) {
  if (!input) return false
  if (document.activeElement === input) return true
  return window.matchMedia?.('(pointer: fine)').matches ?? true
}

export default function SanskritKeyboard({ value, onChange, inputRef, disabled = false }) {
  function currentSelection() {
    const input = inputRef?.current
    // An unfocused field may report a stale caret, so append at the end instead.
    if (!input || document.activeElement !== input) return { start: value.length, end: value.length }
    return { start: input.selectionStart ?? value.length, end: input.selectionEnd ?? value.length }
  }

  function applyEdit(start, end, insertedText) {
    const input = inputRef?.current
    const restoreFocus = shouldRestoreFocus(input)
    const insertion = insertAtSelection(value, start, end, insertedText)

    onChange(insertion.value)
    if (!restoreFocus) return
    requestAnimationFrame(() => {
      input.focus()
      input.setSelectionRange(insertion.cursor, insertion.cursor)
    })
  }

  function insertKey(sequence, isVowel) {
    if (disabled) return
    const { start, end } = currentSelection()
    applyEdit(start, end, sequenceToInsert(value.slice(0, start), sequence, isVowel))
  }

  function deleteBackward() {
    if (disabled) return
    const { start, end } = currentSelection()
    if (start === 0 && end === 0) return

    if (start !== end) {
      applyEdit(start, end, '')
      return
    }

    applyEdit(start - lastSequenceLength(value.slice(0, start)), end, '')
  }

  function clearText() {
    if (disabled || !value) return
    applyEdit(0, value.length, '')
  }

  return (
    <section className={`sanskrit-keyboard ${disabled ? 'is-disabled' : ''}`} aria-label="Sanskrit character keyboard" data-no-gloss>
      <div className="keyboard-section">
        <h3 className="keyboard-section-title"><span lang="sa">स्वराः</span> Vowels <span className="keyboard-section-hint">After a consonant, a vowel joins it as a vowel sign</span></h3>
        <div className="keyboard-vowels">
          {vowelKeys.map((key) => (
            <CharacterButton key={key.character} {...key} isVowel disabled={disabled} onInsert={insertKey} />
          ))}
        </div>
      </div>

      <div className="keyboard-section consonant-section">
        <h3 className="keyboard-section-title"><span lang="sa">व्यञ्जनानि</span> Consonants</h3>
        <div className="keyboard-consonants">
          {consonantRows.map((row, rowIndex) => (
            <div className="keyboard-row" key={`row-${rowIndex + 1}`}>
              {row.map((key) => <CharacterButton key={key.character} {...key} disabled={disabled} onInsert={insertKey} />)}
              {semivowelKeys[rowIndex] && (
                <CharacterButton {...semivowelKeys[rowIndex]} className="keyboard-key-semivowel" disabled={disabled} onInsert={insertKey} />
              )}
              {sibilantKeys[rowIndex] && (
                <CharacterButton {...sibilantKeys[rowIndex]} className="keyboard-key-sibilant" disabled={disabled} onInsert={insertKey} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="keyboard-actions">
        <button type="button" className="keyboard-action" disabled={disabled} onMouseDown={(event) => event.preventDefault()} onClick={deleteBackward}>
          <span aria-hidden="true">⌫</span> Backspace
        </button>
        <button type="button" className="keyboard-action" disabled={disabled} onMouseDown={(event) => event.preventDefault()} onClick={clearText}>Clear all</button>
      </div>
    </section>
  )
}
