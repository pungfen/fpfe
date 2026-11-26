import { createStore, mount, type StoreNode } from '@xx/framework'

interface Todo {
  completed: boolean
  id: number
  text: string
}

const TodoList = (_props: { data: StoreNode<Todo[]> }) => {
  const el = document.createElement('ul')

  return el
}

export default function App() {
  const el = document.createElement('div')

  const todos = createStore<Todo[]>([])

  mount(el, TodoList({ data: todos }))

  return el
}