import axios from 'axios';
import { defineStore } from 'pinia';

export const useSubjectStore = defineStore('Subjects', {
  state: () => ({
    subjectList: [],
    loading: false,
    error: null,
  }),
  getters: {
    getSubjects(state) {
      return state.ssl;
    },
  },
  actions: {
    async fetchSubjects(current = 1, perPage = 20) {

      // console.log(current, perPage);
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/global-subject', {
          page: current,
          per_page: perPage
        });
        this.subjectList = response.data.payload.data.subjectList;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching Institutes:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_subject(formData) {
      try {
        // console.log(formData);
        this.loading = true;
        const response = await axios.post('/api/operation-portal/global-subject', formData);
        return {
          status: response.data.payload.data.status,
          message: response.data.payload.data.message,
          error: null
        }
      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { status: false, error: formattedErrors };
        } else {
          this.loading = false
          return { status: false, error: "Unexpected error occured !" };
        }
      } finally {
        this.loading = false;
      }
    },

    async updateSubject(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.put(`/api/operation-portal/global-subject/${formData.id}`, formData);
        return {
          status: response.data.payload.data.status,
          message: response.data.payload.data.message,
          error: null
        }
      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { status: false, error: formattedErrors };
        } else {
          this.loading = false
          return { status: false, error: "Unexpected error occured !" };
        }
      } finally {
        this.loading = false;
      }
    }
  },
});
