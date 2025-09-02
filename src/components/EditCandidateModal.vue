<template>
  <div v-if="store.editOpen" class="overlay" @click.self="store.closeEdit()">
    <div class="panel card">
      <header class="hstack" style="justify-content:space-between">
        <h3 style="margin:0">Edit Candidate</h3>
        <button class="icon-btn" @click="store.closeEdit()"><i class='bx bx-x'></i></button>
      </header>

      <form class="vstack" @submit.prevent="submit">
        <div class="grid-2">
          <div>
            <label class="label">Full Name</label>
            <input class="input" v-model="form.name" required />
          </div>
          <div>
            <label class="label">Title</label>
            <input class="input" v-model="form.title" required />
          </div>
          <div>
            <label class="label">Country</label>
            <input class="input" v-model="form.country" />
          </div>
          <div>
            <label class="label">City</label>
            <input class="input" v-model="form.city" />
          </div>
          <div>
            <label class="label">Email</label>
            <input class="input" type="email" v-model="form.email" />
          </div>
          <div>
            <label class="label">Phone</label>
            <input class="input" v-model="form.phone" />
          </div>
        </div>

        <fieldset class="vstack" style="margin-top:8px">
          <legend style="font-weight:600">Key Details</legend>
          <div class="grid-2">
            <div v-for="(label, idx) in fieldKeys" :key="idx">
              <label class="label">{{ label }}</label>
              <input class="input" v-model="fieldValues[label]" />
            </div>
          </div>
        </fieldset>

        <div class="hstack" style="justify-content:flex-end; gap:8px; margin-top:8px">
          <button type="button" class="button" @click="store.closeEdit()">Cancel</button>
          <button type="submit" class="button" style="background:#3f8cff; color:white; border-color:#3f8cff">Save</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, computed } from 'vue'
import { useCandidateStore } from '@/stores/candidate'

const store = useCandidateStore()
const fieldKeys = computed(() => Object.keys(store.candidate?.fields ?? {}).slice(0, 8))

const form = reactive({
  name: store.candidate?.name ?? '',
  title: store.candidate?.title ?? '',
  country: store.candidate?.country ?? '',
  city: store.candidate?.city ?? '',
  email: store.candidate?.email ?? '',
  phone: store.candidate?.phone ?? '',
})

const fieldValues = reactive<Record<string,string>>({})
if (store.candidate?.fields) {
  for (const k of fieldKeys.value) fieldValues[k] = store.candidate.fields[k]
}

function submit() {
  store.updateCandidate({
    ...form,
    fields: fieldValues,
    updatedAt: new Date().toLocaleString(),
    updatedBy: 'You',
  })
}
</script>

<style scoped lang="scss">
@use '@/styles/_variables' as *;
.overlay {
  position: fixed; inset: 0; background: rgba(0,0,0,.35);
  display: grid; place-items: center; padding: 24px;
}
.panel {
  width: min(960px, 100%);
  max-height: 90vh; overflow: auto;
  padding: 16px;
  border: 1px solid $border;
}
.label { display:block; margin: 0 0 6px; color: $text-muted; font-size: 14px; }
</style>
