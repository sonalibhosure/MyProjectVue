import { defineStore } from 'pinia'

export type Candidate = {
  id: number
  name: string
  title: string
  country: string
  city: string
  email: string
  phone: string
  updatedBy: string
  updatedAt: string
  fields: Record<string, string>
}

export const useCandidateStore = defineStore('candidate', {
  state: () => ({
    loading: false as boolean,
    candidate: null as Candidate | null,
    editOpen: false as boolean,
  }),
  actions: {
    async fetchCandidate() {
      this.loading = true
      try {
        // mocked API
        const data = await new Promise<Candidate>((resolve) => {
          setTimeout(() => resolve({
            id: 231,
            name: 'William Sample',
            title: 'Senior Product Manager',
            country: 'United States',
            city: 'Dallas',
            email: 'williamsample@gmail.com',
            phone: '+91 9021232326',
            updatedBy: 'Phyllis Yang',
            updatedAt: 'Jul 14, 2023, 4:04 pm',
            fields: {
              'Current Organization': 'World Bank Group',
              'Summary': 'Current Organization',
              'Skills': 'HTML, CSS, Javascript',
              'Current Employment Status': 'Employed',
              'Available From': 'Jul, 14, 2023',
              'Date of Birth': '15 June 1993',
              'Current Salary': '$6000',
              'Relevant Experience': '7 Years',
              'Notice Period': '90 Days',
              'Salary Expectation': '$9000',
              'Full Address': '9400 Ashton Rd, Philadelphia…',
              'Status': 'Submitted to Client',
              'Resume': 'Resume',
              'Salary Type': 'Annual',
              'Total Experience': '5 Years',
              'Language Skills': 'English (Elementary proficiency)',
            }
          }), 400)
        })
        this.candidate = data
      } finally {
        this.loading = false
      }
    },
    openEdit() { this.editOpen = true },
    closeEdit() { this.editOpen = false },
    updateCandidate(partial: Partial<Candidate> & { fields?: Record<string,string> }) {
      if (!this.candidate) return
      this.candidate = {
        ...this.candidate,
        ...partial,
        fields: { ...this.candidate.fields, ...(partial.fields || {}) }
      }
      this.editOpen = false
    }
  },
})
