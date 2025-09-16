<script setup>
// Basic Setup
import { useToast } from 'primevue/usetoast';
const toast = useToast();

import Breadcrumb from 'primevue/breadcrumb';
const home = ref({
    label: 'Wallets'
});
const items = ref([{ label: 'Create', route: '/wallets/create' }]);

// Pinia store
import { storeToRefs } from 'pinia';
import { useWalletStore } from '~/stores/wallets';
const { wallets, loading } = storeToRefs(useWalletStore());
const { fetchRoles } = useRoleStore();
const { fetchWallets, add_wallet_map } = useWalletStore();

// Component based

const portal_type = ref([
    { name: 'Fixed', type: 'FIXED' },
    { name: 'Open', type: 'OPEN' }
]);

const selected_portal = ref();
const selected_role = ref();
const formData = reactive({
    institute_id: '',
    wallet_no: '',
    wallet_code: '',
    payment_partner_name: '',
    bank_acc: '',
    pin_code: '',
    portal: ''
});

async function submitWallet() {
    const { status, message, error } = await add_wallet_map(formData);
    if (status == 'success') {
        toast.add({ severity: 'success', summary: 'Success Message', detail: message, group: 'br', life: 5000 });
        await fetchCategories();
    } else {
        // console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
    }
}

function getPortalValue() {
    formData.portal = selected_portal.value.type;
    console.log(formData.portal);
}


// Mounted hook moved outside the data object
onMounted(async () => {
    fetchWallets();
    fetchRoles();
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
        <div class="col-12 lg:col-12">
            <div class="card">
                <div>
                    <div class="grid mb-4">
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="institute_id" class="font-bold block mb-2">Institute ID <span style="color: tomato">*</span></label>
                            <InputText class="w-full" v-model="formData.institute_id" placeholder="Institute ID" />
                        </div>
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="mobile" class="font-bold block mb-2">Wallet Number <span style="color: tomato">*</span></label>
                            <InputMask class="w-full" id="mobile" v-model="formData.wallet_no" mask="99999999999" placeholder="xxxxxxxxxxx" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="wallet_code" class="font-bold block mb-2">Wallet Code <span style="color: tomato">*</span></label>
                            <InputNumber class="w-full" v-model="formData.wallet_code" placeholder="Wallet Code" inputId="withoutgrouping" :useGrouping="false" />
                        </div>

                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="bank_acc" class="font-bold block mb-2">Bank Account Number <span style="color: tomato">*</span></label>
                            <InputNumber class="w-full" v-model="formData.bank_acc" placeholder="Bank Account" inputId="withoutgrouping" :useGrouping="false" />
                        </div>
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="pin_code" class="font-bold block mb-2">Wallet Pin Code <span style="color: tomato">*</span></label>
                            <Password class="w-full" v-model="formData.pin_code" toggleMask :feedback="false" placeholder="Wallet Pin" inputId="withoutgrouping" :useGrouping="false" />
                        </div>
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="portal" class="font-bold block mb-2">Portal Type <span style="color: tomato">*</span></label>
                            <Dropdown class="w-full" v-model="selected_portal" :options="portal_type" optionLabel="name" placeholder="Select Portal" @change="getPortalValue" />
                        </div>
                        <div class="col-12 md:col-4 lg:col-3">
                            <label for="pay_partner_name" class="font-bold block mb-2">Payment partner Name <span style="color: tomato">*</span></label>
                            <InputText class="w-full" v-model="formData.pay_partner_name" placeholder="Payment Partner Name" />
                        </div>
                    </div>
                    <Button :loading="loading" label="ADD WALLET" size="small" icon="pi pi-user-plus" @click="submitWallet" />
                </div>
            </div>
        </div>
    </div>
</template>
