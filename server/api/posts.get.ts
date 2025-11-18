// Nuxt 會自動引入 server/utils 裡的 dbPosts,不用手動 import
export default defineEventHandler((event) => {
    //模擬從資料庫讀取所有文章
    //我們回傳dbPosts 陣列

    return dbPosts
})