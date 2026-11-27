import { get, set } from './utils'

const ROOT = Symbol('ROOT')
const PATH = Symbol('PATH')
const VALUE = Symbol('VALUE')
const SELF = Symbol('SELF')
const PARENT = Symbol('PARENT')
const CHILDREN = Symbol('CHILDREN')
const OBSERVERS = Symbol('OBSERVERS')

const StoreNodeRegistry = new WeakSet()
const ObserverRegistry = new WeakSet()
const ComputedRegistry = new WeakSet()

const DEFAULT_EQUALS: EqualityFn<unknown> = Object.is

export type EqualityFn<V> = (prev: V, next: V) => boolean

type Children<V> = V extends object ? { [K in keyof V]-?: StoreNode<V[K]> } : object

export type Getter<V> = () => V

export type Setter<V> = (value: ((value: V) => V) | V) => void

export interface Scope {}

export interface Observer {
  callback: VoidFunction
}

export type ComputedGetter<P, N extends P = P> = (prev: P) => N

export interface Computed<_V> {}

export interface Signal<V> extends Getter<V> {}

export type StoreNode<V> = {
  readonly [VALUE]: V
} & Children<V> &
  Setter<V> &
  StoreNodeRaw<V>

interface StoreOptions<V> {
  equals?: EqualityFn<V>
}

interface StoreRoot {
  equals: EqualityFn<unknown>
  value: unknown
}

interface StoreNodeRaw<V> extends Signal<V> {
  [CHILDREN]?: Children<V>

  readonly [ROOT]: StoreRoot

  readonly [PATH]: readonly PropertyKey[]

  readonly [SELF]: StoreNode<V>
}

const PASSTHROUGH_KEYS = new Set<PropertyKey>([CHILDREN, OBSERVERS, PARENT, PATH, ROOT])

const handler: ProxyHandler<StoreNodeRaw<unknown>> = {
  apply(target, _thisArg, args) {
    const self = target[SELF]
    if (args.length === 0) {
      track(self)
      return self[VALUE]
    } else {
      const root = target[ROOT]
      const prevValue = self[VALUE]

      let value = args[0] as unknown

      if (typeof value === 'function') {
        value = (value as (value: unknown) => unknown)(prevValue)
      }

      const path = target[PATH]
      const equals = path.length === 0 ? root.equals : DEFAULT_EQUALS
      if (equals(prevValue, value)) return

      if (!path.length) {
        root.value = value
      } else {
        set(root.value, path, value)
      }
    }
  },
  get(target, key, receiver) {
    if (PASSTHROUGH_KEYS.has(key)) {
      return target[key as keyof StoreNodeRaw<unknown>]
    }

    const root = target[ROOT]
    const path = target[PATH]
    if (key === VALUE) return get(root.value, path)

    target[CHILDREN] ??= {}
    const children = target[CHILDREN] as Record<PropertyKey, unknown>
    return (
      children[key] ??
      (children[key] = createStoreInternal(root, [...path, key], receiver as StoreNode<unknown>))
    )
  },
}

export function createStore<R>(source: R, options?: StoreOptions<R>): StoreNode<R> {
  return createStoreInternal(
    {
      value: source,
      equals: (options?.equals ?? DEFAULT_EQUALS) as EqualityFn<unknown>,
    },
    [],
  ) as StoreNode<R>
}

function createStoreInternal(
  root: StoreRoot,
  path: PropertyKey[],
  parent?: StoreNode<unknown>,
): StoreNode<unknown> {
  const node = Object.assign(() => {}, {
    [PARENT]: parent,
    [PATH]: path,
    [ROOT]: root,
    [SELF]: null!,
  })

  const proxy = new Proxy(node, handler) as unknown as StoreNode<unknown>

  Object.assign(node, { [SELF]: proxy })

  return proxy
}

let ActiveScope: null | Scope = null
let TrackingObserver: null | Observer = null

export function createComputed<V>() {
  let computing = false

  const computed = Object.assign(() => {
    if (computing) {
      throw new Error('Circular dependency detected in computed')
    }
  }, {}) as Computed<V>

  ComputedRegistry.add(computed as unknown as object)

  return computed
}

export function createObserver(callback: VoidFunction): Observer {
  const observer = Object.assign(createScope(), { callback }) as Observer
  ObserverRegistry.add(observer as unknown as object)
  return observer
}

export function createScope() {
  const scope = {}

  return scope
}

export function runWithScope() {}

export function dispose() {}

export function isStoreNode(value: unknown): value is StoreNode<unknown> {
  return value instanceof Function && StoreNodeRegistry.has(value as object)
}

export function track(signal: Signal<unknown>): void {
  if (TrackingObserver) {
  }
}