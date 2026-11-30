import { createSignal } from 'solid-js'
import './style.css'

export function App() {
  const [count, setCount] = createSignal(0)
  const increment = () => setCount((count) => count + 1)
  return <button onClick={increment}>Count: {count()}</button>
}