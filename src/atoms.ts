import { atom } from 'jotai'
import { queryClientAtom } from 'jotai-tanstack-query'

// Example atoms
export const countAtom = atom(0)

// Export queryClientAtom for use with jotai-tanstack-query
export { queryClientAtom }

