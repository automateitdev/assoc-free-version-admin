<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Wallets'
});
const items = ref([{ label: 'List', route: '/wallets' }]);

// Datatable  related
import { FilterMatchMode } from 'primevue/api';
const currentPage = ref();
const perPage = ref();
const totalRecords = ref();
const filters = ref();
const initFilters = () => {
    filters.value = {
        global: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_id: { value: null, matchMode: FilterMatchMode.CONTAINS },
        wallet_no: { value: null, matchMode: FilterMatchMode.CONTAINS },
        wallet_code: { value: null, matchMode: FilterMatchMode.CONTAINS },
        payment_partner_name: { value: null, matchMode: FilterMatchMode.CONTAINS },
        bank_acc: { value: null, matchMode: FilterMatchMode.EQUALS },

        portal: { value: null, matchMode: FilterMatchMode.EQUALS },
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
import { useWalletStore } from '~/stores/wallets';
import axios from 'axios';
const { wallets, loading } = storeToRefs(useWalletStore());
const { fetchRoles } = useRoleStore();
const { fetchWallets, add_wallet_maps } = useWalletStore();

async function onPageChange(event) {
    currentPage.value = event.page + 1; // PrimeVue uses 0-based index
    perPage.value = event.rows;
    fetchWallets(currentPage.value, perPage.value);
}

const visible = ref(false);
const isUpdating = ref(false)
const selectedToEdit = reactive({
    institute_id: '',
    wallet_no: '',
    wallet_code: '',
    payment_partner_name: '',
    bank_acc: '',
    pin_code: '',
    portal: ''
});
const selected_portal = ref('');

const portal_type = ref([
    { name: 'Fixed', type: 'FIXED' },
    { name: 'Open', type: 'OPEN' }
]);
function showEditDialog(data, type) {
    visible.value = true;
    selectedToEdit.id = data.id
    selectedToEdit.institute_id = data.institute_id
    selectedToEdit.wallet_no = data.wallet_no
    selectedToEdit.wallet_code = data.wallet_code
    selectedToEdit.payment_partner_name = data.payment_partner_name
    selectedToEdit.bank_acc = data.bank_acc
    selectedToEdit.pin_code = data.bank_acc
    selectedToEdit.portal = data.portal
    selectedToEdit.status = data.status

    selected_portal.value = portal_type.value.find(option => option.name === selectedToEdit.portal);
}

// Mounted hook moved outside the data object
onMounted(async () => {
    fetchWallets();
    totalRecords.value = wallets.value.totaltotal;
    document.addEventListener('visibilitychange', handleVisibilityChange);
});
function getPortalValue() {
    selectedToEdit.portal = selected_portal.value.name;
}

// Function to handle visibility change
function handleVisibilityChange() {
    if (document.visibilityState === 'visible') {
        // Page is visible, call the API
        fetchWallets();
    }
}

async function updateWallet() {
    try {
        isUpdating.value = true
        const {id,...selectedValues } = selectedToEdit;
        const response = await axios.put(`/api/operation-portal/wallet/${selectedToEdit.id}`, selectedToEdit);
        if (response.data.payload.data.status == 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail:response.data.payload.data.message , group: 'br', life: 5000 });
            await fetchWallets();
            isUpdating.value = false
        }
    } catch (error) {
        // console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: error.data.payload.data.message, group: 'br', life: 5000 });
        isUpdating.value = false
        console.log(err)
    }finally {
        isUpdating.value = false
        visible.value = false
    }
}

