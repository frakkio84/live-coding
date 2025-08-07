<script setup>
import HomeView from '@/views/HomeView.vue'
import TheLogo from '@/components/TheLogo.vue'
</script>

<template>
  <header class="sticky top-0 z-10 bg-white dark:bg-gray-900">
    <div class="flex items-center justify-center p-4">
      <TheLogo />
      vuejs 3
    </div>
  </header>
  <main>
    <HomeView msg="Live coding!" />
  </main>
</template>

<style scoped></style>
