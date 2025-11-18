import { dbPosts } from "../../utils/db";

export default defineEventHandler((event) => {
    //1. 獲取網址上的 id 參數 (例如 /api/posts/1 的'1')
    const id = getRouterParam(event, 'id')

    //2. 在我們的假資料庫中尋找對應的文章
    //   注意:網址參數是字串，我們用 == 來比較(自動轉型)，或者轉成 Number()
    const post = dbPosts.find(p => p.id == Number(id))

    //3. 如果找不到，回傳404錯誤
    if (!post) {
        throw createError({
            statusCode: 404,
            statusMessage: '找不到對應的文章'
        })
    }

    //4.回傳 '單一' 篇文章物件
    return post
})