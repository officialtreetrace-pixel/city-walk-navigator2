export const PASSWORD_RULES = [
  { id: 'len', label: '10+ characters', test: (p) => p.length >= 10 },
  { id: 'upper', label: 'Uppercase letter', test: (p) => /[A-Z]/.test(p) },
  { id: 'lower', label: 'Lowercase letter', test: (p) => /[a-z]/.test(p) },
  { id: 'num', label: 'Number', test: (p) => /\d/.test(p) },
  { id: 'sym', label: 'Symbol', test: (p) => /[^A-Za-z0-9]/.test(p) },
  { id: 'common', label: 'No common words', test: (p) => !/password|123456|qwerty|citywalk|abuja/i.test(p) },
]
export const passedRules = (p) => PASSWORD_RULES.filter((r) => r.test(p)).length
export const isStrong = (p) => passedRules(p) === PASSWORD_RULES.length
// 0 (empty) to 4 (strong)
export function strengthLevel(p) {
  if (!p) return 0
  const n = passedRules(p)
  if (n <= 2) return 1
  if (n <= 4) return 2
  return n === 5 ? 3 : 4
}
export async function hashPassword(p) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(p))
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('')
}
