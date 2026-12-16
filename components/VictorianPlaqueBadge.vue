<script setup lang="ts">
withDefaults(defineProps<{
  label: string
  variant?: 'hero' | 'compact'
  as?: 'div' | 'span' | 'p'
}>(), {
  variant: 'hero',
  as: 'span',
})
</script>

<template>
  <component
    :is="as"
    class="victorian-plaque"
    :class="`victorian-plaque--${variant}`"
  >
    <img
      class="victorian-plaque__art"
      :src="variant === 'hero' ? '/images/victorian-plaque-hero.png' : '/images/victorian-plaque-compact.png'"
      alt=""
      aria-hidden="true"
      role="presentation"
      width="2172"
      height="724"
      decoding="async"
      :loading="variant === 'hero' ? 'eager' : 'lazy'"
    >
    <span class="victorian-plaque__label">{{ label }}</span>
  </component>
</template>

<style scoped>
.victorian-plaque {
  position: relative;
  isolation: isolate;
  display: inline-grid;
  place-items: center;
  box-sizing: border-box;
  width: max-content;
  max-width: 100%;
  color: var(--content-primary);
  font-family: var(--font-family-mono);
  font-weight: var(--weight-medium);
  line-height: var(--line-height-label);
  text-align: center;
  text-transform: uppercase;
  vertical-align: middle;
}

.victorian-plaque__art {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: fill;
  pointer-events: none;
  user-select: none;
}

.victorian-plaque__label {
  position: relative;
  z-index: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.victorian-plaque--hero {
  min-width: min(100%, 13rem);
  min-height: 6.5rem;
  padding: var(--space-8) var(--space-8) var(--space-8);
  font-size: clamp(0.75rem, 1.2vw, 0.875rem);
  letter-spacing: var(--tracking-label);
}

.victorian-plaque--compact {
  min-width: min(100%, 9rem);
  min-height: 3.125rem;
  overflow: hidden;
  padding: var(--space-3) var(--space-6);
  font-size: clamp(0.6875rem, 1vw, 0.75rem);
  letter-spacing: var(--tracking-label);
}

.victorian-plaque--compact .victorian-plaque__art {
  top: -60%;
  height: 220%;
}
</style>
