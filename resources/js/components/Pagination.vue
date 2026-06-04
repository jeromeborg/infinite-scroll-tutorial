<script setup lang="ts">
import { router } from '@inertiajs/vue3';
import { Button } from '@/components/ui/button';
import { Pagination, PaginationItem } from '@/components/ui/pagination';
import type { PaginatedResponse } from '@/types';

interface Props {
    resource: PaginatedResponse;
}

const props = defineProps<Props>();

// const props = withDefaults(defineProps<Props>(), {
//     resource: null,
// });

const displayLabel = (label: string) => {
    if (label === '&laquo; Previous') {
        return '«';
    } else if (label === 'Next &raquo;') {
        return '»';
    } else {
        return label;
    }
};
</script>

<template>
    <Pagination
        v-if="props.resource.last_page !== 1"
        :items-per-page="props.resource.per_page"
        :total="props.resource.total"
        :sibling-count="1"
        show-edges
        :default-page="props.resource.current_page"
        class="mx-auto"
        resource=""
    >
        <Button
            v-if="props.resource.current_page !== 1"
            class="m-0.5 h-8 w-8 p-0"
            variant="default"
            v-on:click="
                () =>
                    props.resource.first_page_url
                        ? router.visit(props.resource.first_page_url)
                        : ''
            "
            title="Premier"
        >
            &lsaquo;
        </Button>

        <template v-for="(item, index) in props.resource.links" :key="index">
            <PaginationItem :value="item.page ?? 0" as-child>
                <Button
                    class="m-0.5 h-8 w-8 p-0"
                    :variant="item.active ? 'outline' : 'default'"
                    v-on:click="() => (item.url ? router.visit(item.url) : '')"
                >
                    {{ displayLabel(item.label) }}
                </Button>
            </PaginationItem>
            <!--            <PaginationEllipsis v-else key="102" :index="index" />-->
        </template>
        <Button
            v-if="props.resource.last_page !== props.resource.current_page"
            class="m-0.5 h-8 w-8 p-0"
            variant="default"
            v-on:click="
                () =>
                    props.resource.last_page_url
                        ? router.visit(props.resource.last_page_url)
                        : ''
            "
            title="Dernier"
        >
            &rsaquo;
        </Button>
    </Pagination>
</template>
