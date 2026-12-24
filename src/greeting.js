// The whole message travels inside the link, after the "#". Browsers never send that part
// to a server, so nothing is stored anywhere: whoever has the link can read the message.
export const LIMITS = { to: 40, message: 200, from: 40 }

const clean = (value, max) =>
  typeof value === 'string'
    ? Array.from(value.replace(/\s+/g, ' ').replace(/[\u0000-\u001f\u007f]/g, '').trim()).slice(0, max).join('')
    : ''

export const cleanGreeting = (greeting) => ({
  to: clean(greeting?.to, LIMITS.to),
  message: clean(greeting?.message, LIMITS.message),
  from: clean(greeting?.from, LIMITS.from)
})

export function createLink(greeting) {
  const { to, message, from } = cleanGreeting(greeting)
  const bytes = new TextEncoder().encode(JSON.stringify([to, message, from]))
  const code = btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
  return `${window.location.origin}${window.location.pathname}#m=${code}`
}

// Returns null when the link has no message, or a damaged one
export function readLink(hash = window.location.hash) {
  const code = hash.match(/^#m=([\w-]+)/)?.[1]
  if (!code) return null
  try {
    const bytes = Uint8Array.from(atob(code.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))
    const [to, message, from] = JSON.parse(new TextDecoder().decode(bytes))
    const greeting = cleanGreeting({ to, message, from })
    return greeting.message ? greeting : null
  } catch {
    return null
  }
}

// Text for inside the globe. Its fonts have no emoji or symbols, and only Latin, Greek and
// Cyrillic letters. Anything else is still shown in full in the greeting on the page.
export function globeText(text = '') {
  const plain = text
    .replace(/[\p{Extended_Pictographic}\p{Emoji_Modifier}\p{Regional_Indicator}\p{So}\u200d\ufe0f\u20e3]/gu, '')
    .replace(/\s+/g, ' ')
    .trim()
  return /[^\p{Script=Latin}\p{Script=Greek}\p{Script=Cyrillic}\p{Script=Common}\p{Script=Inherited}]/u.test(plain) ? '' : plain
}

// The handwriting font lacks letters such as ɛ and ɔ, so names with those use the plain font
export const titleFont = (text) =>
  /[^\u0020-\u017e\u2013-\u2026]/.test(text) ? '/NotoSans-Regular.ttf' : '/DancingScript-VariableFont_wght.ttf'
