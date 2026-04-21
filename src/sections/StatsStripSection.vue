<template>
  <section class="bg-[#f4ebe3]">
    <div class="site-shell py-10">
      <div class="grid gap-8 text-center sm:grid-cols-2 xl:grid-cols-4">
        <div v-for="item in stats" :key="item.label">
          <div class="text-[44px] font-semibold leading-none tracking-[-0.04em] text-[#f5a109]">
            {{ item.value }}
          </div>
          <p class="mt-3 text-[13px] uppercase tracking-[0.16em] text-[#4d4d4d]">
            {{ item.label }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n({ useScope: 'global' })

const stats = computed(() => [
  { value: '20+', label: t('stats.experience') },
  { value: '98%', label: t('stats.satisfaction') },
  { value: '50+', label: t('stats.staff') },
  { value: '350+', label: t('stats.partnerships') },
])
</script>