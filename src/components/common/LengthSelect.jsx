import { useId } from 'react'
import { parseLength, practiceLengths } from '../../data/practiceLengths.js'

// The dropdown for how many questions a session has.
export default function LengthSelect({ value, onChange }) {
  const id = useId()
  return (
    <div className="length-select">
      <label htmlFor={id}>Number of questions</label>
      <select id={id} value={String(value)} onChange={(event) => onChange(parseLength(event.target.value))}>
        {practiceLengths.map((option) => <option key={option.value} value={String(option.value)}>{option.label}</option>)}
      </select>
    </div>
  )
}
