// 這裡模擬一個資料庫
// 這些資料存在伺服器的「記憶體」中，重啟伺服器會重置，但部署後只要伺服器沒關，資料就在。

export const dbPosts = [
    {
        id: 1,
        title: '這是第一篇預設文章',
        body: '恭喜你!你的 Nuxt 伺服器資料庫運作正常。這篇文章是從伺服器端記憶體取出來的。',
        userId: 1,
    },
    {
        id: 2,
        title: 'Tailwind CSS 真好用',
        body: '原子化 CSS 讓切版變得超級快，雖然 class 有點長，但習慣後就回不去了。',
        userId: 1
    }
]