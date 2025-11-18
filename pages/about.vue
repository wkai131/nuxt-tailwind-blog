<script setup lang="ts">
//      我們將使用 useFetch 來呼叫 '自己的 API'
//      注意網址會是 /api/hello,這是一個''相對路徑'
//      Nuxt 會聰明的知道這是要呼叫自己的伺服器
const { data, pending, error, refresh } = await useFetch('/api/hello')

//  refresh: 是一個函式，可以讓我們手動重新整理資料
</script>


<template>
    <div class="p-10 bg-white rounded-xl shadow-lg text-center">
        <h1 class="text-3xl font-bold text-green-600 mb-4">
            關於我們 (pages/about.vue)
        </h1>
        <p class="text-gray-600 text-lg mb-6">
            這個頁面正在呼叫 Nuxt 伺服器上的 API。
        </p>

        <hr class="my-6">

        <div v-if="pending" class="text-gray-500">
            ⏳ 正在呼叫 /api/hello...
        </div>
        <div v-else-if="error" class="text-red-500">
            ❌ 錯誤: {{ error.message }}
        </div>
        <div v-else-if="data" class="text-left bg-gray-100 p-4 rounded">
            <p class="font-mono"><strong>來自伺服器的回應：</strong></p>
            <pre>{{ data }}</pre>
        </div>

        <button @click="refresh()" class="mt-6 px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition">
            重新呼叫 API
        </button>

        <NuxtLink to="/" class="px-4 py-2 bg-blue-500 text-white rounded hover:bg-green-600 transition">
            回到首頁
        </NuxtLink>
    </div>
</template>