import { describe, expect, test } from 'vitest'

import { solution } from './solution'

describe('两数之和', () => {
  test.each([
    { nums: [2, 7, 11, 15], target: 9, indices: [0, 1] },
    { nums: [3, 2, 4], target: 6, indices: [1, 2] },
    { nums: [3, 3], target: 6, indices: [0, 1] },
    { nums: [-3, 4, 3, 90], target: 0, indices: [0, 2] },
    { nums: [0, 4, 3, 0], target: 0, indices: [0, 3] },
  ])('找到 $nums 中和为 $target 的两个下标', ({ nums, target, indices }) => {
    expect(solution(nums, target).sort((a, b) => a - b)).toEqual(indices)
  })

  test('没有匹配的两个元素时返回空数组', () => {
    expect(solution([3], 6)).toEqual([])
    expect(solution([1, 2, 3], 7)).toEqual([])
  })
})