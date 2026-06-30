<template>
  <form @submit.prevent="$emit('submit')" class="w-full">
    <slot></slot>
  </form>
</template>

<script>
export default {
  name: 'VForm',
  emits: ['submit']
}
</script>