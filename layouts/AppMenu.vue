<script setup>
import { ref } from 'vue';
import AppMenuItem from './AppMenuItem.vue';
const model = ref([
    {
        label: 'Home',
        items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', to: '/' }]
    },
    {
        label: 'Institutes',
        items: [
            {
                label: 'Manage Institutes',
                icon: 'pi pi-fw pi-users',
                items: [
                    {
                        label: 'Institute Create',
                        icon: 'pi pi-fw pi-plus-circle',
                        to: '/Institutes/create'
                    },
                    {
                        label: 'Institute List',
                        icon: 'pi pi-fw pi-cog',
                        to: '/Institutes'
                    },
                    {
                        label: 'Admission',
                        icon: 'pi pi-fw pi-id-card',
                        items: [
                            {
                                label: 'Setup',
                                icon: 'pi pi-fw pi-user-edit',
                                to: '/Institutes/admission/setup'
                            },
                            {
                                label: 'Instruction',
                                icon: 'pi pi-fw pi-megaphone',
                                to: '/Institutes/admission/instruction'
                            },
                            
                        ]
                    }
                ]
            }
        ]
    },
    {
        label: 'Payments',
        items: [
            {
                label: 'SPG',
                icon: 'pi pi-fw pi-wallet',
                items: [
                    {
                        label: 'Manage',
                        icon: 'pi pi-fw pi-wrench',
                        to: '/payments/spg'
                    }
                ]
            },
            {
                label: 'SSL',
                icon: 'pi pi-fw pi-wallet',
                items: [
                    {
                        label: 'Manage',
                        icon: 'pi pi-fw pi-wrench',
                        to: '/payments/ssl'
                    }
                ]
            }
        ]
    },
    // {
    //     label: 'Wallets',
    //     items: [
    //         {
    //             label: 'Manage Wallets',
    //             icon: 'pi pi-fw pi-wallet',
    //             items: [
    //                  {
    //                     label: 'Add Wallet',
    //                     icon: 'pi pi-fw pi-plus-circle',
    //                     to: '/wallets/add'
    //                 },
    //                 {
    //                     label: 'Wallet Setup',
    //                     icon: 'pi pi-fw pi-cog',
    //                     to: '/wallets'
    //                 },
    //                 {
    //                     label: 'Map Wallet',
    //                     icon: 'pi pi-fw pi-sign-in',
    //                     to: '/wallets/mapping'
    //                 }
    //             ]
    //         }
    //     ]
    // },
    // {
    //     label: 'Reverse',
    //     items: [
    //         {
    //             label: 'Manage Reverse',
    //             icon: 'pi pi-fw pi-arrow-right-arrow-left',
    //             items: [
    //                 {
    //                     label: 'Reverse List',
    //                     icon: 'pi pi-fw pi-list',
    //                     to: '/reversal'
    //                 },
    //                 {
    //                     label: 'Reverse Request',
    //                     icon: 'pi pi-fw pi-sign-in',
    //                     to: '/reversal/requests'
    //                 }
    //             ]
    //         }
    //     ]
    // },
    {
        label: 'Master Settings',
        items: [
            {
                label: 'Administrations',
                icon: 'pi pi-fw pi-shield',
                items: [
                    {
                        label: 'Roles & Permissions',
                        icon: 'pi pi-fw pi-key',
                        to: '/users/roles'
                    },
                    // {
                    //     label: 'Permissions',
                    //     icon: 'pi pi-fw pi-lock',
                    //     to: '/users/permissions'
                    // },
                    {
                        label: 'Admin List',
                        icon: 'pi pi-fw pi-users',
                        to: '/users'
                    }
                ]
            },
            {
                label: 'Global Settings',
                icon: 'pi pi-fw pi-cog',
                to: '/global',
                items: [
                    {
                        label: 'Categories',
                        icon: 'pi pi-fw pi-th-large',
                        to: '/global/categories'
                    },
                    {
                        label: 'Subjects',
                        icon: 'pi pi-fw pi-book',
                        to: '/global/subjects'
                    }
                ]
            }
        ]
    },
    {
        label: 'Report',

        items: [
            {
                label: 'Institute Report',
                icon: 'pi pi-fw pi-file',
                to: '/Institutes'
            }
            // {
            //     label: 'Reverse Report',
            //     icon: "pi pi-fw pi-file",
            //     to: '/auth/login'
            // },
            // {
            //     label: 'Wallet Report',
            //     icon: 'pi pi-fw pi-file',
            //     to: '/auth/login'
            // }
        ]
    }
]);
</script>

<template>
    <ul class="layout-menu">
        <template v-for="(item, i) in model" :key="item">
            <app-menu-item v-if="!item.separator" :item="item" :index="i"></app-menu-item>
            <li v-if="item.separator" class="menu-separator"></li>
        </template>
        <!-- <li>
            <a href="https://www.primefaces.org/primeblocks-vue/#/" target="_blank">
                <img src="/layout/images/banner-primeblocks.png" alt="Prime Blocks" class="w-full mt-3" />
            </a>
        </li> -->
    </ul>
</template>

<style lang="scss" scoped></style>
