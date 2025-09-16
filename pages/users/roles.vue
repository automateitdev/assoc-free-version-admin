<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Administrations'
});
const items = ref([{ label: 'Roles', route: '/global/roles' }]);

// Datatable  related
import { FilterMatchMode } from 'primevue/api';
const currentPage = ref();
const perPage = ref();
const totalRecords = ref();
const filters = ref();
const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { value: null, matchMode: FilterMatchMode.STARTS_WITH }
    };
};
initFilters();

const dt = ref();
const exportCSV = () => {
    dt.value.exportCSV();
};

// Pinia store
import { storeToRefs } from 'pinia';
import { useRoleStore } from '~/stores/roles';
const roleStore = useRoleStore();
const { roles, loading } = storeToRefs(useRoleStore());
const { fetchRoles, add_roles } = useRoleStore();

async function onPageChange(event) {
    currentPage.value = event.page + 1; // PrimeVue uses 0-based index
    perPage.value = event.rows;
    fetchRoles(currentPage.value, perPage.value);
}
// Mounted hook moved outside the data object
onMounted(async () => {
    fetchRoles('operation');
    totalRecords.value = roles.value.total;
});

//  visibility hook
useVisibilityChange(async () => {
    fetchRoles('operation');
    totalRecords.value = roles.value.total;
});
</script>

<template>
    <div class="mb-3">
        <Breadcrumb :home="home" :model="items">
            <template #separator> / </template>
        </Breadcrumb>
    </div>
    <div class="grid">
        <div class="col-12 lg:col-12 xl:col-4">
            <div class="card">
                <DataTable
                    class="p-datatable-sm"
                    show-gridlines
                    ref="dt"
                    v-model:filters="filters"
                    :value="roles"
                    :paginator="true"
                    :rows="10"
                    :rowsPerPageOptions="[10, 25, 50, 100]"
                    dataKey="id"
                    filterDisplay="row"
                    :loading="loading"
                    :globalFilterFields="['name', 'group_name']"
                    :totalRecords="totalRecords"
                    @page="onPageChange"
                >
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
                    <!-- <template #header> 
                        <div class="flex justify-content-between">
                            <div>
                                <Button size="small" color="red" style="margin-right: 5px" @click="printDocument()">PDF</Button>
                                <Button size="small" @click="exportCSV($event)">CSV</Button>
                            </div>
                            <span class="p-input-icon-left ml-2">
                                <i class="pi pi-search" />
                                <InputText v-model="filters['global'].value" placeholder="Keyword Search" />
                            </span>
                        </div>
                    </template> -->
                    <Column field="name" header="Name" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.name }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
    </div>
</template>
