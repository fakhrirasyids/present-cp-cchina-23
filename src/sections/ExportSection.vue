<template>
  <section id="export" class="section-padding bg-[#081221] text-white">
    <div class="site-shell">
      <div class="max-w-[760px]">
        <div class="section-eyebrow border-white/15 bg-white/10 text-white">{{ t('export.eyebrow') }}</div>
        <h2 class="mt-5 text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.03em]">{{ t('export.title') }}</h2>
      </div>
      <div class="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_0.9fr]">
        <div class="grid grid-cols-1 gap-6 sm:grid-cols-3">
          <article v-for="item in metrics" :key="item.title" class="rounded-[28px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
            <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-brand">
              <component :is="item.icon" :size="22" />
            </div>
            <h3 class="mt-6 text-xl font-semibold">{{ item.title }}</h3>
            <p class="mt-4 text-sm leading-7 text-white/72">{{ item.body }}</p>
          </article>
        </div>
        <div class="rounded-[32px] border border-white/10 bg-white/5 p-7 backdrop-blur-sm">
          <p class="text-sm font-semibold uppercase tracking-[0.18em] text-brand">{{ t('export.timeline.title') }}</p>
          <ol class="mt-8 space-y-5">
            <li v-for="(step, index) in steps" :key="step" class="flex gap-4">
              <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">{{ index + 1 }}</div>
              <div class="pt-2 text-base text-white/84">{{ step }}</div>
            </li>
          </ol>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { CalendarRange, FileText, Tags } from 'lucide-vue-next'
const { t } = useI18n({ useScope: 'global' })
const metrics = computed(() => [
  { title: t('export.metrics.lead.title'), body: t('export.metrics.lead.body'), icon: CalendarRange },
  { title: t('export.metrics.docs.title'), body: t('export.metrics.docs.body'), icon: FileText },
  { title: t('export.metrics.packaging.title'), body: t('export.metrics.packaging.body'), icon: Tags }
])
const steps = computed(() => [t('export.timeline.steps.inquiry'), t('export.timeline.steps.sample'), t('export.timeline.steps.production'), t('export.timeline.steps.shipment')])
</script>
