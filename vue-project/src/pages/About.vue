<template>
  <div class="about">
    <h2>大家好，欢迎来到尚硅谷直播间</h2>
  </div>
</template>

<script setup lang="ts">
import { onUnmounted, onMounted } from 'vue';
  defineOptions({
  name: 'About'
})

  onMounted(() => {
    console.log('About 页面挂载完成');
  });

  onUnmounted(() => {
    console.log('About 页面卸载');
  });

</script>

<style scoped>
.about {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  color: rgb(85, 84, 84);
  font-size: 18px;
}
</style>