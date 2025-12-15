// App.jsx
import { useEffect, useState } from 'react'

export default function App() {
  const [isClient, setIsClient] = useState(false)
  
  useEffect(() => {
    setIsClient(true)
  }, [])
  
  if (!isClient) {
    return null
  }
  
  return <TldrawBoard />
}

function TldrawBoard() {
  const [Board, setBoard] = useState(null)
  
  useEffect(() => {
    const load = async () => {
      const { Tldraw } = await import('tldraw')
      const { useSyncDemo } = await import('@tldraw/sync')
      await import('tldraw/tldraw.css')
      
      const Component = () => {
        const store = useSyncDemo({ roomId: 'test-room' })
        return <Tldraw store={store} />
      }
      
      setBoard(() => Component)
    }
    
    load()
  }, [])
  
  if (!Board) return <div style={{ width: '100vw', height: '100vh' }}>Loading...</div>
  
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Board />
    </div>
  )
}