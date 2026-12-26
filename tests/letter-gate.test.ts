import { describe, expect, it } from 'vitest'
import {
  isLetterGateAnswer,
  isLetterGateUnlocked,
  rememberLetterGateUnlocked,
} from '../src/utils/letter-gate'

function createMemoryStorage() {
  const values = new Map<string, string>()
  return {
    getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value) },
  }
}

describe('信件统一解锁', () => {
  it('统一答案忽略首尾空白，错误答案不通过', () => {
    expect(isLetterGateAnswer(' 中秋节 ')).toBe(true)
    expect(isLetterGateAnswer('中秋')).toBe(false)
    expect(isLetterGateAnswer('')).toBe(false)
  })

  it('解锁状态写入会话存储后，后续打开信件仍保持解锁', () => {
    const storage = createMemoryStorage()
    expect(isLetterGateUnlocked(storage)).toBe(false)
    rememberLetterGateUnlocked(storage)
    expect(isLetterGateUnlocked(storage)).toBe(true)
  })

  it('会话存储不可用时安全降级为未解锁且不抛错', () => {
    const blocked = {
      getItem: () => { throw new Error('blocked') },
      setItem: () => { throw new Error('blocked') },
    }
    expect(isLetterGateUnlocked(blocked)).toBe(false)
    expect(() => rememberLetterGateUnlocked(blocked)).not.toThrow()
    expect(isLetterGateUnlocked(null)).toBe(false)
  })
})
