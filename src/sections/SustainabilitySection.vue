<template>
  <section id="sustainability" class="section-padding bg-white">
    <div class="site-shell">
      <div class="grid grid-cols-1 gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div class="section-eyebrow">{{ t('sustainability.eyebrow') }}</div>
          <h2 class="section-title mt-5">{{ t('sustainability.title') }}</h2>
          <p class="prose-muted mt-6">{{ t('sustainability.body') }}</p>
        </div>
        <div class="panel p-7 sm:p-9">
          <ul class="space-y-4">
            <li v-for="point in bulletPoints" :key="point" class="flex items-start gap-4 rounded-[22px] border border-slate-200/80 px-5 py-4">
              <span class="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand"><Leaf :size="16" /></span>
              <span class="text-base leading-7 text-slate-700">{{ point }}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { Leaf } from 'lucide-vue-next'
const { t } = useI18n({ useScope: 'global' })
const bulletPoints = computed(() => [t('sustainability.bullets.biomass'), t('sustainability.bullets.traceability'), t('sustainability.bullets.packaging'), t('sustainability.bullets.improvement')])
</script>
