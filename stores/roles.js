import axios from 'axios';
import { defineStore } from 'pinia';

export const useRoleStore = defineStore('roles', {
  state: () => ({
    roles: [],
    loading: false,
    error: null,
  }),
  getters: {
    getroles(state) {
      return state.roles;
    },
  },
  actions: {
    async fetchRoles(portal_type) {
      // console.log(portal_type);
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/roles', {
          params: {
            portal: portal_type
          }
        });
        this.roles = response.data.payload.data;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching roles:', error);
      } finally {
        this.loading = false;
      }
    },
  },
});
