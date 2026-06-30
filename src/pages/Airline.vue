<template>
    <mainLayout>
        <VForm 
            @submit="submit"
            class="flex items-center gap-4 w-full px-4 mt-4"
        >
            <div class="flex items-center gap-4 w-full">
                <VInput v-model="form.origin" label="مبدا"></VInput>
                <VInput v-model="form.destination" label="مقصد"></VInput>
                <VInput v-model="form.date" label="تاریخ"></VInput>
            </div>
            <button 
                :class="['v-btn text-xl', {'loading': isLoading}]"
                :disabled="isLoading"
            >
                تایید
            </button>
        </VForm>

        <div v-if="isLoading" class="flex items-center justify-center mt-4">
            <VSpinner size="lg" class="text-indigo-600" />
        </div>

        <VNoData v-else-if="data && data.length === 0" />

        <div v-else-if="data" class="m-4">
            <AirlineItem v-for="airline in data" :airline="airline" />
        </div>

    </mainLayout>
</template>

<script lang="ts">
// Vue
import { reactive, ref } from 'vue';

// Composables
import { useLoading } from '@/composables/Loading';

// Layout
import MainLayout from '@/layout/mainLayout.vue';

// Components
import VInput from '@/components/form/VInput.vue';
import VForm from '@/components/form/VForm.vue';
import VNoData from '@/components/form/VNoData.vue';
import VSpinner from '@/components/form/VSpinner.vue';
import AirlineItem from '@/components/AirlineItem.vue';

// Interfaces
import type { IAirlineSearch } from '@/interfaces/airline.interface'
import { AirPlaneService } from '@/services/airplane';

    export default {
        components: {
            MainLayout,
            VInput,
            VForm,
            VNoData,
            VSpinner,

            AirlineItem
        },

        setup() {
            const { isLoading, startLoading, stopLoading } = useLoading();

            const data = ref<IAirlineSearch[] | null>(null);

            const form = reactive<IAirlineSearch>({
                origin: 'THR',
                destination: 'IST',
                date: '2026-06-20'
            })

            async function submit() {
                try {
                    startLoading();
                    
                    const response = await AirPlaneService.getAirplane(form)
                    console.log(response.data.data);
                    data.value = response.data.data
                    
                } finally {
                    stopLoading();
                }
            }

            return {
                form,
                isLoading,
                data,

                submit
            }
        }
    }
</script>