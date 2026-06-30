<template>
    <div class="flex flex-col">
        <div class="py-3 flex items-center justify-between px-4 border-b border-dashed border-gray-400">
            <h3>
                <RouterLink :to="{name: 'index'}">Logo</RouterLink>
            </h3>
            <div class="flex items-center gap-4">
                <button type="button" class="bg-gray-200 text-blue-800 w-30 py-2 rounded">021-91303003</button>
                <button type="button" class="bg-blue-800 text-gray-200 w-30 py-2 rounded">پیگیری/استرداد</button>
                <button type="button" class="bg-orange-600 text-gray-200 w-30 py-2 rounded cursor-pointer" @click="logout">خروج</button>
            </div>
        </div>
        <slot></slot>
    </div>

</template>

<script lang="ts">
import { LocalStorageApi } from '@/services/localstorage';
import { useRouter } from 'vue-router';


    export default {
        setup() {
            const router = useRouter();

            function logout(){
                LocalStorageApi.removeLocalStorageKey('token');
                router.push({name: 'login'})
            }

            return {
                logout
            }
        }
    }
</script>