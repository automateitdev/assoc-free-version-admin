import axios from 'axios';
import { defineStore } from 'pinia';

export const useAdminStore = defineStore('admins', {
  state: () => ({
    admins: [],
    loading: false,
    error: null,
  }),
  getters: {
    getInstitutes(state) {
      return state.admins;
    },
  },
  actions: {
    async fetchAdmins(current = 1, perPage = 20) {

      console.log(current, perPage);
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/admin', {
          page: current,
          per_page: perPage
        });
        this.admins = response.data.payload.data;
      } catch (error) {
        this.error = error;
        console.error('Error fetching admins:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_admin(formData) {
      try {
        console.log(formData);

        this.loading = true;

        const response = await axios.post('/api/operation-portal/admin', formData);

        return {
          status: response.data.payload.data.status,
          message: response.data.payload.data.message
        }

      } catch (error) {
        if (error.response) {
          const errors = error.response.data.errors.validation_error ?? error.response.data.errors.system_error ?? error.response.data.errors.request_error;
          const formattedErrors = errors.map(err => `${err.message}`).join('\n');
          this.loading = false
          return { category_added: false, error: formattedErrors };
        } else {
          this.loading = false
          return { category_added: false, error: "An error occurred during login." };
        }
      } finally {
        this.loading = false;
      }
    }
  },
});
