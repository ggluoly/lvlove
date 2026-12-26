export const LETTER_GATE_QUESTION = '恋爱纪念日？'
export const LETTER_GATE_ANSWER = '中秋节'
const LETTER_GATE_STORAGE_KEY = 'lvlin:letter-gate-unlocked'

type ReadableStorage = Pick<Storage, 'getItem'>
type WritableStorage = Pick<Storage, 'setItem'>

function defaultSessionStorage() {
  return typeof window === 'undefined' ? null : window.sessionStorage
}

export function isLetterGateAnswer(value: string) {
  return value.trim() === LETTER_GATE_ANSWER
}

export function isLetterGateUnlocked(storage: ReadableStorage | null = defaultSessionStorage()) {
  try {
    return storage?.getItem(LETTER_GATE_STORAGE_KEY) === '1'
  } catch {
    return false
  }
}

export function rememberLetterGateUnlocked(storage: WritableStorage | null = defaultSessionStorage()) {
  try {
    storage?.setItem(LETTER_GATE_STORAGE_KEY, '1')
  } catch {
    // Storage can be unavailable in restricted browsing contexts.
  }
}
