<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Users'
});
const items = ref([{ label: 'List', route: '/users' }]);

// Datatable  related
import { FilterMatchMode } from 'primevue/api';
const currentPage = ref();
const perPage = ref();
const totalRecords = ref();
const filters = ref();
const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        name: { value: null, matchMode: FilterMatchMode.CONTAINS },
        email: { value: null, matchMode: FilterMatchMode.CONTAINS },
        mobile: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_id: { value: null, matchMode: FilterMatchMode.CONTAINS },
        user_type: { value: null, matchMode: FilterMatchMode.EQUALS },
        status: { value: null, matchMode: FilterMatchMode.EQUALS }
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
import { useAdminStore } from '~/stores/admins';
const { admins, loading } = storeToRefs(useAdminStore());
const { roles } = storeToRefs(useRoleStore());
const { fetchRoles } = useRoleStore();
const { fetchAdmins, add_admin } = useAdminStore();

async function onPageChange(event) {
    currentPage.value = event.page + 1; // PrimeVue uses 0-based index
    perPage.value = event.rows;
    fetchAdmins(currentPage.value, perPage.value);
}
const selected_admin_role = ref('');
const formData = reactive({
    name: '',
    email: '',
    password: '',
    role: '',
    mobile: ''
});

function getRoleValue() {
    formData.role = selected_admin_role.value.name;
    console.log(formData.role);
}

async function submitAdmin() {
     const { status, message, error } = await add_admin(formData);
        if (status == 'success') {
        toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        await fetchAdmins()
    } else {
        // console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
    }
}

onMounted(async () => {
    fetchAdmins();
    fetchRoles('operation');
    totalRecords.value = admins.value.total;
});

//  visibility hook
useVisibilityChange(async () => {
    fetchAdmins();
    fetchRoles('operation');
    totalRecords.value = admins.value.total;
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
        <div class="col-12 md:col-8 lg:col-8">
            <div class="card">
                <DataTable
                    class="p-datatable-sm"
                    show-gridlines
                    ref="dt"
                    v-model:filters="filters"
                    :value="admins"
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

                    <Column field="email" header="Email" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.email }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>

                    <Column field="mobile" header="Contact Number" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.mobile }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>

                    <Column field="user_type" header="User Type" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.user_type ?? 'N/A' }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>

                    <Column field="status" header="Status" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.status }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>

        <div class="col-12 md:col-4 lg:col-4">
            <div class="card">
                <h4>Create Admin</h4>
                <div class="mb-3">
                    <label for="role" class="font-bold block mb-2">Portal Type <span style="color: tomato">*</span></label>
                    <Dropdown class="w-full" v-model="selected_admin_role" :options="roles" optionLabel="name" placeholder="Select Role" @change="getRoleValue" />
                </div>

                <div class="mb-3">
                    <label for="name" class="font-bold block mb-2">Name <span style="color: tomato">*</span></label>
                    <InputText class="w-full" v-model="formData.name" Placeholder="Admin Name"></InputText>
                </div>

                <div class="mb-3">
                    <label for="name" class="font-bold block mb-2">Email Address <span style="color: tomato">*</span></label>
                    <InputText class="w-full" v-model="formData.email" placeholder="Email Address" />
                </div>

                <div class="mb-3">
                    <label for="password" class="font-bold block mb-2">Password <span style="color: tomato">*</span></label>
                    <Password class="w-full" v-model="formData.password" toggleMask placeholder="Set Password" />
                </div>

                <div class="mb-3">
                    <label for="mobile" class="font-bold block mb-2">Contact <span style="color: tomato">*</span></label>
                    <InputMask class="w-full" id="mobile" v-model="formData.mobile" mask="99999999999" placeholder="xxxxxxxxxxx" />
                </div>

                <Button :loading="loading" label="CREATE" size="small" icon="pi pi-user-plus" @click="submitAdmin" />
            </div>
        </div>
    </div>
</template>
