import { Canvas } from '@react-three/fiber'
import { Loader, PositionalAudio } from '@react-three/drei'
import { useState, Suspense, useRef, useEffect } from 'react'
import PostProcessingEffects from './PostProcessingEffects'
import SnowGlobeModel from './SnowGlobeModel'
import Overlay from './Overlay'
import SceneSetup from './Scene'
import { readLink } from './greeting'

export default function App() {
  const audioRef = useRef()
  // Where the button last sent the camera (a new object each time, so the same button can work twice)
  const [view, setView] = useState({ inside: false })
  // The message box hides while the camera is near or in the globe (by button, scrolling or pinching)
  const [cameraInside, setCameraInside] = useState(false)
  const [goingIn, setGoingIn] = useState(false)
  const [near, setNear] = useState(false)
  const inside = cameraInside || goingIn
  const lookInside = (next) => {
    setGoingIn(next)
    setView({ inside: next })
  }
  const onInsideChange = (next) => {
    setCameraInside(next)
    setGoingIn(false)
  }
  const isMobile = window.innerWidth < 768
  const canvasConfig = { antialias: false, depth: false, stencil: false, alpha: false }
  const [ready, setReady] = useState(false)
  const [greeting, setGreeting] = useState(() => readLink())
  const [isRecipient, setIsRecipient] = useState(() => Boolean(readLink()))

  // Opening another message link in the same tab only changes the part after "#"
  useEffect(() => {
    const onHashChange = () => {
      const received = readLink()
      setGreeting(received)
      setIsRecipient(Boolean(received))
    }
    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  // The title, the message box and the buttons lie on top of the globe. Scrolling or pinching a touchpad
  // over them moves the globe too, so nobody has to press the button first.
  useEffect(() => {
    const onWheel = (event) => {
      const canvas = document.querySelector('canvas')
      if (!canvas || event.target === canvas || event.target.closest?.('.composer')) return
      event.preventDefault()
      canvas.dispatchEvent(new WheelEvent('wheel', event))
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [])

  return (
    <>
      <Canvas
        onClick={() => setReady(true)}
        gl={canvasConfig}
        camera={{ position: [0, 0, 5], fov: 35, far: 20000 }}
        dpr={1}
      >
        <Suspense fallback={null}>
          <SceneSetup isMobile={isMobile} />
          <SnowGlobeModel
            isMobile={isMobile}
            position={[0, -1.1, 0]}
            scale={0.09}
            view={view}
            onInsideChange={onInsideChange}
            onNearChange={setNear}
            greeting={greeting}
          />

          <PositionalAudio
            ref={audioRef}
            loop
            url='/music.mp3'
            distance={0.05}
            autoplay={ready}
            key={ready}
          />

          <PostProcessingEffects />
        </Suspense>
      </Canvas>
      <Overlay
        inside={inside}
        hideGreeting={inside || near}
        setInside={lookInside}
        greeting={greeting}
        setGreeting={setGreeting}
        isRecipient={isRecipient}
      />
      <Loader />
    </>
  )
}
