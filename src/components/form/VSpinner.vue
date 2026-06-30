<template>
  <div :class="['spinner', size, colorClass]"></div>
</template>

<script>
export default {
  name: 'VSpinner',
  props: {
    // قبول مقادیر 'sm' یا 'md' یا 'lg'
    size: {
      type: String,
      default: 'md',
      validator: (value) => ['sm', 'md', 'lg'].includes(value)
    },
    // پاس دادن کلاس رنگی دلخواه (اختیاری)
    colorClass: {
      type: String,
      default: ''
    }
  }
}
</script>

<style scoped>
.spinner {
  display: inline-block;
  border-style: solid;
  border-radius: 50%;
  /* انیمیشن چرخش بی‌انتها */
  animation: spin 0.75s linear infinite;
}

/* --- سایزهای مختلف (Sizes) --- */

/* سایز کوچک (مناسب داخل دکمه‌ها یا متن‌ها) */
.spinner.sm {
  width: 16px;
  height: 16px;
  border-width: 2px;
  border-color: rgba(0, 0, 0, 0.1);
  border-top-color: currentColor; /* رنگ را از متن والد ارث می‌برد */
}

/* سایز متوسط (مناسب داخل کارت‌ها یا بخش‌های کوچک صفحه) */
.spinner.md {
  width: 32px;
  height: 32px;
  border-width: 3px;
  border-color: rgba(0, 0, 0, 0.1);
  border-top-color: currentColor;
}

/* سایز بزرگ (مناسب لودینگ‌های کل صفحه و زمان جابجایی Routeها) */
.spinner.lg {
  width: 48px;
  height: 48px;
  border-width: 4px;
  border-color: rgba(0, 0, 0, 0.1);
  border-top-color: currentColor;
}

/* تعریف انیمیشن چرخش */
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
</style>