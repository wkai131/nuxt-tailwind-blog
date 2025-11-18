<script setup lang="ts">
useHead({
  //titleTempLate: 這是一個神奇的設定
  // %s 會自動被「當前頁面的標題」取代
  // titleChunk 就是那個「被傳進來的標題」
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Nuxt 全端部落格` : `Nuxt 全端部落格`
    // 等同於
    //titleTemplate: '%s - Nuxt 全端部落格'
  }
})
</script>


<template>
  <div>
    <NuxtLayout>

      <NuxtPage />
      <!-- (注意：一旦你建立了 pages 資料夾，Nuxt 
      就會啟用它的路由系統。原本的 app.vue 的角色會稍微改變，
      它會變成類似「主佈局 (Layout)」的角色。) -->

    </NuxtLayout>
  </div>
</template>