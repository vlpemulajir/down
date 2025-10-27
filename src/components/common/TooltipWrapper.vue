<template>
  <div class="tooltip-wrapper" :data-tooltip="tooltip">
    <slot />
  </div>
</template>

<script setup>
defineProps({
  tooltip: {
    type: String,
    required: true
  }
})
</script>

<style scoped>
.tooltip-wrapper {
  position: relative;
  display: inline-block;
}
</style>
