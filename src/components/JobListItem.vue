<template>
  <div class="job card" style="padding:12px; display:flex; align-items:center; gap:12px;">
    <div class="avatar" style="width:40px;height:40px;border-radius:50%;background:#fde68a;display:grid;place-items:center;color:#92400e;font-weight:700;">M</div>
    <div style="flex:1;">
      <div class="hstack" style="gap:8px; flex-wrap:wrap">
        <strong>Senior Product Manager</strong>
        <span style="color:#64748b;">Recruit CRM</span>
      </div>
      <div class="hstack" style="gap:12px; color:#64748b; font-size:13px;">
        <i class='bx bx-user'></i> William Sample
        <i class='bx bx-time-five'></i> Jul 10, 2023
        <span class="badge">Assigned</span>
      </div>
    </div>
    <div class="hstack" style="gap:10px">
      <button class="button">View Files</button>
      <label class="switch">
        <input type="checkbox" checked />
        <span class="slider"></span>
      </label>
    </div>
  </div>
</template>

<script setup lang="ts">
</script>

<style scoped lang="scss">
@use '@/styles/_variables' as *;
.switch { position: relative; display: inline-block; width: 42px; height: 24px; }
.switch input { opacity: 0; width: 0; height: 0; }
.slider {
  position: absolute; cursor: pointer; top:0; left:0; right:0; bottom:0;
  background: #d1d5db; transition: .2s; border-radius: 999px;
}
.slider:before {
  position: absolute; content: ""; height: 18px; width: 18px; left: 3px; top: 3px;
  background: white; transition: .2s; border-radius: 50%;
  box-shadow: $shadow-sm;
}
input:checked + .slider { background: $success; }
input:checked + .slider:before { transform: translateX(18px); }
.job { border: 1px solid $border; }
</style>
