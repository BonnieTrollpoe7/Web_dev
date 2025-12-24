import { defineStore } from 'pinia'
import axios from 'axios';
import { nanoid } from 'nanoid';
import { reactive, ref } from 'vue';
interface TalkItem {
    id: string;
    title: string;
}

export const useTalkStore = defineStore('talk', ()=>{
    const talkList = reactive([] as TalkItem[]);
    const error = ref('');


    // actions: {
    // talkList = reactive
        async function getTalk() {
            error.value = ''; // 清空之前的错误
            try {
                
                const response = await axios.get("https://api.oddfar.com/yl/q.php?c=2004&encode=text");
                // const response = await axios.get("https://api.222.com/yl/q.php?c=2004&encode=text");

                // 启用添加新情话（假设 API 返回 { content: '...' }）
                // talkList.push(response.data.content);
                let obj: TalkItem = {id: nanoid(), title: response.data};
                talkList.push(obj);
                console.log(talkList);
                
            } catch (err) {
                console.error('请求失败:', err);
                error.value = '获取情话失败，请稍后重试.  ';

            

            }
        }
//     },

//     state: () => {
//         return  { talkList: [] as TalkItem[], error: '' };
//     }
    
// }

    return {
        talkList,
        error,
        getTalk
        
    }
}   )