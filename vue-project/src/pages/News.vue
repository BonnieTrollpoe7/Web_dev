<template>
  <div class="news">
    <ul>
      <li v-for="news in newsList" :key="news.id">
        <button @click="showNews(news)">查看详情</button>
        <router-link :to="{name:'xiangqing', params: { id: news.id, title: news.title, content: news.content }}">{{ news.title }}</router-link>
      </li>
    </ul>
    <div class="news-content">
      <h3>新闻内容显示区</h3>
    <RouterView></RouterView>
  </div>
  </div>
</template>

<script setup lang="ts">
  defineOptions({
  name: 'News'
})
import { ref } from 'vue';
import { RouterView,RouterLink,useRouter } from 'vue-router';
 
  const newsList = ref([
    { id: 1, title: '新闻001',content:'这是新闻001的内容' },
    { id: 2, title: '新闻002',content:'这是新闻002的内容' },
    { id: 3, title: '新闻003',content:'这是新闻003的内容' },
    { id: 4, title: '新闻004',content:'这是新闻004的内容' }
  ]);

  const router = useRouter();
  interface News {
    id: number;
    title: string;
    content: string;
  }

  function showNews(news: News) {
    router.push({ name: 'xiangqing', params: { id: news.id, title: news.title, content: news.content } });
  }
</script>

<style scoped>
/* 新闻 */ 
.news {
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  height: 100%;
}
.news ul {
  margin-top: 30px;
  /* list-style: none; */
  padding-left: 10px;
}
.news li {
  height: 40px;
  color: lightgreen;
}
.news li>a {
  font-size: 18px;
  line-height: 40px;
  text-decoration: none;
  color: #64967E;
  text-shadow: 0 0 1px rgb(0, 84, 0);
}
.news-content {
  width: 70%;
  height: 90%;
  border: 1px solid;
  margin-top: 20px;
  border-radius: 10px;
}
</style>