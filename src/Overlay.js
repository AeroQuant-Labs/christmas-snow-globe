import { useCallback, useState } from 'react'
import Composer from './Composer'

export default function Overlay({ inside, hideGreeting, setInside, greeting, setGreeting, isRecipient }) {
  const [writing, setWriting] = useState(false)
  // Kept here so closing the form never loses what was typed
  const [draft, setDraft] = useState({ to: '', message: '', from: '' })
  const [link, setLink] = useState('')
  const close = useCallback(() => setWriting(false), [])

  return (
    <>
      <header>
        <img draggable={false} width="100%" src="/merry_xmas.svg" alt="Merry Christmas" />
      </header>
      <div className={hideGreeting ? 'greeting greeting--hidden' : 'greeting'} aria-hidden={hideGreeting}>
        {greeting ? (
          <>
            {greeting.to && <div className="greeting__name" dir="auto">To {greeting.to}</div>}
            <div className="greeting__text" dir="auto">{greeting.message}</div>
            {greeting.from && <div className="greeting__from" dir="auto">From {greeting.from}</div>}
          </>
        ) : (
          <div className="greeting__text">Put a short message in a snow globe and send it to someone you love.</div>
        )}
        <button className="button--write" onClick={() => setWriting(true)}>
          {isRecipient ? 'Send one to someone you love' : greeting ? 'Edit or share' : 'Write a message'}
        </button>
      </div>
      <footer className="footer">
        <button
          className="button--explore"
          onClick={() => {
            setInside(!inside)
          }}>
          {inside ? 'BACK OUTSIDE' : 'LOOK INSIDE'}
        </button>
        <br />
        Scene by LIGHTBULB, using LumaAI Gaussian Splatting and BlockadeLabs.
      </footer>
      {writing && (
        <Composer draft={draft} setDraft={setDraft} link={link} setLink={setLink} onClose={close} onPreview={setGreeting} />
      )}
    </>
  )
}