// Remove event listener when component is unmounted
onUnmounted(() => {
    document.removeEventListener('visibilitychange', handleVisibilityChange);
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
        <div class="col-12 lg:col-12">
            <div class="card">
                <DataTable
                    class="p-datatable-sm"
                    show-gridlines
                    ref="dt"
                    v-model:filters="filters"
                    :value="wallets.data"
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
                    <template #header>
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
                    </template>

                    <Column field="institute_id" header="Institute ID" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.institute_id }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Institute ID" />
                        </template>
                    </Column>

                    <Column field="wallet_no" header="Wallet" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.wallet_no }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Wallet Number" />
                        </template>
                    </Column>

                    <Column field="wallet_code" header="Wallet Code" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.wallet_code }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Wallet Code" />
                        </template>
                    </Column>

                    <Column field="payment_partner_name" header="Partner" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.payment_partner_name ?? 'N/A' }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Partner Name" />
                        </template>
                    </Column>

                    <Column field="bank_acc" header="Bank Account" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.bank_acc ?? 'N/A' }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Bank Account" />
                        </template>
                    </Column>

                    <!-- <Column field="pin_code" header="PIN" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.pin_code ?? 'N/A' }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="PIN" />
                        </template>
                    </Column> -->

                    <Column field="portal" header="Portal Type" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.portal }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Portal Type" />
                        </template>
                    </Column>

                    <Column field="status" header="Status" class="text-capitalize">
                        <template #body="{ data }">
                            {{ data.status }}
                        </template>
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Status" />
                        </template>
                    </Column>

                    <Column field="Edit" header="Edit" class="text-capitalize">
                        <template #body="{ data }">
                            <Icon name="line-md:edit-twotone-full" size="1.5rem" color="rgb(2,220,22)" @click="showEditDialog(data)"></Icon>
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
    </div>

    <Dialog v-model:visible="visible" modal header="Update Wallet" :style="{ width: '35rem' }">
        <span class="block mb-5 font-bold" style="color: #4CAF50;">Wallet Number: {{ selectedToEdit.wallet_no }}</span>

        <div class="mb-4">
            <!--  <div class="mb-3">
                <label for="institute_id" class="font-bold block mb-2">Institute ID <span style="color: tomato">*</span></label>
                <InputText class="w-full" v-model="selectedToEdit.institute_id" placeholder="Institute ID" />
            </div>

            <div>
                <label for="mobile" class="font-bold block mb-2">Wallet Number <span style="color: tomato">*</span></label>
                <InputMask class="w-full" id="mobile" v-model="selectedToEdit.wallet_no" mask="" placeholder="---------" />
            </div> 
            
            <div class="mb-3">
                <label for="wallet_code" class="font-bold block mb-2">Wallet Code <span style="color: tomato">*</span></label>
                <InputNumber class="w-full" v-model="selectedToEdit.wallet_code" placeholder="Wallet Code" inputId="withoutgrouping" :useGrouping="false" />
            </div>

            <div class="mb-3">
                <label for="pin_code" class="font-bold block mb-2">Wallet Pin Code <span style="color: tomato">*</span></label>
                <Password class="w-full" v-model="selectedToEdit.pin_code" toggleMask :feedback="false" placeholder="Wallet Pin" inputId="withoutgrouping" :useGrouping="false" />
            </div>


            <div class="mb-3">
                <label for="bank_acc" class="font-bold block mb-2">Bank Account Number <span style="color: tomato">*</span></label>
                <InputNumber class="w-full" v-model="selectedToEdit.bank_acc" placeholder="Bank Account" inputId="withoutgrouping" :useGrouping="false" />
            </div>

            <div class="mb-3">
                <label for="pay_partner_name" class="font-bold block mb-2">Payment partner Name <span style="color: tomato">*</span></label>
                <InputText class="w-full" v-model="selectedToEdit.payment_partner_name" placeholder="Payment Partner Name" />
            </div> -->

            
            <div class="mb-3">
                <label for="portal" class="font-bold block mb-2">Portal Type <span style="color: tomato">*</span></label>
                <Dropdown
                    class="w-full"
                    v-model="selected_portal"
                    :options="portal_type"
                    optionLabel="name"
                    placeholder="Select Portal"
                    @change="getPortalValue"
                />
            </div>


            <div class="mb-3">
                <label for="portal" class="font-bold block mb-2">Portal Type <span style="color: tomato">*</span></label>
                <Dropdown
                    class="w-full"
                    v-model="selectedToEdit.status"
                    :options="['active', 'inactive']"
                    placeholder="Select Status"
                    @change="getPortalValue"
                />
            </div>

            
        </div>
        <div class="flex justify-content-end gap-2">
            <Button type="button" label="Cancel" severity="secondary" @click="visible=false" size="small" :loading="isUpdating"></Button>
            <Button type="button" label="Save" @click="updateWallet" size="small" :loading="isUpdating"></Button>
        </div>
    </Dialog>
</template>
