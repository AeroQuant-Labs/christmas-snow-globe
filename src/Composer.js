import { useEffect, useRef, useState } from 'react'
import { LIMITS, cleanGreeting, createLink } from './greeting'

const count = (text) => Array.from(text).length

export default function Composer({ draft, setDraft, link, setLink, onClose, onPreview }) {
  const [copied, setCopied] = useState(false)
  const linkRef = useRef()

  useEffect(() => {
    const onKeyDown = (event) => event.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  const update = (field) => (event) => {
    setDraft({ ...draft, [field]: Array.from(event.target.value).slice(0, LIMITS[field]).join('') })
  }

  const submit = (event) => {
    event.preventDefault()
    const greeting = cleanGreeting(draft)
    if (!greeting.message) return
    setCopied(false)
    setLink(createLink(greeting))
    onPreview(greeting)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link)
    } catch {
      linkRef.current.select()
      if (!document.execCommand('copy')) return
    }
    setCopied(true)
  }

  const shareText = `${draft.to.trim() ? `${draft.to.trim()}, I` : 'I'} made you a Christmas snow globe 🎄`

  return (
    <div className="composer" onClick={(event) => event.target === event.currentTarget && onClose()}>
      <div className="composer__card" role="dialog" aria-modal="true" aria-labelledby="composer-title">
        <button type="button" className="composer__close" onClick={onClose} aria-label="Close">×</button>

        {link ? (
          <>
            <h2 id="composer-title">Your snow globe is ready</h2>
            <p>Send this link to your loved one. Anyone who has it can read the message.</p>
            <input ref={linkRef} aria-label="Your link" readOnly value={link} onFocus={(event) => event.target.select()} />
            <button type="button" className="composer__main" onClick={copy}>{copied ? 'Link copied' : 'Copy link'}</button>
            <a
              className="composer__option"
              href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${link}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Send on WhatsApp
            </a>
            {navigator.share && (
              <button
                type="button"
                className="composer__option"
                onClick={() => navigator.share({ title: 'Merry Christmas', text: shareText, url: link }).catch(() => {})}
              >
                More ways to share
              </button>
            )}
            <div className="composer__row">
              <button type="button" className="composer__option" onClick={() => setLink('')}>Edit message</button>
              <button type="button" className="composer__option" onClick={onClose}>See it in the globe</button>
            </div>
          </>
        ) : (
          <form onSubmit={submit}>
            <h2 id="composer-title">Write a Christmas message</h2>
            <label>
              To
              <input autoFocus dir="auto" value={draft.to} onChange={update('to')} placeholder="Their name" autoComplete="off" />
            </label>
            <label>
              <span className="composer__label">
                Message <small>{count(draft.message)}/{LIMITS.message}</small>
              </span>
              <textarea dir="auto" rows={4} required value={draft.message} onChange={update('message')} placeholder="Merry Christmas! Thank you for…" />
            </label>
            <label>
              From
              <input dir="auto" value={draft.from} onChange={update('from')} placeholder="Your name" autoComplete="off" />
            </label>
            <button type="submit" className="composer__main" disabled={!draft.message.trim()}>Create my link</button>
          </form>
        )}
      </div>
    </div>
  )
}
