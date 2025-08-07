<template>
  <div class="container">
    <h1 class="text-3xl m-8 font-bold">
      {{ props.msg }}
    </h1>
  </div>
</template>

<script setup>
const props = defineProps({
  msg: {
    type: String,
    default: 'Home Page'
  }
})
</script>
