<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Global Settings'
});
const items = ref([{ label: 'Categories', route: '/global/categories' }]);

// Datatable  related
import { FilterMatchMode } from 'primevue/api';
const filters = ref();
const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        core_category_name: { value: null, matchMode: FilterMatchMode.STARTS_WITH }
    };
};
initFilters();
const expandedRows = ref([]);
const cats = [];
const dt = ref();
const exportCSV = () => {
    dt.value.exportCSV();
};

// Pinia store
import { storeToRefs } from 'pinia';
import { useCategoryStore } from '~/stores/categories';
const categoryStore = useCategoryStore();
const { categories, loading } = storeToRefs(useCategoryStore());
const { fetchCategories, add_subcategory } = useCategoryStore();

// Component Based
const new_subcategory = ref();
const selected_category = ref();

async function handleSubcategorySubmit() {
    // Send data to Pinia store action
    const { status, message, error } = await add_subcategory(selected_category.value.id, new_subcategory.value);
    if (status == 'success') {
        toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        selected_category.value = null,
        new_subcategory.value = null,
        await fetchCategories();
    } else {
        // console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
    }
}

function collapseAll() {
    expandedRows.value = [];
}
function expandAll() {
    expandedRows.value = categories.value.reduce((acc, p) => {
        acc[p.id] = true;
        return acc;
    }, {});
}

// Mounted hook moved outside the data object
onMounted(async () => {
    fetchCategories();
});
useVisibilityChange(async () => {
    fetchCategories();
});
</script>

<template>
    <Toast position="bottom-right" group="br" />
    <div class="mb-3">
        <Breadcrumb :home="home" :model="items">
            <template #separator> / </template>
        </Breadcrumb>
    </div>
    <div class="grid">
        <!-- <div class="col-12 lg:col-12 xl:col-4">
            <div class="card">
                <DataTable class="p-datatable-sm" show-gridlines ref="dt" v-model:filters="filters" :value="categories" paginator :rows="10" dataKey="id" filterDisplay="row" :loading="loading" :globalFilterFields="['core_category_name']">
                    <template #empty> No Data Found. </template>
                    <template #loading>
                        <svg xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" viewBox="0 0 24 24">
                            <g fill="none" stroke="rgb(237, 251, 251)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                                <path d="M3 12a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9" stroke-dasharray="18 18" stroke-dashoffset="18">
                                    <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite" fill="freeze" />
                                </path>

                                <path d="M17 12a5 5 0 1 0-5 5" stroke-dasharray="10 10" stroke-dashoffset="10">
                                    <animateTransform attributeName="transform" type="rotate" from="360 12 12" to="0 12 12" dur="1s" repeatCount="indefinite" fill="freeze" />
                                </path>
                            </g>
                        </svg>
                    </template>
                    <Column field="core_category_name" header="Categories" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.core_category_name }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div> -->
        <div class="col-12 lg:col-12 xl:col-7">
            <div class="card">
                <DataTable class="p-datatable-sm" show-gridlines v-model:expandedRows="expandedRows" :value="categories" dataKey="id" :loading="loading">
                    <!-- <template #header>
                        <div class="flex flex-wrap justify-content-end gap-2">
                            <Button size="small" text icon="pi pi-plus" label="Expand All" @click="expandAll" />
                            <Button size="small" text icon="pi pi-minus" label="Collapse All" @click="collapseAll" />
                        </div>
                    </template> -->
                    <Column expander style="width: 5rem" />
                    <template #empty> No Data Found. </template>
                    <template #loading>
                        <svg xmlns="http://www.w3.org/2000/svg" width="3em" height="3em" viewBox="0 0 24 24">
                            <g fill="none" stroke="rgb(237, 251, 251)" stroke-linecap="round" stroke-linejoin="round" stroke-width="2">
                                <path d="M3 12a9 9 0 0 0 9 9a9 9 0 0 0 9-9a9 9 0 0 0-9-9" stroke-dasharray="18 18" stroke-dashoffset="18">
                                    <animateTransform attributeName="transform" type="rotate" from="0 12 12" to="360 12 12" dur="1s" repeatCount="indefinite" fill="freeze" />
                                </path>

                                <path d="M17 12a5 5 0 1 0-5 5" stroke-dasharray="10 10" stroke-dashoffset="10">
                                    <animateTransform attributeName="transform" type="rotate" from="360 12 12" to="0 12 12" dur="1s" repeatCount="indefinite" fill="freeze" />
                                </path>
                            </g>
                        </svg>
                    </template>
                    <Column field="core_category_name" header="Category">
                        <template #body="{ data }">
                            <span class="fw-bold">{{ data.core_category_name }}</span> : Subcategories {{ data.coresubcategories.length }}
                        </template>
                    </Column>

                    <template #expansion="slotProps">
                        <div class="p-3" v-if="slotProps.data.coresubcategories.length > 0">
                            <DataTable show-gridlines class="p-datatable-sm" :value="slotProps.data.coresubcategories">
                                <Column field="core_subcategory_name" header="Subcategories"> </Column>
                            </DataTable>
                        </div>
                        <div class="p-3" v-else><small class="text-secondary">No Subcategories</small></div>
                    </template>
                </DataTable>
            </div>
        </div>
        <div class="col-12 lg:col-12 xl:col-5">
            <div class="card">
                <div class="grid">
                    <div class="col-12">
                        <Dropdown v-model="selected_category" :options="categories" filter optionLabel="core_category_name" placeholder="Select Category" class="w-full"> </Dropdown>
                    </div>
                    <div class="col-12">
                        <InputText id="username" v-model="new_subcategory" aria-describedby="username-help" placeholder="Subcategory Name" class="w-full" />
                    </div>
                    <div class="col-12">
                        <Button :disabled="!new_subcategory || !selected_category" label="Add Subcategory" :loading="loading" size="small" icon="pi pi-plus-circle" @click="handleSubcategorySubmit"></Button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
