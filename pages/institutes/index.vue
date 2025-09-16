<script setup>
// Basic Setup
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';
import axios from 'axios';
const toast = useToast();
const confirm = useConfirm();
const config = useRuntimeConfig();

const updateCredentials = async (InstituteCredential) => {
    try {
        await axios.post('/api/Institute/update-credentials', { InstituteCredential });
        console.log('Credentials updated successfully!');
    } catch (error) {
        console.error('Error updating credentials:', error);
    }
};

const showTemplate = (event) => {
    confirm.require({
        target: event.currentTarget,
        group: 'templating',
        message: 'Please confirm to proceed moving forward.',
        icon: 'pi pi-exclamation-circle',
        acceptIcon: 'pi pi-check',
        rejectIcon: 'pi pi-times',
        acceptLabel: 'Confirm',
        rejectLabel: 'Cancel',
        rejectClass: 'p-button-outlined p-button-sm',
        acceptClass: 'p-button-sm',
        accept: () => {
            updateCredentials(InstituteCredential);
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Institutes'
});
const items = ref([{ label: 'List', route: '/Institutes' }]);

// Datatable  related
import { FilterMatchMode } from 'primevue/api';
const currentPage = ref();
const perPage = ref();
const totalRecords = ref();
const filters = ref();
const visible = ref(false);

const initFilters = () => {
    filters.value = {
        institute_id: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_name: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_ein: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_email: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_contact: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_category: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_board: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_type: { value: null, matchMode: FilterMatchMode.CONTAINS },
        institute_gateway: { value: null, matchMode: FilterMatchMode.CONTAINS }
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
const { Institutes, loading } = storeToRefs(useInstituteStore());
const { fetchInstitutes } = useInstituteStore();

async function onPageChange(event) {
    currentPage.value = event.page + 1; // PrimeVue uses 0-based index
    perPage.value = event.rows;
    fetchInstitutes(currentPage.value, perPage.value);
}

const InstituteStatus = [
    {
        name: 'Active',
        value: 'active'
    },
    {
        name: 'Inactive',
        value: 'inactive'
    }
];

const editingRows = ref([]);
const statuses = ref([
    { label: 'Activate', value: 'active' },
    { label: 'Deactivate', value: 'inactive' }
]);

const { fetchRoles } = useRoleStore();

// Mounted hook
onMounted(async () => {
    fetchInstitutes();
    fetchRoles();
    totalRecords.value = Institutes.value.total;
});

//  visibility hook
useVisibilityChange(async () => {
    fetchInstitutes();
    fetchRoles();
    totalRecords.value = Institutes.value.total;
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
            <div class="card col-12">
                <DataTable
                    class="p-datatable-sm"
                    show-gridlines
                    ref="dt"
                    v-model:filters="filters"
                    :value="Institutes"
                    :paginator="true"
                    :rows="10"
                    :rowsPerPageOptions="[10, 25, 50, 100]"
                    dataKey="id"
                    filterDisplay="row"
                    :loading="loading"
                    :totalRecords="totalRecords"
                    @page="onPageChange"
                    scrollable
                    scrollHeight="400px"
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

                    <Column field="institute_logo" header="Logo" class="text-capitalize">
                        <template #body="{ data }">
                            <div v-if="data.institute_logo">
                                <img :src="`${config.public.BASE_URL}/storage/${data.institute_logo}`" alt="Institute Logo" width="80px">
                            </div>
                            <div v-else>
                                N/A
                            </div>
                        </template>
                    </Column>

                    <Column style="min-width: 400px" field="institute_id" header="Institute ID" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by ID" />
                        </template>
                    </Column>

                    <Column style="min-width: 400px" field="institute_name" header="Institute Name" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by name" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_ein" header="EIN" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by EIN" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_email" header="Institute Email" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by email" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_contact" header="Institute Contact" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by contact" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_category" header="Institute Category" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by category" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_type" header="Institute Type" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by type" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_board" header="Institute Board" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by board" />
                        </template>
                    </Column>

                    <Column style="min-width: 300px" field="institute_gateway" header="Payment Gateway" class="text-capitalize">
                        <template #filter="{ filterModel, filterCallback }">
                            <InputText v-model="filterModel.value" type="text" @input="filterCallback()" class="p-column-filter" placeholder="Search by gateway" />
                        </template>
                    </Column>
                </DataTable>
            </div>
        </div>
        <Dialog v-model:visible="visible" modal header="Institute Credentials" :style="{ width: '35rem' }">
            <label for="username" class="block font-bold">Username</label>
            <inputText class="w-full mb-2" v-model="InstituteCredential.username" placeholder="Username" />

            <label for="password" class="block font-bold">password</label>
            <Password class="w-full mb-2" v-model="InstituteCredential.password" placeholder="Password" toggleMask />

            <ConfirmPopup group="templating">
                <template #message="slotProps">
                    <div class="flex flex-column align-items-center w-full gap-3 border-bottom-1 surface-border p-3 mb-3 pb-0">
                        <i :class="slotProps.message.icon" class="text-6xl text-primary-500"></i>
                        <p>{{ slotProps.message.message }}</p>
                    </div>
                </template>
            </ConfirmPopup>

            <Button @click="showTemplate($event)" label="Apply Change" size="small"></Button>
        </Dialog>

        <Dialog v-model:visible="walletDialog" maximizable :breakpoints="{ '1199px': '75vw', '575px': '90vw' }" modal header="Wallets">
            <div class="grid">
                <div class="col-12 lg:col-12">
                    <Accordion :activeIndex="0" expandIcon="pi pi-plus" collapseIcon="pi pi-minus">
                        <AccordionTab v-for="wallet in walletData" :key="wallet.id">
                            <template #header>
                                <span class="flex align-items-center gap-2 w-full">
                                    <span class="font-bold white-space-nowrap">Wallet: {{ wallet.wallet_no }}</span>
                                    <Badge :value="wallet.wallet_mappings.length" class="ml-auto mr-2" />
                                    <span v-if="wallet.status == 'active'"><i class="pi pi-unlock" style="color: green; font-size: 1rem"></i></span>
                                    <span v-if="wallet.status == 'inactive'"><i class="pi pi-lock" style="color: tomato; font-size: 1rem"></i></span>
                                </span>
                            </template>
                            <ConfirmPopup></ConfirmPopup>
                            <Button v-if="wallet.status == 'inactive'" class="mb-2" label="Activate Wallet?" size="small" @click="walletStatusConfirm($event, wallet)"></Button>
                            <Button v-if="wallet.status == 'active'" label="Inactive Wallet?" severity="danger" size="small" class="mb-2" @click="walletStatusConfirm($event, wallet)"></Button>

                            <!-- wallet map -->
                            <div class="card">
                                <Message severity="warn">Payment Code and Portal Type is one time map, it can not be updated later!</Message>
                                <inputText class="mr-2" v-model="wallet.walletAdd.payment_code" id="payment_code" placeholder="Payment Code" />
                                <Dropdown class="mr-2" v-model="wallet.walletAdd.portal" :options="portal_type" optionLabel="name" optionValue="value" placeholder="Portal Type" />
                                <Button :loading="loading" class="mr-2" label="Add" icon="pi pi-plus" :disabled="!wallet.walletAdd.wallet_no || !wallet.walletAdd.payment_code || !wallet.walletAdd.portal" @click="newWalletMap(wallet.walletAdd)" />
                            </div>

                            <DataTable
                                class="p-datatable-sm"
                                v-model:editingRows="editingRows"
                                editMode="row"
                                dataKey="id"
                                @row-edit-save="onRowEditSave"
                                :pt="{
                                    table: { style: 'min-width: 50rem' },
                                    column: {
                                        bodycell: ({ state }) => ({
                                            style: state['d_editing'] && 'padding-top: 0.6rem; padding-bottom: 0.6rem'
                                        })
                                    }
                                }"
                                showGridlines
                                :value="wallet.wallet_mappings"
                                tableStyle="min-width: 50rem"
                            >
                                <template #empty>
                                    <p>No Mapping Found</p>
                                </template>
                                <Column style="min-width: 100px" field="id" header="id"></Column>
                                <Column style="min-width: 100px" field="payment_code" header="Payment Code"></Column>
                                <Column style="min-width: 100px" field="portal" header="Portal"></Column>
                                <Column field="status" header="Status" style="width: 20%">
                                    <template #editor="{ data, field }">
                                        <Dropdown v-model="data[field]" :options="statuses" optionLabel="label" optionValue="value" placeholder="Select a Status">
                                            <template #option="slotProps">
                                                <Tag :value="slotProps.option.value" :severity="getStatusLabel(slotProps.option.value)" />
                                            </template>
                                        </Dropdown>
                                    </template>
                                    <template #body="slotProps">
                                        <Tag :value="slotProps.data.status" :severity="getStatusLabel(slotProps.data.status)" />
                                    </template>
                                </Column>
                                <Column :rowEditor="true" style="width: 10%; min-width: 8rem" bodyStyle="text-align:center"></Column>
                            </DataTable>
                        </AccordionTab>
                    </Accordion>

                    <div class="card grid my-2 align-items-end">
                        <div class="col-12 md:col-6">
                            <label for="mobile" class="font-bold block mb-2">Wallet Number </label>
                            <InputMask class="w-full" id="mobile" v-model="new_wallet.wallet_no" mask="99999999999" placeholder="xxxxxxxxxxx" />
                        </div>

                        <div class="col-12 md:col-6">
                            <label for="bank_account" class="font-bold block mb-2">Bank Account Number </label>
                            <InputNumber class="w-full" v-model="new_wallet.bank_account_no" placeholder="Bank Account Number" :useGrouping="false" />
                        </div>

                        <div class="col-12 md:col-6">
                            <label for="bank_name" class="font-bold block mb-2">Bank Account Name </label>
                            <InputText class="w-full" v-model="new_wallet.bank_account_name" placeholder="Bank Account Name" />
                        </div>

                        <div class="col-12 md:col-6">
                            <Button label="Add Wallet" icon="pi pi-plus-circle" :loading="isAddingWallet" @click="addNewWallet"></Button>
                        </div>
                    </div>
                </div>
            </div>
        </Dialog>
    </div>
</template>
