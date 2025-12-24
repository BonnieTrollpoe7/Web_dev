<script setup lang="ts">

import { ref } from 'vue';
import { useCountStore } from '../store/count';
import { storeToRefs } from 'pinia';

const selectedNumber = ref(1);
const countStore = useCountStore();
const { sum, bigSum } = storeToRefs(countStore);

function add() {
    sum.value += selectedNumber.value;
    countStore.sum = sum.value;
}
function sub() {
    sum.value -= selectedNumber.value;
    countStore.sum = sum.value;
}
function mul() {
    sum.value *= selectedNumber.value;
    countStore.sum = sum.value;
}
function div() {
    sum.value /= selectedNumber.value;
    countStore.sum = sum.value;
}
</script>

<template>
    <div class="count">
    <h1>当前求和为: {{ countStore.sum }} </h1>
    <h2>大十倍的和为: {{ bigSum }} </h2>
    <select v-model.number="selectedNumber">
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
    </select>
    <button @click="add">+</button>
    <button @click="sub">-</button>
    <button @click="mul">*</button>
    <button @click="div">/</button>  
    </div>
</template>

<style>
    .count {
        text-align: center;
        margin-top: 50px;
        background-color: skyblue;
        padding: 10px;
        box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
    }

    select,button {
        margin: 0 5px;
        padding: 5px 10px;
        height: 30px;
    }

</style>
