import { mergeProps } from '@solidjs/web'
import type { ParentProps } from 'solid-js'

export interface XButtonProps extends ParentProps {
  disabled?: boolean
  onClick?: () => void
}

export function XButton(props: XButtonProps) {
  const _props = mergeProps({ disabled: false }, props)

  return (
    <button
      disabled={_props.disabled}
      type="button"
      onClick={() => _props.onClick?.()}
      class="text-2xl text-blue-400"
    >
      {_props.children}
    </button>
  )
}