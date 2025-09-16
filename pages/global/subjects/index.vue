<script setup>
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useToast } from 'primevue/usetoast';
import { useConfirm } from 'primevue/useconfirm';

// Pinia store
import { storeToRefs } from 'pinia';
import { useSubjectStore } from '~/stores/Subjects';
const { subjectList, loading } = storeToRefs(useSubjectStore());
const { fetchSubjects, add_subject, updateSubject } = useSubjectStore();

const toast = useToast();
const formData = reactive({
    subject_name: null,
    subject_code: null
});
// add Subject
async function submitSubject() {
    try {
        const { status, message, error } = await add_subject(formData);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'Something went wrong! Try Later', group: 'br', life: 5000 });
    } finally {
        await fetchSubjects();
    }
}

// Mounted hook
onMounted(async () => {
    await fetchSubjects();
});
//  visibility hook
useVisibilityChange(async () => {
    await fetchSubjects();
});

const visible = ref(false);
const updateSubjectData = reactive({
    id: null,
    subject_name: null,
    subject_code: null
});
const openDialog = (subject_info) => {
    updateSubjectData.id = subject_info.id;
    updateSubjectData.subject_name = subject_info.subject_name;
    updateSubjectData.subject_code = subject_info.subject_code;
    visible.value = true;
};

const updateRequest = async () => {
    try {
        const { status, message, error } = await updateSubject(updateSubjectData);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'Something went wrong! Try Later', group: 'br', life: 5000 });
    } finally {
        visible.value = false;
        await fetchSubjects();
    }
};
</script>
<template>
    <Toast position="bottom-right" group="br" />
    <div class="card">
        <div class="grid gap-2 align-items-end">
            <div>
                <label for="subject_name">Subject Name</label>
                <InputText v-model="formData.subject_name" required id="subject_name" class="w-full" placeholder="Subject Name" />
            </div>

            <div>
                <label for="subject_code">Subject Code</label>
                <InputText v-model="formData.subject_code" required id="subject_code" class="w-full" placeholder="Subject Code" />
            </div>

            <div>
                <Button label="Save" icon="pi pi-check-circle" :loading="loading" @click="submitSubject" />
            </div>
        </div>
    </div>
    <div class="card">
        <DataTable
            class="p-datatable-sm"
            show-gridlines
            ref="dt"
            v-model:filters="filters"
            :value="subjectList"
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
            <Column field="id" header="ID" class="text-capitalize"></Column>
            <Column field="subject_name" header="Subject Name" class="text-capitalize"></Column>
            <Column field="subject_code" header="Subject Code" class="text-capitalize"></Column>
            <Column field="Action">
                <template #body="slotProps">
                    <Button icon="pi pi-pencil" size="small" text rounded aria-label="Cancel" @click="openDialog(slotProps.data)" />
                </template>
            </Column>
        </DataTable>
        <Dialog v-model:visible="visible" modal header="Edit Profile" :style="{ width: '25rem' }">
            <div>
                <label for="store_id">Subject Name</label>
                <InputText v-model="updateSubjectData.subject_name" required id="subjectName" class="w-full" placeholder="Subject Name" />
            </div>

            <div>
                <label for="store_id">Subject Code</label>
                <InputText v-model="updateSubjectData.subject_code" required id="subjectCode" class="w-full" placeholder="Subject Code" />
            </div>

            <div class="flex justify-content-end gap-2 mt-5">
                <Button type="button" label="Cancel" severity="secondary" @click="visible = false" size="small"></Button>
                <Button type="button" label="Save" :loading="loading" @click="updateRequest" icon="pi pi-check-circle" size="small"></Button>
            </div>
        </Dialog>
    </div>
</template>
