import axios from 'axios';
import { defineStore } from 'pinia';

export const useCategoryStore = defineStore('categories', {
  state: () => ({
    categories: [],
    loading: false,
    error: null,
  }),
  getters: {
    getCategories(state) {
      return state.categories;
    },
  },
  actions: {
    async fetchCategories() {
      this.loading = true;
      this.error = null;

      try {
        const response = await axios.get('/api/operation-portal/core-category');
        this.categories = response.data.payload.data;
      } catch (error) {
        this.error = error;
        this.loading = false;
        console.error('Error fetching categories:', error);
      } finally {
        this.loading = false;
      }
    },

    async add_subcategory(category_id, subcategory_name) {
      try {
        console.log(category_id, subcategory_name);

        this.loading = true;

        const response = await axios.post('/api/operation-portal/core-subcategories/store', {
          core_category_id: category_id,
          core_subcategory_name: subcategory_name
        });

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
