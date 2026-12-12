import { createContext } from 'react'

// Lets lesson text link to other lessons without passing `navigate` through every block.
export const NotesNavigationContext = createContext(() => {})
