export default defineNuxtRouteMiddleware((to, from) => {
    //1.使用 useCookie 來讀取一個叫 'is_logged_in' 的餅乾
    //  cookie 是瀏覽器儲存資料的一種方式，伺服器也能讀取到 (這對 SSR很重要)
    const isLoggedIn = useCookie<boolean>('is_logged_in')

    console.log('Auth Middleware 正在檢查...', to.path)

    //2.檢查:如果餅乾的質不是 true (代表沒登入)
    if (!isLoggedIn.value) {
        console.log('未登入,返回首頁')
        //3. 強制導航到登入頁 (這裡暫時導回'/')
        //  abortNavigation() 是停止 , navigationTo()是轉向
        return navigateTo('/')

    }

    console.log('已登入,放行通過')
    //4. 如果沒進入 if, 代表通過檢查, Nuxt 會自動繼續導航
})