<script setup lang="ts">
withDefaults(defineProps<{ name: 'arrow-up-right'; size?: number }>(), { size: 16 })
</script>

<template>
  <svg :width="size" :height="size" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true" focusable="false">
    <path v-if="name === 'arrow-up-right'" d="M6 18 18 6M8 6h10v10" />
  </svg>
</template>
