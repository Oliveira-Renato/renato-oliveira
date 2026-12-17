<script setup lang="ts">
defineProps<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'top-inner-left' | 'top-inner-right' | 'bottom-inner-left' | 'bottom-inner-right'
}>()
</script>

<template>
  <img
    class="victorian-corner"
    :class="`victorian-corner--${position}`"
    src="/images/victorian-corner.png"
    alt=""
    aria-hidden="true"
    role="presentation"
    width="1254"
    height="1254"
    decoding="async"
  >
</template>

<style scoped>
.victorian-corner {
  position: absolute;
  z-index: 0;
  width: clamp(3.25rem, 5vw, 4.75rem);
  aspect-ratio: 1;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
  filter: sepia(.8) saturate(1.15) brightness(.78) contrast(.9);
}

.victorian-corner--top-left { top: var(--space-3); left: var(--space-3); }
.victorian-corner--top-right { top: var(--space-3); right: var(--space-3); transform: scaleX(-1); }
.victorian-corner--bottom-left { bottom: var(--space-3); left: var(--space-3); transform: scaleY(-1); }
.victorian-corner--bottom-right { bottom: var(--space-3); right: var(--space-3); transform: scale(-1); }
.victorian-corner--top-inner-left { top: var(--space-3); right: calc(50% + var(--space-3)); transform: scaleX(-1); }
.victorian-corner--top-inner-right { top: var(--space-3); left: calc(50% + var(--space-3)); }
.victorian-corner--bottom-inner-left { bottom: var(--space-3); right: calc(50% + var(--space-3)); transform: scale(-1); }
.victorian-corner--bottom-inner-right { bottom: var(--space-3); left: calc(50% + var(--space-3)); transform: scaleY(-1); }

@media (max-width: 900px) {
  .victorian-corner[class*="inner"] { display: none; }
}

@media (max-width: 600px) {
  .victorian-corner { width: 2.75rem; }
}
</style>
