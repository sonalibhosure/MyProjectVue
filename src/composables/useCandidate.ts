import { onMounted, computed } from 'vue'
import { useCandidateStore } from '@/stores/candidate'

export function useCandidate() {
  const store = useCandidateStore()
  onMounted(() => {
    if (!store.candidate && !store.loading) store.fetchCandidate()
  })
  return {
    store,
    candidate: computed(() => store.candidate),
    loading: computed(() => store.loading),
    openEdit: store.openEdit,
  }
}
