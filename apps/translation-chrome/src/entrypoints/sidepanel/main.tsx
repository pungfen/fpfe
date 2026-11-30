import { createSignal } from 'solid-js'
import { render } from '@solidjs/web'

import './style.css'
import { XButton } from '@/components/XButton'

function App() {
  const [count, setCount] = createSignal(0)
  const increment = () => setCount((count) => count + 1)
  return <XButton onClick={increment}>Count: {count()}</XButton>
}

render(App, document.getElementById('app')!)