# LeetCode

使用 TypeScript 记录 LeetCode 练习、测试和解题思路。

## 目录约定

题目按题号分组，每道题使用独立目录：

```text
src/
  p00xx/
    0001-two-sum/
      solution.ts
      solution.test.ts
      notes.md
```

- `solution.ts`：题解实现。
- `solution.test.ts`：示例和边界情况的测试。
- `notes.md`：题目链接、解题思路、复杂度和边界情况。

## 运行测试

在仓库根目录执行，使用 pnpm 和仓库已有的 Vitest：

```powershell
# 运行 LeetCode 下的所有测试
pnpm exec vitest run --root apps\leetcode

# 运行单道题的测试
pnpm exec vitest run --root apps\leetcode src\p00xx\0001-two-sum\solution.test.ts
```

根目录的 Vitest 项目配置目前只包含 `packages/*`，因此运行 LeetCode 测试时需要指定 `--root`。

## 题目

- [1. 两数之和](./src/p00xx/0001-two-sum/notes.md)