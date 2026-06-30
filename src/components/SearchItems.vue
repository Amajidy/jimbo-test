<template>
    <RouterLink 
        :to="{name: routerName}"
        class="search-card shadow-2xl bg-gray-100 hover:bg-blue-800 p-4 rounded-2xl flex flex-col items-center"
    >
        <img class="rounded-2xl" :src="imgSrc" :alt="alt" />
        <span class="font-bold mt-1">{{title}}</span>
    </RouterLink>
</template>

<script>

    export default {
        props: {
            imgSrc: {
                type: String,
                default: ''
            },
            alt: {
                type: String,
                default: ''
            },
            title: {
                type: String,
                default: ''
            },
            routerName: {
                type: String,
                default: ''
            }
        }
    }

</script>

<style>
    .search-card > img {
        width: 179px;
        height: 173px;
        object-fit: cover;
        object-position: center;
    }
</style>