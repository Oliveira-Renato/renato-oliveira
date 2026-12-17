<script setup lang="ts">
defineProps<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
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
  width: clamp(4.5rem, 7vw, 6.5rem);
  aspect-ratio: 1;
  object-fit: contain;
  pointer-events: none;
  user-select: none;
  filter: var(--ornament-ink-filter, none);
}

.victorian-corner--top-left { top: var(--space-3); left: var(--space-3); }
.victorian-corner--top-right { top: var(--space-3); right: var(--space-3); transform: scaleX(-1); }
.victorian-corner--bottom-left { bottom: var(--space-3); left: var(--space-3); transform: scaleY(-1); }
.victorian-corner--bottom-right { bottom: var(--space-3); right: var(--space-3); transform: scale(-1); }

@media (max-width: 600px) {
  .victorian-corner { width: 3.5rem; }
}
</style>
