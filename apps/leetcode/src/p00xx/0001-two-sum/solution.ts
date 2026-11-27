export const solution = (nums: number[], target: number): number[] => {
  const map = new Map<number, number>()
  for (let i = 0; i < nums.length; i++) {
    const index = map.get(target - nums[i])
    if (index === undefined) {
      map.set(nums[i], i)
    } else {
      return [index, i]
    }
  }
  return []
}