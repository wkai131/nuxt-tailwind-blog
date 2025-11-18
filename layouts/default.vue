<template>
    <div>
        <header class="bg-white shadow-md">
            <nav class="container mx-auto p-4 flex justify-between items-center">
                <NuxtLink to="/" class="text-2xl font-bold text-blue-600">
                    Nuxt 全端部落格
                </NuxtLink>
                <div class="space-x-6">
                    <NuxtLink to="/" class="text-gray-600 hover:text-blue-500 transition">
                        首頁
                    </NuxtLink>
                    <NuxtLink to="/about" class="text-gray-600 hover:text-blue-500 transition">
                        關於我們
                    </NuxtLink>
                    <NuxtLink to="/admin" class="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600">
                        建立文章
                    </NuxtLink>
                </div>
            </nav>
        </header>

        <main class="container mx-auto p-4 my-8">
            <slot />
        </main>

        <footer class="text-center p-4 text-gray-500 border-t mt-8">
            © 2025 Nuxt 全端實戰課程
        </footer>
    </div>
</template>
