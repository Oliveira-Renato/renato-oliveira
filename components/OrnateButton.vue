<script setup lang="ts">
withDefaults(defineProps<{
  to?: string
  variant?: 'primary' | 'secondary'
  disabled?: boolean
  type?: 'button' | 'submit' | 'reset'
}>(), {
  variant: 'primary',
  disabled: false,
  type: 'button',
})
</script>

<template>
  <NuxtLink v-if="to && !disabled" :to="to" class="ornate-button" :class="`ornate-button--${variant}`">
    <img class="ornate-button__frame" src="/images/victorian-plaque-compact.png" alt="" aria-hidden="true" width="2172" height="724" decoding="async">
    <span class="ornate-button__label"><slot /></span>
  </NuxtLink>
  <button v-else :type="type" :disabled="disabled" class="ornate-button" :class="`ornate-button--${variant}`">
    <img class="ornate-button__frame" src="/images/victorian-plaque-compact.png" alt="" aria-hidden="true" width="2172" height="724" decoding="async">
    <span class="ornate-button__label"><slot /></span>
  </button>
</template>

<style scoped>
.ornate-button{position:relative;isolation:isolate;display:inline-flex;align-items:center;justify-content:center;box-sizing:border-box;min-height:52px;width:max-content;max-width:100%;overflow:hidden;padding:var(--space-3) var(--space-6);border:0;background:transparent;color:#211c16;font-family:var(--font-family-sans);font-size:var(--type-small);font-weight:600;line-height:var(--line-height-tight);text-align:center;text-decoration:none;cursor:pointer}
.ornate-button::before{content:"";position:absolute;z-index:-1;inset:11px 18px;background:#dec39a;transition:background-color .18s ease}
.ornate-button__frame{position:absolute;z-index:0;top:-60%;left:0;width:100%;height:220%;object-fit:fill;filter:var(--ornament-ink-filter,sepia(.65) saturate(1.55) brightness(.82) contrast(1.12));pointer-events:none;user-select:none}
.ornate-button__label{position:relative;z-index:1;display:inline-flex;align-items:center;justify-content:center;gap:var(--space-3);white-space:nowrap}
.ornate-button--primary:hover:not(:disabled)::before{background:#d5b98c}
.ornate-button:focus-visible{outline:2px solid var(--focus-ring);outline-offset:4px}
.ornate-button--secondary{color:#6b6258;font-weight:400}
.ornate-button--secondary::before{background:transparent}
.ornate-button--secondary .ornate-button__frame{filter:grayscale(.65) sepia(.3) brightness(.82)}
.ornate-button:disabled{opacity:1;cursor:not-allowed}
</style>
