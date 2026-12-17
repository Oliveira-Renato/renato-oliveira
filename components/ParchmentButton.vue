<script setup lang="ts">
withDefaults(defineProps<{
  to?: string
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), { variant: 'primary', disabled: false, type: 'button' })
</script>

<template>
  <NuxtLink v-if="to && !disabled" :to="to" class="parchment-button" :class="`parchment-button--${variant}`">
    <img class="parchment-button__art" src="/images/parchment-button-frame.png" alt="" aria-hidden="true" width="2172" height="724" decoding="async">
    <span class="parchment-button__content"><slot /></span>
  </NuxtLink>
  <button v-else :type="type" :disabled="disabled" class="parchment-button" :class="`parchment-button--${variant}`">
    <img class="parchment-button__art" src="/images/parchment-button-frame.png" alt="" aria-hidden="true" width="2172" height="724" decoding="async">
    <span class="parchment-button__content"><slot /></span>
  </button>
</template>

<style scoped>
.parchment-button{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:58px;width:max-content;max-width:100%;overflow:hidden;padding:var(--space-3) var(--space-6);border:0;background:transparent;color:#211c16;font-family:var(--font-family-sans);font-size:var(--type-small);font-weight:600;line-height:var(--line-height-tight);text-align:center;text-decoration:none;cursor:pointer}
.parchment-button__art{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;transition:filter .18s ease}
.parchment-button__content{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:var(--space-3);white-space:nowrap}
.parchment-button:hover:not(:disabled) .parchment-button__art{filter:brightness(.96)}
.parchment-button:focus-visible{outline:2px solid var(--focus-ring);outline-offset:4px}
.parchment-button--secondary{color:#62594f;font-weight:400}
.parchment-button--secondary .parchment-button__art{filter:grayscale(.35) brightness(1.04)}
.parchment-button:disabled{cursor:not-allowed}
@media(prefers-reduced-motion:reduce){.parchment-button__art{transition:none}}
</style>
