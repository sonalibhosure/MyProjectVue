<template>
  <div class="card" style="padding:16px; display:flex; align-items:center; gap:16px;">
    <div style="width:56px; height:56px; border-radius:50%; background:#d1fae5; display:grid; place-items:center; color:#065f46; font-weight:700;">
      <span>{{ initials }}</span>
    </div>
    <div style="flex:1; min-width:0;">
      <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap">
        <h2 style="margin:0; font-size:20px;">{{ candidate?.name }}</h2>
        <div class="hstack" style="gap:6px; color:#64748b;">
          <i class='bx bxl-facebook-square'></i>
          <i class='bx bxl-twitter'></i>
          <i class='bx bxl-linkedin-square'></i>
          <i class='bx bxl-github'></i>
          <i class='bx bx-globe'></i>
        </div>
      </div>
      <div class="hstack" style="gap:12px; color:#586174;">
        <span>{{ candidate?.title }}</span>
        <span>•</span>
        <span>{{ candidate?.country }}</span>
        <span>{{ candidate?.city }}</span>
      </div>
    </div>
    <div class="hstack">
      <button class="badge">Contact Linked</button>
      <button class="icon-btn" title="Favorite"><i class='bx bx-star'></i></button>
      <button class="icon-btn" title="More"><i class='bx bx-dots-horizontal-rounded'></i></button>
      <button class="icon-btn" title="Edit" @click="store.openEdit()"><i class='bx bx-pencil' ></i></button>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { computed } from 'vue'
import { useCandidate } from '@/composables/useCandidate'

const { candidate, store } = useCandidate()
const initials = computed(() => {
  const n = candidate.value?.name || ''
  return n.split(' ').map(s => s[0]).slice(0,2).join('').toUpperCase()
})
</script>
