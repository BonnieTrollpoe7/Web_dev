<script setup lang="ts">
  import count from './components/count.vue';
import LoveTalk from './components/loveTalk.vue';

</script>

<template>
  <div>
    <count></count>
    <LoveTalk></LoveTalk>
  </div>
</template>

<style scoped>
    /* App */
    div {
        text-align: center;
    }
   count {
        margin-bottom: 20px;
    }
     LoveTalk {
        margin-top: 20px;
    }

</style>
