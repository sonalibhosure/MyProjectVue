<template>
  <div class="card" style="padding:10px 16px; display:flex; align-items:center; gap:24px; margin-top:10px;">
    <div class="hstack" style="gap:8px; color:#3f8cff;">
      <i class='bx bx-envelope'></i>
      <a :href="'mailto:'+candidate?.email">{{ candidate?.email }}</a>
    </div>
    <div class="hstack" style="gap:8px; color:#3f8cff;">
      <i class='bx bx-phone'></i>
      <a :href="'tel:'+candidate?.phone">{{ candidate?.phone }}</a>
    </div>
    <div class="hstack" style="gap:8px; color:#586174; margin-left:auto;">
      <i class='bx bx-user'></i> <span>{{ candidate?.updatedBy }}</span>
      <i class='bx bx-time-five' style="margin-left:12px;"></i> <span>{{ candidate?.updatedAt }}</span>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { useCandidate } from '@/composables/useCandidate'
const { candidate } = useCandidate()
</script>
