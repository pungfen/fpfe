import type { EmitFn } from 'vue'
import type { JSX } from 'vue-jsx'

export interface XButtonProps {
  disabled?: boolean
  onClick?: () => void
}

export function XButton(
  props: XButtonProps,
  {
    emit,
    slots,
  }: {
    emit: EmitFn<{ click: [] }>
    slots: {
      default?: () => JSX.Element
    }
  },
) {
  return (
    <button
      disabled={props.disabled}
      type="button"
      onClick={() => emit('click')}
      class="text-2xl text-blue-400"
    >
      {slots.default?.()}
    </button>
  )
}