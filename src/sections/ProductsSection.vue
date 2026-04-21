<template>
  <section id="products" class="section-padding bg-[#f6f3ef]">
    <div class="site-shell">
      <div class="mx-auto max-w-[720px] text-center">
        <div class="section-kicker mx-auto">{{ t('products.eyebrow') }}</div>
        <h2 class="section-title mt-6">{{ t('products.title') }}</h2>
      </div>

      <div class="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="item in cards"
          :key="item.key"
          class="group overflow-hidden border border-[#e7ddd2] bg-white shadow-[0_12px_30px_rgba(17,24,39,0.05)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div class="relative">
            <img :src="item.image" :alt="item.title" class="h-[220px] w-full object-cover" />
            <span
              v-if="item.sale"
              class="absolute left-5 top-5 inline-flex h-10 items-center bg-[#f5a109] px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-white"
            >
              {{ t('common.sale') }}
            </span>
          </div>

          <div class="flex min-h-[320px] flex-col p-6">
            <h3 class="text-[28px] font-semibold leading-[1.24] tracking-[-0.03em] text-[#262626]">
              {{ item.title }}
            </h3>

            <p class="mt-4 text-[14px] leading-7 text-[#646464]">
              {{ item.body }}
            </p>

            <div class="mt-6 flex items-center gap-4 text-[13px] font-semibold text-[#2d2d2d]">
              <span>{{ item.price }}</span>
              <span class="h-4 w-px bg-[#ddd2c4]" />
              <span>{{ t('common.moq') }}: {{ item.moq }}</span>
            </div>

            <button type="button" class="btn-primary mt-auto w-full justify-between px-5 py-3 text-[13px]" @click="scrollToSection('#contact')">
              <span>{{ t('common.inquireNow') }}</span>
              <ArrowRight :size="14" />
            </button>
          </div>
        </article>
      </div>

      <div class="mt-8 flex items-center justify-center gap-2">
        <span class="h-1.5 w-1.5 rounded-full bg-[#2f2f2f]" />
        <span class="h-1.5 w-1.5 rounded-full bg-[#d6d0c9]" />
        <span class="h-1.5 w-1.5 rounded-full bg-[#d6d0c9]" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ArrowRight } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { brandAssets } from '@/lib/brandAssets'

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection } = useSmoothScroll()

const cards = computed(() => [
  {
    key: 'coconut',
    title: t('products.items.coconut.title'),
    body: t('products.items.coconut.body'),
    price: '$399.00 USD',
    moq: '10',
    sale: true,
    image: brandAssets.products.coconut,
  },
  {
    key: 'activated',
    title: t('products.items.activated.title'),
    body: t('products.items.activated.body'),
    price: '$800.00 USD',
    moq: '3',
    sale: false,
    image: brandAssets.products.activated,
  },
  {
    key: 'powder',
    title: t('products.items.powder.title'),
    body: t('products.items.powder.body'),
    price: '$169.00 USD',
    moq: '5',
    sale: true,
    image: brandAssets.products.powder,
  },
  {
    key: 'lump',
    title: t('products.items.lump.title'),
    body: t('products.items.lump.body'),
    price: '$600.00 USD',
    moq: '7',
    sale: false,
    image: brandAssets.products.lump,
  },
])
</script>