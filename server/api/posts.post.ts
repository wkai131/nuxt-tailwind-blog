import type { Post } from '@/types/Post'
import { dbPosts } from '../utils/db'
//複製上一個專案的 types資料夾

//臨時定義，讓程式碼運作用
interface PostRequestBody {
    title: string
    body: string
}

export default defineEventHandler(async (event) => {
    //1.Nuxt 提供了 readBody() 來讀取請求 Body 中的 JSON資料
    const body = await readBody<PostRequestBody>(event)

    //2. 檢查資料
    if (!body.title || !body.body) {
        //如果資料不完整，回傳一個400 錯誤
        throw createError({
            statusCode: 400,
            statusMessage: '標題和內文是必填的！'
        })
    }

    //1.建立新文章物件
    const newPost = {
        id: Date.now(), //用時間當ID
        title: body.title,
        body: body.body,
        userId: 1
    }

    //2.  "關鍵" 把新文章 '塞進' 我們的假資料庫陣列最前面
    //           這樣首頁讀取時,就會包含這篇新文章了!
    dbPosts.unshift(newPost)





    //3. [重要] 在真實世界中，你會在這裡把`body` 存入資料庫
    //      (例如: await db.posts.create(body))

    //      但現在，我們只在伺服器終端機印出 log，模擬處存成功
    console.log('🔥 伺服器 API (POST) 被呼叫了！')
    console.log('接收到的新文章:', body)

    //4. 回傳一個   201 (Created) 狀態碼和新建立的文章資料 (模擬)
    event.node.res.statusCode = 201 //201 代表'已建立'
    return {
        message: '文章建立成功！',
        post: newPost
    }


})