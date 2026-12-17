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
      :src="variant === 'hero' ? '/images/victorian-plaque-hero.png' : '/images/victorian-portfolio-frame.png'"
      alt=""
      aria-hidden="true"
      role="presentation"
      :width="variant === 'hero' ? 1672 : 2179"
      :height="variant === 'hero' ? 941 : 722"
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
  filter: var(--ornament-ink-filter, none);
}

.victorian-plaque__label {
  position: relative;
  z-index: 1;
  max-width: 100%;
  overflow-wrap: anywhere;
}

.victorian-plaque--hero {
  width: min(100%, 16.5rem);
  height: 6.875rem;
  padding-inline: var(--space-8);
  font-size: clamp(0.6875rem, 1vw, 0.75rem);
  letter-spacing: .04em;
}

.victorian-plaque--hero .victorian-plaque__art { top: 50%; height: auto; transform: translateY(-50%); }

.victorian-plaque--hero .victorian-plaque__label { white-space: nowrap; }

.victorian-plaque--hero:lang(pt-BR) { font-size: .625rem; letter-spacing: 0; }

.victorian-plaque--hero .victorian-plaque__label::before,
.victorian-plaque--hero .victorian-plaque__label::after { content: '—'; margin-inline: .35em; }

.victorian-plaque--compact {
  min-width: min(100%, 9rem);
  min-height: 3.125rem;
  padding: var(--space-3) var(--space-8);
  font-size: clamp(0.6875rem, 1vw, 0.75rem);
  letter-spacing: var(--tracking-label);
}

.victorian-plaque--compact .victorian-plaque__art {
  top: -24%;
  height: 148%;
}
</style>
