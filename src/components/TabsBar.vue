<template>
  <div class="tabs" role="tablist">
    <div
      v-for="t in tabs"
      :key="t"
      class="tab"
      :class="{ active: modelValue === t }"
      role="tab"
      tabindex="0"
      @click="$emit('update:modelValue', t)"
      @keydown.enter="$emit('update:modelValue', t)"
    >
      {{ t }}
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ tabs: string[], modelValue: string }>()
defineEmits<{ (e: 'update:modelValue', v: string): void }>()
</script>
