<template>
    <div class="w-fit airplane-card shadow-2xl bg-gray-100 p-4 rounded-2xl flex flex-col items-center">
        <img src="/assets/airplane.jpg" alt="" class="rounded-2xl">
        <div class="flex justify-between w-full">
            <span>شماره قطار</span>
            <span>{{train.code}}</span>
        </div>
        
        <div class="flex justify-between w-full">
            <span>مبدا</span>
            <span>{{ getCity(0) }}</span>
        </div>
        
        <div class="flex justify-between w-full">
            <span>مقصد</span>
            <span>{{ getCity(1) }}</span>
        </div>
            
    </div>
</template>

<script setup lang="ts">
// Interfaces
import type { ITrain } from '@/interfaces/transport.interface';

 
const props = defineProps<{
    train: ITrain
}>()

function getCity(index: number) {
    props.train.iata_code.split('-')[index]
}
</script>