<template>
  <div class="no-data-container">
    <div class="no-data-icon-box">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5m16.5 0a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 7.5m15 0V6a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6v1.5m15 0h-15M9 11h6M9 15h6" />
        </svg>
    </div>

    <h3 class="no-data-title">{{ title }}</h3>

    <button 
      v-if="actionText" 
      @click="$emit('action')" 
      type="button" 
      class="no-data-btn"
    >
      {{ actionText }}
    </button>
  </div>
</template>

<script>
export default {
  name: 'VNoData',
  props: {
    title: {
      type: String,
      default: 'دیتایی برای نمایش وجود ندارد'
    },
    actionText: {
      type: String,
      default: '' // اگر متنی پاس داده نشود، دکمه کلاً رندر نمی‌شود
    }
  },
  emits: ['action']
}
</script>

<style scoped>
.no-data-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 40px 20px;
  width: 100%;
  max-width: 400px;
  margin: 0 auto;
  font-family: sans-serif;
  direction: rtl;
}

.no-data-icon-box {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 64px;
  height: 64px;
  background-color: #f3f4f6; /* خاکستری بسیار ملایم */
  border-radius: 50%;
  color: #9ca3af; /* رنگ آیکون */
  margin-bottom: 16px;
}

.no-data-icon-box svg {
  width: 32px;
  height: 32px;
}

.no-data-title {
  font-size: 16px;
  font-weight: 600;
  color: #374151; /* خاکستری تیره متمایل به مشکی */
  margin: 0 0 8px 0;
}

.no-data-desc {
  font-size: 13px;
  color: #9ca3af;
  margin: 0 0 20px 0;
  line-height: 1.6;
}

/* استایل دکمه ساده هماهنگ با دکمه قبلی */
.no-data-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  color: #2563eb;
  background-color: #eff6ff; /* پس‌زمینه آبی بسیار ملایم */
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.no-data-btn:hover {
  background-color: #dbeafe;
  color: #1d4ed8;
}

.no-data-btn:active {
  transform: scale(0.98);
}
</style>