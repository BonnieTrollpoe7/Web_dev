import { defineStore } from 'pinia'

export const useCountStore = defineStore('count', {
    state() {
        return {
            sum: 6
        }
    },
    


    getters:{
        bigSum():number { return this.sum * 10 }

    }

})
