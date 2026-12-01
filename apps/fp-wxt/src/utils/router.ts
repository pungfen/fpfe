import { type InjectionKey, type App, shallowRef, type ShallowRef, inject } from 'vue'

import { type JSX } from 'vue-jsx'

export interface Router {
  push(path: string): PromiseLike<unknown> | void
  install: (app: App) => void
  route: ShallowRef<Route | null>
}

type RouteComponent = JSX.Element
type RouteLoader = () => Promise<{ default: unknown }>

export interface RouteOption {
  path: string
  component: RouteLoader
}

export interface Route {
  path: string
  component: RouteComponent
}

const ROUTER: InjectionKey<Router> = Symbol('ROUTER')
const ROUTER_INSTALLED: InjectionKey<boolean> = Symbol('ROUTER_INSTALLED')

declare module 'vue' {
  export interface App {
    [ROUTER_INSTALLED]: boolean
  }
}

export const createRouter = (options: { routes: RouteOption[] }) => {
  const route = shallowRef<Route | null>(null)

  const pending: string[] = []

  const pushHandler = async () => {
    const path = pending.at(0)
    const current = options.routes.find((it) => it.path === path)
    if (current) {
      if (typeof current.component === 'function') {
        route.value = {
          path: current.path,
          component: (await (current.component as () => Promise<{ default: RouteComponent }>)())
            .default,
        }
      }
      setTimeout(() => {
        pending.shift()
        if (pending.length) {
          pushHandler()
        }
      })
    } else {
      console.error(new Error(`not found location: ${pending.shift()!}`))
    }
  }

  const router: Router = {
    push(path) {
      pending.push(path)
      if (pending.length === 1) {
        return pushHandler()
      }
    },
    install(app) {
      if (app[ROUTER_INSTALLED]) return
      app[ROUTER_INSTALLED] = true
      app.provide(ROUTER, router)
    },
    route,
  }

  return router
}

export const useRouter = () => inject(ROUTER)!