<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Institutes'
});
const items = ref([{ label: 'Create', route: '/Institutes/create' }]);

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
import { useInstituteStore } from '~/stores/institutes';
import { useRoleStore } from '~/stores/roles';
import InputText from 'primevue/inputtext';
const { Institutes, loading } = storeToRefs(useInstituteStore());
const { roles } = storeToRefs(useRoleStore());
const { fetchRoles } = useRoleStore();
const { fetchInstitutes, add_Institute } = useInstituteStore();

async function onPageChange(event) {
    currentPage.value = event.page + 1; // PrimeVue uses 0-based index
    perPage.value = event.rows;
    fetchInstitutes(currentPage.value, perPage.value);
}

// Gateways
const gateways = ref([
    { name: 'Shonali Payment Gateway', code: 'SPG' },
    { name: 'SSLCOMMERZ', code: 'SSL' }
]);

const formData = reactive({
    institute_id: '',
    institute_name: '',
    institute_ein: '',
    institute_contact: '',
    institute_email: '',
    institute_category: '',
    institute_type: '',
    institute_board: '',
    institute_address: '',
    institute_district: '',
    institute_sub_district: '',
    institute_division: '',
    logo: null,
    gateway: '',
    username: '',
    password: '',
});

const file = ref(null);
const imagePreview = ref(null);
function handleLogoFile(event) {
    file.value = event.target.files ? event.target.files[0] : null;
    if (file.value) {
        imagePreview.value = URL.createObjectURL(file.value);
    } else {
        imagePreview.value = null;
    }
    formData.logo = file.value;
}

async function submitInstitute() {
    const formPayload = new FormData();
    for (const key in formData) {
        if (formData.hasOwnProperty(key)) {
            formPayload.append(key, formData[key]);
        }
    }

    const { status, message, error } = await add_Institute(formPayload);
    if (status === 'success') {
        toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        await fetchInstitutes();
    } else {
        toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
    }
}
</script>

<template>
    <Toast position="bottom-right" group="br" />

    <div class="mb-3">
        <Breadcrumb :home="home" :model="items">
            <template #separator> / </template>
        </Breadcrumb>
    </div>

    <div class="grid">
        <div class="col-12 lg:col-12">
            <div class="card">
                <div>
                    <div class="grid mb-4">
                        <div class="col-12 md:col-4 lg:col-3">
                            <div class="col-12 md:col-4 lg:col-3" v-if="imagePreview">
                                <img :src="imagePreview" alt="Image Preview" class="w-full mt-2" />
                            </div>
                            <label for="logoFile" class="p-button p-component p-button-info m-0"><i class="pi pi-plus mr-2"></i><small>Institute Logo</small></label>
                            <input id="logoFile" type="file" class="form-control" @change="handleLogoFile($event)" accept="image/*" style="display: none" />
                        </div>
                    </div>
                    <div class="grid mb-4">
                        <div class="col-12 md:col-4 lg:col-4">
                            <label for="ins_name" class="font-bold block mb-2">Institute Name </label>
                            <InputText class="w-full" id="ins_name" v-model="formData.institute_name" placeholder="Institute Name" />
                        </div>

                        <div class="col-12 md:col-8 lg:col-8">
                            <label for="ins_address" class="font-bold block mb-2">Institute Address </label>
                            <InputText class="w-full" id="ins_address" v-model="formData.institute_address" placeholder="Institute Address" />
                        </div>
                    </div>

                    <div class="grid mb-4">
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_id" class="font-bold block mb-2">Institute ID <span style="color: tomato">*</span></label>
                            <InputText class="w-full" id="ins_id" v-model="formData.institute_id" placeholder="Institute ID" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_ein" class="font-bold block mb-2">Institute EIN </label>
                            <InputText class="w-full" id="ins_ein" v-model="formData.institute_ein" placeholder="Institute EIN" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_contact" class="font-bold block mb-2">Institute Contact </label>
                            <InputMask class="w-full" id="ins_contact" v-model="formData.institute_contact" mask="99999999999" placeholder="xxxxxxxxxxx" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_email" class="font-bold block mb-2">Institute Email </label>
                            <input type="email" id="ins_email" class="p-inputtext p-component w-full" v-model="formData.institute_email" placeholder="Institute Email Address" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_category" class="font-bold block mb-2">Institute Category </label>
                            <InputText id="ins_category" class="w-full" v-model="formData.institute_category" placeholder="Institute Category" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_type" class="font-bold block mb-2">Institute Type </label>
                            <InputText id="ins_type" class="w-full" v-model="formData.institute_type" placeholder="Institute Type" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_board" class="font-bold block mb-2">Institute Board </label>
                            <InputText id="ins_board" class="w-full" v-model="formData.institute_board" placeholder="Institute Board" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_district" class="font-bold block mb-2">Institute District </label>
                            <InputText id="ins_district" class="w-full" v-model="formData.institute_district" placeholder="Institute District" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_sub_district" class="font-bold block mb-2">Institute Sub District </label>
                            <InputText id="ins_sub_district" class="w-full" v-model="formData.institute_sub_district" placeholder="Institute Sub-District" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_division" class="font-bold block mb-2">Institute Division </label>
                            <InputText id="ins_division" class="w-full" v-model="formData.institute_division" placeholder="Institute Division" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="ins_division" class="font-bold block mb-2">Payment Gateway <span style="color: tomato">*</span></label>
                            <Dropdown v-model="formData.gateway" :options="gateways" optionLabel="name" optionValue="code" placeholder="Select Gateway" checkmark :highlightOnSelect="true" class="w-full" />
                        </div>
                    </div>

                    <h4>Admin Section</h4>
                    <div class="grid">
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="username" class="font-bold block mb-2"> Admin Username <span style="color: tomato">*</span></label>
                            <InputText id="username" class="w-full" v-model="formData.username" placeholder="Admin Username" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="password" class="font-bold block mb-2">Admin Password <span style="color: tomato">*</span></label>
                            <Password class="w-full" v-model="formData.password" toggleMask placeholder="Admin Password" />
                        </div>
                    </div>
                    <Button :loading="loading" label="Add Institute" size="small" icon="pi pi-user-plus" @click="submitInstitute" />
                </div>
            </div>
        </div>
    </div>
</template>
