
<template>
    <div class="talk">
        <h1>土味情话生成器</h1>
    <button @click="getTalk">获取一句土味情话</button>
    <ul>
        <li v-for="talk in talkList" :key="talk.id">{{ talk.title }}</li>
        <p v-if="error" class="error">{{ error }}</p>
    </ul>
    </div>
</template>

<script lang="ts" setup>
import { reactive, ref } from 'vue';
import axios from 'axios';
import { nanoid } from 'nanoid';

import { useTalkStore } from '@/store/loveTalk';
import { storeToRefs } from 'pinia';

const talkStore = useTalkStore();

const { talkList, error } = storeToRefs(talkStore);


//     let talkList = reactive<Array<{id: string,title: string}>>([
//     {id: "gawef11",title: "你知道我和空气的区别吗？空气是无处不在，而我对你的爱无时无刻不在。"},
//     {id: "gawef12",title: "你知道我为什么总是盯着你看吗？因为你是我心中的唯一。",},
//     {id: "gawef13",title: "你知道我为什么喜欢和你在一起吗？因为有你在，世界才变得美好。"},
//     {id: "gawef14",title: "你知道我为什么每天都想见你吗？因为你是我生命中的阳光。",},
//     {id: "gawef15",title: "你知道我为什么喜欢听你的声音吗？因为那是我最喜欢的旋律。"},
// ]);
    async function getTalk() {
    //     try {
    //         error.value = ''; // 清空之前的错误
    //         const response = await axios.get("https://api.oddfar.com/yl/q.php?c=2004&encode=text");
    //         // 启用添加新情话（假设 API 返回 { content: '...' }）
    //         // talkList.push(response.data.content);
    //         let obj = {id: nanoid(), title: response.data};
    //         talkList.push(obj);
    //         console.log(talkList);

    //     } catch (err) {
    //         console.error('请求失败:', err);
    //       error.value = '获取情话失败，请稍后重试。';
    //     }
    // }
        talkStore.getTalk();

    }

</script>

<style scoped>
    .error {
  color: red;
}
    .talk {
        text-align: center;
        margin-top: 50px;
        background-color: lightsalmon;
        padding: 10px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    .li {
        text-align: center;
        list-style-type: none;
        margin-top: 20px;
        background-color: pink;
        padding: 10px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }
    select,button {
        margin: 0 5px;
        padding: 5px 10px;
        height: 30px;
    }

</style>