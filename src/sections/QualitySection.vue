<template>
  <section class="section-padding bg-white">
    <div class="site-shell">
      <div class="max-w-[760px]">
        <div class="section-eyebrow">{{ t('quality.eyebrow') }}</div>
        <h2 class="section-title mt-5">{{ t('quality.title') }}</h2>
        <p class="prose-muted mt-6">{{ t('quality.intro') }}</p>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <article v-for="item in qualityItems" :key="item.title" class="panel p-7">
          <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-soft text-brand">
            <component :is="item.icon" :size="22" />
          </div>
          <h3 class="mt-6 text-xl font-semibold tracking-[-0.02em] text-ink">{{ item.title }}</h3>
          <p class="mt-4 text-sm leading-7 text-slate-600">{{ item.body }}</p>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { ClipboardCheck, Package, Container, Headset } from 'lucide-vue-next'
const { t } = useI18n({ useScope: 'global' })
const qualityItems = computed(() => [
  { title: t('quality.items.specs.title'), body: t('quality.items.specs.body'), icon: ClipboardCheck },
  { title: t('quality.items.packaging.title'), body: t('quality.items.packaging.body'), icon: Package },
  { title: t('quality.items.loading.title'), body: t('quality.items.loading.body'), icon: Container },
  { title: t('quality.items.support.title'), body: t('quality.items.support.body'), icon: Headset }
])
</script>
