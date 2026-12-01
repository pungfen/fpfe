import { type ParentProps } from 'solid-js'

export interface XDialogProps extends ParentProps {
  onClose?: () => void
  title?: string
  visible?: boolean
}

export function XDialog(props: XDialogProps) {}