import { runWithScope, StoreNode } from './reactive'

export type Renderable = boolean | null | number | Renderable[] | string | undefined | Node

export function mount(_parent: ParentNode, _renderable: Renderable): VoidFunction {
  runWithScope()

  return () => {}
}

export function repeat<T>(
  _list: StoreNode<T>,
  _renderFn: (item: StoreNode<T>, index: number) => Node,
  _keyFn?: (item: T, index: number) => PropertyKey,
) {}