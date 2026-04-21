<template>
  <section class="section-padding bg-[#f6f3ef]">
    <div class="site-shell">
      <div class="mx-auto max-w-[760px] text-center">
        <div class="section-kicker mx-auto">{{ t('categories.eyebrow') }}</div>
        <h2 class="section-title mt-6">{{ t('categories.title') }}</h2>
      </div>

      <div class="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article v-for="item in items" :key="item.title" class="group">
          <div class="overflow-hidden bg-white shadow-[0_14px_30px_rgba(17,24,39,0.06)]">
            <img
              :src="item.image"
              :alt="item.title"
              class="h-[248px] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
            />
            <div class="px-4 pb-4">
              <div class="-mt-5 bg-white px-4 py-3 text-center text-[15px] font-medium text-[#222222] shadow-sm">
                {{ item.title }}
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { brandAssets } from '@/lib/brandAssets'

const { t } = useI18n({ useScope: 'global' })

const items = computed(() => [
  { title: t('categories.items.activated'), image: brandAssets.products.powder },
  { title: t('categories.items.briquettes'), image: brandAssets.products.coconut },
  { title: t('categories.items.coconutShell'), image: brandAssets.products.activated },
  { title: t('categories.items.lump'), image: brandAssets.products.lump },
])
</script>