import { afterEach, describe, expect, test, vi } from 'vitest'

import { createStore, createObserver } from '../src/reactive'

afterEach(() => {
  vi.restoreAllMocks()
})

describe('createStore', () => {
  describe('核心路径', () => {
    test('在初始化 store 后，读取应返回初始值', () => {
      const source = { a: 1 }
      const store = createStore(source)

      expect(store()).toBe(source)
    })

    test('在写入新值后，读取应返回更新值', () => {
      const store = createStore(1)

      store(2)

      expect(store()).toBe(2)
    })

    test('在使用函数式 setter 后，值应基于旧值更新', () => {
      const store = createStore(10)

      store((prev) => prev * 2)

      expect(store()).toBe(20)
    })

    test('在对象属性读取时，getter 应返回对应属性值', () => {
      const store = createStore({ a: 1, b: 2 })

      expect(store.a()).toBe(1)
      expect(store.b()).toBe(2)
    })

    test('在对象属性写入时，仅目标属性应被更新', () => {
      const store = createStore({ a: 1, b: 2 })

      store.a(100)

      expect(store.a()).toBe(100)
      expect(store.b()).toBe(2)
    })

    test('在数组索引读取时，getter 应返回对应元素', () => {
      const store = createStore([1, 2, 3])

      expect(store[0]()).toBe(1)
      expect(store[1]()).toBe(2)
    })

    test('在数组索引写入时，仅目标索引应被更新', () => {
      const store = createStore([1, 2, 3])

      store[1](999)

      expect(store[0]()).toBe(1)
      expect(store[1]()).toBe(999)
      expect(store[2]()).toBe(3)
    })

    test('在替换父对象后，子路径读取应反映新数据', () => {
      const store = createStore({ a: 1 })
      let value = 0

      createObserver(() => {
        value = store.a()
      })

      expect(value).toBe(1)

      store({ a: 100 })

      expect(value).toBe(100)
    })
  })
})