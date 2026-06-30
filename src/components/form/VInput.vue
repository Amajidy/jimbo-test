<template>
  <div class="w-full">
    <div class="relative">
      <div 
        v-if="icon" 
        class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none text-gray-400"
      >
        <component :is="icon" class="w-5 h-5" />
      </div>

      <input
        :type="type"
        :id="id"
        :value="modelValue"
        @input="$emit('update:modelValue', $event.target.value)"
        placeholder=" "
        :class="[
          'block w-full px-4 pt-6 pb-2 text-sm text-gray-900 bg-gray-50/50 rounded-2xl border transition-all duration-200 focus:outline-none focus:ring-0 peer',
          icon ? 'pl-10' : 'pl-4',
          error 
            ? 'border-red-400 focus:border-red-500 bg-red-50/30' 
            : 'border-gray-200 focus:border-blue-500 bg-white shadow-sm hover:border-gray-300'
        ]"
      />

      <label
        :for="id"
        :class="[
          'absolute text-sm duration-200 transform -translate-y-3 scale-75 top-4 z-10 origin-[0] right-4 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-3 pointer-events-none',
          icon ? 'right-10' : 'right-4',
          error 
            ? 'text-red-500 peer-focus:text-red-500' 
            : 'text-gray-400 peer-focus:text-blue-500'
        ]"
      >
        {{ label }}
      </label>

      <button
        v-if="modelValue && clearable"
        @click="$emit('update:modelValue', '')"
        type="button"
        class="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>

    <p v-if="error" class="mt-1.5 text-xs text-red-500 flex items-center gap-1 animate-fade-in">
      <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5 input-error-icon" viewBox="0 0 20 20" fill="currentColor">
        <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd" />
      </svg>
      {{ errorMessage }}
    </p>
  </div>
</template>

<script setup>
defineProps({
  modelValue: { type: String, default: "" },
  label: { type: String, required: true },
  type: { type: String, default: "text" },
  id: { type: String, default: () => `input-${Math.random().toString(36).substr(2, 9)}` },
  error: { type: Boolean, default: false },
  errorMessage: { type: String, default: "" },
  clearable: { type: Boolean, default: false },
  icon: { type: Object, default: null } // می‌توانید کامپوننت آیکون (مثل Heroicons) پاس بدید
});

defineEmits(["update:modelValue"]);
</script>

<style scoped>
/* انیمیشن ملایم برای نمایش خطا */
.animate-fade-in {
  animation: fadeIn 0.2s ease-out;
}
@keyframes fadeIn {
  from { opacity: 0; transform: translateY(-4px); }
  to { opacity: 1; transform: translateY(0); }
}
</style>