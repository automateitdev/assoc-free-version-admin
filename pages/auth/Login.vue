<script setup>
import useVisibilityChange from '~/composables/useVisibilityChange';
import { useLayout } from '../../layouts/composables/layout';
import AppConfig from '../../layouts/AppConfig.vue';

const { layoutConfig } = useLayout();``


const logoUrl = computed(() => {
    return `/layout/images/${layoutConfig.darkTheme.value ? 'logo-white' : 'logo-dark'}.svg`;
});

import { storeToRefs } from 'pinia';
import { useRouter } from 'vue-router';
import { useAuthStore } from '~/stores/auth';
import { useToast } from "primevue/usetoast";


const toast = useToast();
const router = useRouter();
const store = useAuthStore();
const { authenticateUser, authorizedUser } = store;
const { authError, loading, isAuthenticated } = storeToRefs(store);

const user = reactive({
    emailOrMobile: '',
    password: ''
});


async function handleLogin() {
    // Await the authenticateUser action
    const {loginSuccess, error} = await authenticateUser(user);
    if (loginSuccess) {
        router.push('/');
    } else {
        // console.log(error);
        toast.add({ severity: 'error', summary: 'Error Message', detail: error, group: 'br', life: 5000 });
    }
}


onMounted(async () => {
    if (isAuthenticated) {
        router.push('/');
    }
});


//  visibility hook
useVisibilityChange(async () => {
    if (isAuthenticated) {
        router.push('/');
    }
});

definePageMeta({
    layout: false
});

</script>


<template>
    <Toast position="bottom-right" group="br" />

    <div class="surface-ground flex align-items-center justify-content-center min-h-screen min-w-screen overflow-hidden" style="background: url('/demo/images/login/bangladesh.jpg'); background-size: cover; background-position: center bottom">
        <div class="flex flex-column align-items-center justify-content-center">
            <div>

                <div class="w-full surface-card py-8 px-6 sm:px-6" style="border-radius: 5px; max-width: 500px; margin-right: auto; margin-left: 10px;">
                    <div class="grid align-items-baseline">

                        <div class="text-center">
                            <img src="/demo/images/logo/automate_logo.png"  alt="RBL PLC"  height="40px"/>
                        </div>
                    </div>
                    <div class=" text-2xl font-bold m-0" style="color: rgb(212, 38, 38,0.7);">Back Office</div>
                    <span class="text-600 font-medium">Sign in to continue</span>

                    <form>
                        <label for="email1">Email / Phone Number</label>
                        <InputText 
                        id="email1" 
                        v-model="user.emailOrMobile"  
                        placeholder="Email / Phone" 
                        class="w-full mb-2"
                        />
                        <div text-danger class="text-danger" v-if="authError.emailOrMobile">{{ authError.emailOrMobile }}</div>

                        <label for="password1">Password</label>
                        <Password 
                        id="password1" 
                        v-model="user.password" 
                        placeholder="Password" 
                        class="w-full mb-2" 
                        inputClass="w-full"
                        :toggleMask="true" 
                        :feedback=false 
                        autocomplete
                        />
                        <span class="text-danger" v-if="authError.password">{{ authError.password }}</span>

                        <div class="flex align-items-center justify-content-between mb-5 gap-5">
                            <!-- <div class="flex align-items-center">
                                <Checkbox id="rememberme1" v-model="checked" binary class="mr-2"></Checkbox>
                                <label for="rememberme1">Remember me</label>
                            </div> -->
                            <a href="/ForgotPassword" class="font-medium no-underline ml-2 text-right cursor-pointer" style="color: var(--primary-color)">Forgot password?</a>
                        </div>
                        <Button label="Continue" class="py-0 px-5" small rounded @click="handleLogin" :loading="loading"></Button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <AppConfig simple />
</template>

<style scoped>
.pi-eye {
    transform: scale(1.6);
    margin-right: 1rem;
}
.pi-eye-slash {
    transform: scale(1.6);
    margin-right: 1rem;
}
</style>
