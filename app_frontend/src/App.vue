<script setup>
import { onMounted } from 'vue'
import { useLayout } from '@/composables/useLayout'

const { setDarkMode, updateColors } = useLayout()

onMounted(() => {
  // Initialize dark mode
  setDarkMode(true)
  // Initialize colors
  updateColors('primary', 'indigo')
  updateColors('surface', 'slate')
})
</script>

<template>
    <RouterView />
    <Toast />
</template>
