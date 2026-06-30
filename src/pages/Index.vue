<template>
    <mainLayout>
        <div class="flex items-center m-4 gap-4">
            <SearchItems 
                imgSrc="/assets/airplane.jpg"
                title="هواپیما"
                routerName="airplane"
            />
            <SearchItems 
                imgSrc="/assets/airplane.jpg"
                title="قطار"
                routerName="transport"
            />
            <div></div>
        </div>
    </mainLayout>
</template>

<script>
import SearchItems from '@/components/SearchItems.vue';
import MainLayout from '@/layout/mainLayout.vue';

export default {
    components: {
        MainLayout,
        SearchItems
    }
}

</script>