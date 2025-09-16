<script setup>
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';

// Pinia store
import { storeToRefs } from 'pinia';
import { usePaymentStore } from '~/stores/Payments';
import { useInstituteStore } from '~/stores/institutes';
const { ssl, loading } = storeToRefs(usePaymentStore());

//
const { Institutes } = storeToRefs(useInstituteStore());
const { fetchSSL, add_SSL, removeSSL, updateSSL } = usePaymentStore();
const { fetchInstitutes } = useInstituteStore();

const toast = useToast();
const confirm = useConfirm();

// add ssl
async function submitSSL() {
    try {
        const { status, message, error } = await add_SSL(formData);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'Something went wrong! Try Later', group: 'br', life: 5000 });
    } finally {
        await fetchSSL();
    }
}

// Mounted hook
onMounted(async () => {
    await fetchInstitutes();
    await fetchSSL();
});
//  visibility hook
useVisibilityChange(async () => {
    await fetchInstitutes();
    await fetchSSL();
});

const formData = reactive({
    store_id: null,
    store_password: null,
    institute_details_id: null
});

const deleteSSLinfo = async (ssl_id) => {
    try {
        const { status, message, error } = await removeSSL(ssl_id);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'Something went wrong! Try Later', group: 'br', life: 5000 });
    } finally {
        await fetchSSL();
    }
};

const confirm2 = (event, ssl_id) => {
    confirm.require({
        target: event.currentTarget,
        message: 'Do you want to delete this record?',
        icon: 'pi pi-info-circle',
        rejectClass: 'p-button-secondary p-button-outlined p-button-sm',
        acceptClass: 'p-button-danger p-button-sm',
        rejectLabel: 'Cancel',
        acceptLabel: 'Delete',
        accept: async () => {
            toast.add({ severity: 'info', summary: 'Confirmed', detail: 'Record deleted', life: 3000 });
            await deleteSSLinfo(ssl_id);
        },
        reject: () => {
            toast.add({ severity: 'error', summary: 'Rejected', detail: 'You have rejected', life: 3000 });
        }
    });
};

const visible = ref(false);
const updateSSLData = reactive({
    id:null,
    store_id: null,
    store_password: null,
    institute_details_id: null
});
const openDialog = (ssl_info) => {
    updateSSLData.id = ssl_info.id;
    updateSSLData.store_id = ssl_info.store_id;
    updateSSLData.institute_details_id = ssl_info.institute_details_id;
    visible.value = true;
};

const updateRequest = async () => {
    try {
        const { status, message, error } = await updateSSL(updateSSLData);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'Something went wrong! Try Later', group: 'br', life: 5000 });
    } finally {
        visible.value = false
        await fetchSSL();
    }
}

</script>
<template>
    <Toast position="bottom-right" group="br" />
    <div class="card">
        <div class="grid gap-2 align-items-end">
            <div>
                <label for="store_id">Store ID</label>
                <InputText v-model="formData.store_id" required id="store_id" class="w-full" placeholder="Store ID" />
            </div>
            <div>
                <label for="store_pass">Store Password</label>
                <Password v-model="formData.store_password" required id="store_pass" class="w-full" placeholder="Store Password" :feedback="false" toggleMask />
            </div>
            <div>
                <label for="institute_details_id">Institute Details ID</label>
                <label for="institute_details_id">Institute Details ID</label>
                <Dropdown v-model="formData.institute_details_id" :options="Institutes" optionLabel="institute_id" optionValue="id" placeholder="Select a Institute" checkmark :highlightOnSelect="false" class="w-full">
                    <template #option="slotProps">
                        <div class="flex align-items-center">
                            <div>{{ slotProps.option.institute_id }} : {{ slotProps.option.institute_name }}</div>
                        </div>
                    </template>
                </Dropdown>
            </div>
            <div>
                <Button label="Save" icon="pi pi-check-circle" :loading="loading" @click="submitSSL" />
            </div>
        </div>
    </div>
    <div class="card">
        <DataTable
            class="p-datatable-sm"
            show-gridlines
            ref="dt"
            v-model:filters="filters"
            :value="ssl"
            :paginator="true"
            :rows="10"
            :rowsPerPageOptions="[10, 25, 50, 100]"
            dataKey="id"
            filterDisplay="row"
            :loading="loading"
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
            <Column field="institute_id" header="Institute ID" class="text-capitalize"></Column>
            <Column field="institute_name" header="Institute Name" class="text-capitalize"></Column>
            <Column field="store_id" header="Store ID" class="text-capitalize"></Column>
            <Column field="Action">
                <template #body="slotProps">
                    <ConfirmPopup></ConfirmPopup>
                    <Button icon="pi pi-trash" size="small" severity="danger" text rounded aria-label="Cancel" @click="confirm2($event, slotProps.data.id)" />

                    <Button icon="pi pi-pencil" size="small" text rounded aria-label="Cancel" @click="openDialog(slotProps.data)" />
                    <Dialog v-model:visible="visible" modal header="Edit Profile" :style="{ width: '25rem' }">

                        <div>
                            <label for="store_id">Store ID</label>
                            <InputText v-model="updateSSLData.store_id" required id="store_id" class="w-full" placeholder="Store ID" />
                        </div>
                        <div>
                            <label for="store_pass">Store Password</label>
                            <Password v-model="updateSSLData.store_password" required id="store_pass" class="w-full" placeholder="Store Password" :feedback="false" toggleMask />
                        </div>
                        <div>
                            <label for="institute_details_id">Institute Details ID</label>
                            <Dropdown v-model="updateSSLData.institute_details_id" :options="Institutes" optionLabel="institute_id" optionValue="id" placeholder="Select a Institute" checkmark :highlightOnSelect="false" class="w-full">
                                <template #option="slotProps">
                                    <div class="flex align-items-center">
                                        <div>{{ slotProps.option.institute_id }} : {{ slotProps.option.institute_name }}</div>
                                    </div>
                                </template>
                            </Dropdown>
                        </div>

                        <div class="flex justify-content-end gap-2 mt-5">
                            <Button type="button" label="Cancel" severity="secondary" @click="visible = false" size="small"></Button>
                            <Button type="button" label="Save" :loading="loading" @click="updateRequest" icon="pi pi-check-circle" size="small"></Button>
                        </div>
                    </Dialog>
                </template>
            </Column>
        </DataTable>
    </div>
</template>
