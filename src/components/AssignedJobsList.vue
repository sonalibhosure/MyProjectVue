<template>
  <div class="vstack">
    <div class="hstack" style="justify-content: space-between;">
      <div class="hstack">
        <button class="button"><i class='bx bx-user-plus'></i> Assign To Job</button>
      </div>
      <div class="hstack" style="gap:8px">
        <button class="button">View All Assigned Jobs</button>
      </div>
    </div>

    <JobListItem v-for="i in 3" :key="i" />
  </div>
</template>

<script setup lang="ts">
import JobListItem from './JobListItem.vue'
</script>
