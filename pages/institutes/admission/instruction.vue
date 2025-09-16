<script setup>
import { storeToRefs } from 'pinia';
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useToast } from 'primevue/usetoast';

import { useInstituteStore } from '~/stores/institutes';
const { admissionInstruction, loading } = storeToRefs(useInstituteStore());
const { add_admission_instruction, fetchAdmissionInstruction } = useInstituteStore();
const editorVal = reactive({
    instruction: null
});
const toast = useToast();

const addInstruction = async () => {
    try {
        const { status, message, error } = await add_admission_instruction(editorVal);
        if (status === 'success') {
            toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        } else {
            toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
        }
    } catch (error) {
        console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: 'An unexpected error occured!', group: 'br', life: 5000 });
    } finally {
        await fetchAdmissionInstruction();
    }
};

// // Mounted hook
onMounted(async () => {
    await fetchAdmissionInstruction();
});
//  visibility hook
useVisibilityChange(async () => {
    await fetchAdmissionInstruction();
});
</script>

<template>
    <Toast position="bottom-right" group="br" />
    <div class="card">
        <label for="instruction">Admission Instruction</label>
        <Editor id="instruction" v-model="editorVal.instruction" editorStyle="height: 320px" />
        <Button label="Add Instruction" @click="addInstruction" :loading="loading" size="small" class="my-2" :disabled="!editorVal.instruction" />
    </div>
    <card v-if="admissionInstruction?.instruction">
        <template #title> <span class="text-success">Current Instruction</span></template>
        <template #content>
            <div v-html="admissionInstruction?.instruction"></div>
        </template>
    </card>
</template>
