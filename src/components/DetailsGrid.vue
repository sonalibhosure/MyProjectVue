<template>
  <div class="card" style="padding:16px; margin-top:12px;">
    <div class="grid-2">
      <template v-for="(value, key) in leftRight" :key="key">
        <div class="detail"><span class="label">{{ key }}</span><span class="value">{{ value }}</span></div>
      </template>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useCandidate } from '@/composables/useCandidate'

const { candidate } = useCandidate()

const leftRight = computed(() => candidate.value?.fields || {})

</script>

<style scoped lang="scss">
@use '@/styles/_variables' as *;

.detail {
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 16px;
  padding: 6px 0;
  .label { color: $text-muted; }
  .value { color: $text; }
}
@media (max-width: 600px) {
  .detail { grid-template-columns: 1fr; }
}
</style>
