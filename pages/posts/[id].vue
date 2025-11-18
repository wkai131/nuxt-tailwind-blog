<script setup lang="ts">
//1.獲取當前路由資訊
const route = useRoute()

//2.從路由參數中讀取 'id'
// route.params.id 的 'id' 就是我們檔名 [id].vue 裡的那個名字
const postId = route.params.id

interface Post {
    id: number
    userId: number
    title: string
    body: string
}
//1. 定義資料的形狀 (跟之前 type/Post.ts 做的一樣)
//2. 在 useFetch 後面加上 <Post>
//   告訴TS : 回傳回來的 data 它的形狀是 Post

//Nuxt 的 useFetch
//1. 直接在 setup 中呼叫他 (不需要再 onMounted 中)
//2. 他支援泛型，我們可以定義回傳資料的形狀 (先用any 簡化)
// const { data: post, pending, error } = await useFetch<Post>(`https://jsonplaceholder.typicode.com/posts/${postId}`)

//data: post -> 我們把回傳的 'data' 重新命名為 'post' 比較好讀
//pending -> 等同我們之前的 isLoading
// error -> 如果請求失敗，這裡會有錯誤資訊


//修改成自己的API
const { data: post, pending, error, refresh } = await useFetch(`/api/posts/${postId}`)

//注意: 多加了 refresh，這樣我們可以在需要時手動整理資料





// 2.【新增】使用 useSeoMeta (這是 Nuxt 3 更簡潔的寫法)
//    注意：我們使用 computed getter () => ... 來確保資料是響應式的

useSeoMeta({
    title: () => post.value?.title || '文章載入中...',
    description: () => post.value?.body.substring(0, 100) || '文章詳細內容...',
    //設定 Open Graph (FB/Twitter 分享時的卡片)
    ogTitle: () => post.value?.title,
    ogDescription: () => post.value?.body.substring(0, 100),
})
</script>

<template>
    <div class="p-10 bg-white rounded-xl shadow-lg">

        <div v-if="pending" class="text-center text-gray-500">
            🚀 正在從伺服器載入文章...
        </div>

        <div v-else-if="error" class="text-center text-red-500">
            ❌ 發生錯誤：{{ error.message }}
        </div>

        <div v-else-if="post" class="text-left">
            <NuxtLink to="/" class="text-blue-500 hover:underline mb-4 inline-block">
                &larr; 返回首頁
            </NuxtLink>

            <h1 class="text-3xl font-bold text-gray-800 mb-4">
                {{ post.title }}
            </h1>

            <p class="text-gray-700 text-lg leading-relaxed">
                {{ post.body }}
            </p>

            <hr class="my-6 border-gray-200">
            <p class="text-sm text-gray-500">
                文章 ID: {{ post.id }} | 作者 ID: {{ post.userId }}
            </p>
        </div>
    </div>
</template>