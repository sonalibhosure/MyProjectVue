<template>
  <div class="app-shell" style="display:flex; height:100%">
    <aside class="sidebar">
      <div class="item active"><i class='bx bx-grid-alt'></i></div>
      <div class="item"><i class='bx bx-envelope'></i></div>
      <div class="item"><i class='bx bx-calendar'></i></div>
      <div class="item"><i class='bx bx-briefcase'></i></div>
      <div class="item"><i class='bx bx-dollar'></i></div>
      <div class="item"><i class='bx bx-cog'></i></div>
      <div class="item"><i class='bx bx-dots-horizontal-rounded'></i></div>
    </aside>

    <main style="flex:1; display:flex; flex-direction:column; min-width:0">
      <header class="topbar">
        <div class="hstack" style="gap:12px">
          <i class='bx bxl-product-hunt' style="font-size:24px; color:#3f8cff"></i>
          <div class="badge"><i class='bx bx-chevron-right'></i> Candidates <i class='bx bx-chevron-right' ></i> Robert Hardy <span class="badge">ID - 231</span></div>
        </div>
        <div class="hstack">
          <button class="button">Request Profile Update</button>
          <button class="icon-btn"><i class='bx bx-chevron-left'></i> Previous</button>
          <button class="icon-btn">Next <i class='bx bx-chevron-right'></i></button>
        </div>
      </header>

      <section class="container">
        <CandidateHeader />
        <ContactBar />

        <DetailsGrid />

        <TabsBar :tabs="tabs" v-model="activeTab" />

        <section v-if="activeTab === 'Assigned Jobs'" class="card" style="padding:16px; margin-top:12px">
          <AssignedJobsList />
        </section>
      </section>
    </main>
  </div>

  <EditCandidateModal />
</template>

<script lang="ts" setup>
import { ref } from 'vue'
import CandidateHeader from './components/CandidateHeader.vue'
import ContactBar from './components/ContactBar.vue'
import DetailsGrid from './components/DetailsGrid.vue'
import TabsBar from './components/TabsBar.vue'
import AssignedJobsList from './components/AssignedJobsList.vue'
import EditCandidateModal from './components/EditCandidateModal.vue'

const tabs = ['All Details','Assigned Jobs','Related Emails','Candidate Questions','Hotlists','Related Deals','Contact(s) Pitched']
const activeTab = ref('Assigned Jobs')
</script>
