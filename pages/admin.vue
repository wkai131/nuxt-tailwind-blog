<script setup lang="ts">
// 啟用中間件
definePageMeta({
    middleware: 'auth' //對應 middleware/auth.js
})

import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()


//1.建立 ref 綁定表單的 v-model
const title = ref('')
const body = ref('')

//建立 state 來追蹤 API 狀態
const pending = ref(false)
const errorMsg = ref<string | null>(null)
const successMsg = ref<string | null>(null)

//2.建立提交表單的函式
async function handleSubmit() {
    pending.value = true
    errorMsg.value = null
    successMsg.value = null

    try {
        //3. [關鍵] 使用 useFetch 呼叫我們自己的 POST API
        const { data, error } = await useFetch('/api/posts', {
            method: 'POST', //指定方法為 'POST'
            body: {         // 附上我們要傳送的資訊
                title: title.value,
                body: body.value
            }
        })

        if (error.value) {
            //4. 處裡 Nuxt useFetch 抓到的錯誤 (例如 400 錯誤)
            throw new Error(error.value.statusMessage)
        }

        //5.  成功
        successMsg.value = data.value?.message || '文章已發布!'
        console.log('成功回應:', data.value)

        // 👇 【建議新增】延遲 1 秒後自動跳轉回首頁，讓使用者看到新文章
        setTimeout(() => {
            return navigateTo('/')
        }, 1000)

        //清空表單
        title.value = ''
        body.value = ''
    } catch (e: any) {
        //6.處理 try/catch 抓到的錯誤
        console.error('提交錯誤:', e)
        errorMsg.value = e.message || '發生未知錯誤'
    } finally {
        pending.value = false
    }
}

</script>

<template>
    <div class="p-10 bg-white rounded-xl shadow-lg">
        <h1 class="text-3xl font-bold text-gray-800 mb-6">建立新文章</h1>

        <form @submit.prevent="handleSubmit" class="space-y-6">
            <div>
                <label for="title" class="block font-medium">標題</label>
                <input id="title" v-model="title" type="text"
                    class="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm" required>
            </div>

            <div>
                <label for="body" class="block font-medium">內文</label>
                <textarea id="body" v-model="body" rows="8"
                    class="w-full mt-1 p-2 border border-gray-300 rounded-md shadow-sm" required></textarea>
            </div>
            <button type="submit" :disabled="pending"
                class="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition disabled:bg-gray-400">
                {{ pending ? '發布中...' : '發布文章' }}
            </button>

            <p v-if="successMsg" class="text-green-600 font-bold">{{ successMsg }}</p>
            <p v-if="errorMsg" class="text-red-600 font-bold">{{ errorMsg }}</p>

        </form>
    </div>
</template>