import axios from 'axios';
import { defineStore } from 'pinia';

export const usePaymentStore = defineStore('Payments', {
  state: () => ({
    ssl: [],
    spg: [],
    loading: false,
    error: null,
  }),
  getters: {
    getSSL(state) {
      return state.ssl;
    },
    getSPG(state) {
      return state.spg;
    },

  },
  actions: {
    async fetchSSL(current = 1, perPage = 20) {

      // console.log(current, perPage);
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/ssl-info', {
          page: current,
          per_page: perPage
        });
        this.ssl = response.data.payload.data.sslInfo;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching Institutes:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_SSL(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.post('/api/operation-portal/ssl-info', formData);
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

    async fetchSPG(current = 1, perPage = 20) {
      // console.log(current, perPage);
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/institute-bank', {
          page: current,
          per_page: perPage
        });
        this.spg = response.data.payload.data.bankInfo;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching Institutes:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_SPG(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.post('/api/operation-portal/institute-bank/store', formData);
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

    async removeSSL(ssl_id) {
      try {
        this.loading = true;
        const response = await axios.delete(`/api/operation-portal/ssl-info/${ssl_id}`);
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

    async updateSSL(formData) {
      try {
        console.log(formData);
        this.loading = true;
        const response = await axios.put(`/api/operation-portal/ssl-info/${formData.id}`, formData);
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
