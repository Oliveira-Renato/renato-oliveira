<script setup lang="ts">
withDefaults(defineProps<{
  to: string
  external?: boolean
}>(), {
  external: false,
})
</script>

<template>
  <NuxtLink
    :to="to"
    :external="external"
    class="base-link"
  >
    <slot />
  </NuxtLink>
</template>
