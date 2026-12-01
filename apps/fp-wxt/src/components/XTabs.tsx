export interface XTabsProps {
  disabled?: boolean
  onClick?: () => void
  tabPosition?: 'top' | 'right' | 'bottom' | 'left'
}

export interface XTabPaneProps {
  disabled?: boolean
  name?: string | number
}

export function XTabs(props: XTabsProps) {
  return <div></div>
}

export function XTabPane(props: XTabPaneProps) {
  return <div></div>
}