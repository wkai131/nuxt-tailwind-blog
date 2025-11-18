<script setup lang="ts">
// 1.引入我們之前在 [id].vue 定義的 Post 介面
//      (更好的做法是把它抽到 /types/Post.ts，但我們就先這樣用)
interface Post {
    id: number;
    userId: number;
    title: string;
    body: string;
}

//2.這次，抓取的是"文章列表"，所以類別是 Post 陣列 (Post[])
//      抓10篇當作範例
//const { data: posts, pending, error } = await useFetch<Post[]>('https://jsonplaceholder.typicode.com/posts?_limit=10')


//改成自己的後端API 讀取 db.ts內的文章
const { data: posts, pending, error } = await useFetch('/api/posts')

//1. 取得 cookie 實例
//   如果 cookie 不存在，預設質給 false
const isLoggedIn = useCookie<boolean>('is_logged_in', { default: () => false })

//2. 切換登入狀態的函式
function toggleLogin() {
    isLoggedIn.value = !isLoggedIn.value

    //稍微重新整理一下頁面，讓狀態更新 (非必要，但視覺上比較清楚)
    if (!isLoggedIn.value) {
        alert('已登出')
    } else {
        alert('已登入!可以開始建立文章了')
    }

}


// 設定首頁的標題
useHead({
    title: '最新文章列表',
    meta: [
        { name: 'description', content: '這是使用Nuxt 3 和 Tailwind CSS 打造的部落格首頁' }
    ]
})
</script>

<template>
    <div>
        <div class="flex justify-between items-center mb-6">
            <h1 class="text-3xl font-bold text-gray-800">最新文章</h1>

            <button @click="toggleLogin" class="px-4 py-2 rounded text-white transition"
                :class="isLoggedIn ? 'bg-red-500 hover:bg-red-600' : 'bg-blue-500 hover:bg-blue-600'">
                {{ isLoggedIn ? '登出 (Simulate Logout)' : '模擬登入 (Simulate Login)' }}
            </button>

        </div>
        <div v-if="isLoggedIn">

            <div v-if="pending" class="text-center text-gray-500">
                🚀 正在載入文章列表...
            </div>

            <div v-else-if="error" class="text-center text-red-500">
                ❌ 載入失敗：{{ error.message }}
            </div>

            <div v-else-if="posts" class="space-y-6">

                <article v-for="post in posts" :key="post.id"
                    class="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition">
                    <NuxtLink :to="`/posts/${post.id}`">
                        <h2 class="text-2xl font-semibold text-blue-600 hover:underline mb-2">
                            {{ post.title }}
                        </h2>
                    </NuxtLink>
                    <p class="text-gray-700">
                        {{ post.body.substring(0, 150) }}...
                    </p>
                </article>
            </div>
        </div>

        <div v-else class="text-center py-10 bg-gray-200 rounded">
            <p class="text-gray-600 text-lg">🔒 請先登入以查看文章列表</p>
        </div>
    </div>
</template>