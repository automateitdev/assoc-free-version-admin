import axios from 'axios';
import { defineStore } from 'pinia';

export const useInstituteStore = defineStore('Institutes', {
  state: () => ({
    Institutes: [],
    admissionInfo: [],
    admissionInstruction: [],
    loading: false,
    error: null,
  }),
  getters: {
    getInstitutes(state) {
      return state.Institutes;
    },
  },
  actions: {
    async fetchInstitutes(current = 1, perPage = 20) {
      // console.log(current, perPage);
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get('/api/operation-portal/institute', {
          page: current,
          per_page: perPage
        });
        this.Institutes = response.data.payload.data.instituteDetails;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching Institutes:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_Institute(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.post('/api/operation-portal/institute', formData);
        return {
          status: response.data.payload.data.status,
          message: response.data.payload.data.message
        }

      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { status: false, error: formattedErrors };
        } else {
          this.loading = false
          return { status: false, error: "An error occurred during login." };
        }
      } finally {
        this.loading = false;
      }
    },


    async fetchAdmissionInfo(current = 1, perPage = 20) {
      // console.log(current, perPage);
      this.loading = true;
      this.error = null;
      try {
        const response = await axios.get('/api/operation-portal/online-admission', {
          page: current,
          per_page: perPage
        });
        this.admissionInfo = response.data.payload.data.admissionInfo;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching Institutes:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_institute_admission(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.post('/api/operation-portal/online-admission', formData);
        return {
          status: response.data.payload.data.status,
          message: response.data.payload.data.message
        }

      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { status: false, error: formattedErrors };
        } else {
          this.loading = false
          return { status: false, error: "An error occurred during login." };
        }
      } finally {
        this.loading = false;
      }
    },

    async add_admission_instruction(formData) {
      try {
        const response = await axios.post('/api/operation-portal/online-admission-instruction-store', formData);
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
          return { status: false, error: "An error occurred during login." };
        }
      } finally {
        this.loading = false;
      }
    },

    async fetchAdmissionInstruction() {
      try {
        const response = await axios.get('/api/online-admission-instruction')
        this.admissionInstruction = response.data.payload.data.instruction
      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { status: false, error: formattedErrors };
        } else {
          this.loading = false
          return { status: false, error: "An error occurred during login." };
        }
      }
    }
  }
});
