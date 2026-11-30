import { useRouter } from 'vue-router'
import { RouterView } from 'vue-router/experimental/vapor'

export default () => {
  const router = useRouter()

  return (
    <div class="flex gap-2">
      <div class="flex flex-col">
        <XButton onClick={() => router.push('/')}>/</XButton>
        <XButton onClick={() => router.push('/yunxiao')}>yunxiao</XButton>
        <XButton onClick={() => router.push('/foo')}>foo</XButton>
      </div>

      <div class="flex-1 overflow-hidden">
        <RouterView />
      </div>
    </div>
  )
}