<template>
    <MainLayout>
        <VForm 
            @submit="submit"
            class="flex items-center gap-4 w-full px-4 mt-4"
        >
            <div class="flex items-center gap-4 w-full">
                <VInput v-model="form.origin" label="مبدا"/>
                <VInput v-model="form.destination" label="مقصد"/>
            </div>

            

            <button :class="['v-btn', {'loading': isLoading}]">تایید</button>
        </VForm>
        
        <div class="m-4">
            <h1>هواپیما</h1>
                    <div v-if="isLoading" class="flex items-center justify-center mt-4">
            <VSpinner size="lg" class="text-indigo-600" />
        </div>

        <VNoData v-else-if="flights && flights.length === 0" />

        <div v-else-if="flights" class="m-4">
            <AirlineItem v-for="airline in flights" :airline="airline" />
        </div>


            <h1>قطار</h1>
                                <div v-if="isLoading" class="flex items-center justify-center mt-4">
            <VSpinner size="lg" class="text-indigo-600" />
        </div>

        <VNoData v-else-if="trains && trains.length === 0" />

        <div v-else-if="trains" class="m-4">
            <TrainItems v-for="train in trains" :train="train" />
        </div>
            </div>
    </MainLayout>
</template>


<script lang="ts">
    // Vue
    import { reactive, ref } from 'vue';

    // Composables
    import { useLoading } from '@/composables/Loading';

    // Layout
    import MainLayout from '@/layout/mainLayout.vue';

    // Component
    import VInput from '@/components/form/VInput.vue';
    import VForm from '@/components/form/VForm.vue';
    import AirlineItem from '@/components/AirlineItem.vue';
    import VNoData from '@/components/form/VNoData.vue';
    import VSpinner from '@/components/form/VSpinner.vue';

    // Services
    import { TransportService } from '@/services/transport';

    // Interfaces
    import type { IIata, ITrain, ITransport } from '@/interfaces/transport.interface';
    import type { IAirline } from '@/interfaces/airline.interface';
import TrainItems from '@/components/TrainItems.vue';

    export default {
        components: {
            MainLayout,
            AirlineItem,
            TrainItems,
            VInput,
            VForm,
            VNoData,
            VSpinner
        },

        setup() {
            const { isLoading, startLoading, stopLoading } = useLoading();
            
            const form = reactive({
                origin: 'THR',
                destination: 'MHD'
            });

            const flights = ref<IAirline[] | null>(null);
            const trains = ref<ITrain [] | null>(null)

            async function submit() {
                try{
                    startLoading();
                    const param:IIata = {
                        iata: form.origin + '-' + form.destination
                    }
                    const response = await TransportService.getTransport<ITransport>(param)
                        flights.value = response.data.flights
                        trains.value = response.data.trains
                        
                    
                } finally {
                    stopLoading();
                }
            }

            return {
                form,

                submit,

                isLoading,

                flights,
                trains
            }
        },
    }


</script>

