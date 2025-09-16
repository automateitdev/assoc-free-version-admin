<script setup>
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';

// Pinia store
import { storeToRefs } from 'pinia';
import { useInstituteStore } from '~/stores/institutes';

//
const { Institutes,admissionInfo, loading } = storeToRefs(useInstituteStore());
const { fetchInstitutes, fetchAdmissionInfo, add_institute_admission } = useInstituteStore();

const toast = useToast();
const confirm = useConfirm();

// Mounted hook
onMounted(async () => {
    await fetchInstitutes();
    await fetchAdmissionInfo()
});
//  visibility hook
useVisibilityChange(async () => {
    await fetchInstitutes();
    await fetchAdmissionInfo()
});
const statusOpts = ref([
    {
        label: 'Active',
        value: 'ACTIVE'
    },
    {
        label: 'Inactive',
        value: 'INACTIVE'
    }
]);
const formData = reactive({
    institute_details_id: null,
    amount: null,
    status: null,
});

async function submitAdmission() {
    try {
        const { status, message, error } = await add_institute_admission(formData);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'An unexpected error occured!', group: 'br', life: 5000 });
    } finally {
        await fetchInstitutes();
        await fetchAdmissionInfo()
    }
}
</script>
<template>
    <Toast position="bottom-right" group="br" />
    <div class="card">
        <div class="grid gap-2 align-items-end">
            <div>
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
                <label for="amount">Fee Amount</label>
                <InputNumber v-model="formData.amount" min="0" placeholder="Fee Amount" class="w-full" />
            </div>

            <div>
                <label for="amount">Activation</label>
                <Dropdown v-model="formData.status" :options="statusOpts" optionLabel="label" optionValue="value"  class="w-full" placeholder="Select Status"/>
            </div>
            <div>
                <Button label="Save" icon="pi pi-check-circle" :loading="loading" @click="submitAdmission" />
            </div>
        </div>
    </div>
    <div class="card">
        <DataTable
            class="p-datatable-sm"
            show-gridlines
            ref="dt"
            v-model:filters="filters"
            :value="admissionInfo"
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
            <Column field="amount" header="Fee Amount" class="text-capitalize"></Column>
            <Column field="status" header="Admission Status" class="text-capitalize"></Column>
            
        </DataTable>
    </div>
</template>
