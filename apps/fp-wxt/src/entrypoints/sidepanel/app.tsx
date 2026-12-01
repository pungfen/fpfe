import { computed } from 'vue'
import type { JSX } from 'vue-jsx'

export default () => {
  const router = useRouter()

  router.push('/')

  const EmptyPage = () => <div>页面尚未加载</div>
  const RouterView = computed(
    () => (router.route.value?.component ?? EmptyPage) as () => JSX.Element,
  )

  return (
    <div class="flex gap-2">
      <div class="flex flex-col">
        <button onClick={() => router.push('/')}>首页</button>
        <button onClick={() => router.push('/yunxiao')}>云效</button>
        <button onClick={() => router.push('/foo')}>Foo</button>
      </div>

      <div class="flex-1 overflow-hidden">{<RouterView.value />}</div>
    </div>
  )
}