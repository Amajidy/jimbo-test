<template>
    <VForm @submit="submit">
        <div class="w-screen h-screen flex flex-col items-center justify-center gap-4">
            <VInput 
                v-model="form.email" 
                label="نام کاربری" 
                clearable 
                class="max-w-sm"
            />
            
            <VInput 
                v-model="form.password" 
                label="رمز عبور" 
                clearable 
                class="max-w-sm"
            />

            <button
                type="submit"
                :disabled="isLoading"
                class="relative w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-medium text-white shadow-md shadow-blue-500/20 transition-all duration-300 hover:from-blue-500 hover:to-indigo-500 hover:shadow-lg hover:shadow-blue-500/30 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-60 group"
            >
                <span class="absolute inset-0 w-full h-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></span>

                <div class="flex items-center justify-center gap-2">
                <svg
                    v-if="isLoading"
                    class="animate-spin h-5 w-5 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                >
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>

                <span :class="{ 'opacity-90 pl-1': isLoading }">
                    {{ isLoading ? 'در حال ورود...' : 'ورود به حساب کاربری' }}
                </span>

                <svg
                    v-if="!isLoading"
                    class="w-4 h-4 transform transition-transform duration-200 group-hover:translate-x-[-4px]" 
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 16l-4-4m0 0l4-4m-4 4h14"></path>
                </svg>
                </div>
            </button>
        </div>
    </VForm>
</template>

<script lang="ts">
import VForm from '@/components/form/VForm.vue';
import VInput from '@/components/form/VInput.vue';
import { useLoading } from '@/composables/Loading';
import type { ILogin } from '@/interfaces/login.interface.ts'
import { LocalStorageApi } from '@/services/localstorage';
import { LoginApi } from '@/services/login';
import { reactive, ref } from 'vue';
import { useRouter } from 'vue-router';



    export default {

        components: { VInput, VForm },

        setup() {
            const router = useRouter();

            const form = reactive<ILogin>({
                email: 'test@test.com',
                password: '123456'
            });

            const { isLoading, startLoading, stopLoading } = useLoading()

            async function submit() {
                try{
                    startLoading();

                    const response = await LoginApi.login(form);

                    LocalStorageApi.setLocalStorage('token', response.data.token);
                    
                    router.push({name: 'index'})
                
                } catch (e) {

                } finally {
                    stopLoading();
                }
                
            }

            return {
                form,
                isLoading,

                submit
            }
        }
    }
</script>