//伺服器端的程式碼非常精簡
// 使用 defineEventHandler() 來定義一個 API 處裡函式

export default defineEventHandler((event) => {
    //此函式 在訪問 /api/hello時 被觸發

    console.log("伺服器 API 被呼叫了！(這個 log 只會出現在你的終端機，不會在瀏覽器)")

    //你可以回傳一個 JSON 物件
    return {
        message: '來自 /api/hello 的問候',
        timestamp: new Date().toISOString()


    }
})