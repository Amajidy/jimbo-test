<template>
        <div class="w-fit airplane-card shadow-2xl bg-gray-100 p-4 rounded-2xl flex flex-col items-center">
            <img src="/assets/airplane.jpg" alt="" class="rounded-2xl">
            <div class="flex justify-between w-full">
                <span>شماره پرواز</span>
                <span>{{airline.flight_number}}</span>
            </div>
            
            <div class="flex justify-between w-full">
                <span>مبدا</span>
                <span>{{ airline.origin.name }}</span>
            </div>
            
            <div class="flex justify-between w-full">
                <span>مقصد</span>
                <span>{{ airline.destination.name }}</span>
            </div>
            
        </div>
</template>

<script setup lang="ts">

import type { IAirline } from '@/interfaces/airline.interface';

const props = defineProps<{
    airline: IAirline
}>()

</script>

<style>
    .airplane-card > img {
        width: 179px;
        height: 173px;
        object-fit: cover;
        object-position: center;
    }
</style>