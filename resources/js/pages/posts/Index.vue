<script setup lang="ts">
import Pagination from '@/components/Pagination.vue';
import type { Post, PaginatedResponse } from '@/types/index';

defineProps<{
    posts: PaginatedResponse<Post>;
}>();
</script>

<template>
    <div
        class="flex w-full items-center justify-center opacity-100 transition-opacity duration-750 lg:grow starting:opacity-0"
    >
        <main class="">
            <div class="py-4 pl-8 text-xl font-bold">Posts blog</div>
            <div class="py-4">
                <div
                    v-for="post of posts.data"
                    :key="post.id"
                    class="m-2 rounded border-1 p-4"
                >
                    <p class="font-bold uppercase">{{ post.title }}</p>
                    <p>{{ post.body }}</p>
                    <p class="italic">{{ post.author.fullname }}</p>
                </div>
            </div>
            <Pagination :resource="posts" class="mt-6" />
        </main>
    </div>
</template>
