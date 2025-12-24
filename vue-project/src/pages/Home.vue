<template>
  <div class="home">
    <img src="http://www.atguigu.com/images/index_new/logo.png" alt="">
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';

  defineOptions({
  name: 'Home'
})

onMounted (() => { setInterval(() => {
    console.log('欢迎来到尚硅谷Vue3课程直播间');
  }, 3000);
  console.log('Home 页面挂载完成');
});

</script>

<style scoped>
  .home {
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100%;
  }
</style>