import axios from 'axios';
import { defineStore } from 'pinia';

export const useWalletStore = defineStore('wallets', {
  state: () => ({
    wallets: [],
    loading: false,
    error: null,
  }),
  getters: {
    getWallets(state) {
      return state.wallets;
    },
  },
  actions: {
    async fetchWallets(current = 1, perPage = 20) {
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/wallet', {
          page: current,
          per_page: perPage
        });
        this.wallets = response.data.payload.data;
      } catch (error) {
        this.error = error;
        // console.error('Error fetching wallets:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_wallet(formData) {
      try {
        // console.log('formData');

        this.loading = true;

        const response = await axios.post(`/api/operation-portal/add-wallet`, formData);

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
    },

    async add_wallet_map(formData) {
      try {
        this.loading = true;
        const response = await axios.post(`/api/operation-portal/wallet-mapping`, formData);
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
    },

    async walletStatusUpdate(formData) {
      try {
        this.loading = true;
        console.log(formData)
        const response = await axios.post(`/api/operation-portal/wallet/status-update`, formData);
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
    },


    async walletMapStatusToggle(formData) {
      try {
        // console.log(formData);
        this.loading = true;
        console.log(formData)
        const response = await axios.post(`/api/operation-portal/wallet-map/status-update`, formData);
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
