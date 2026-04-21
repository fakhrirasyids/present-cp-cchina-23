<template>
  <button
    type="button"
    class="fixed right-0 top-1/2 z-[90] hidden -translate-y-1/2 rounded-l-md bg-[#28c6eb] px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-white shadow-[0_12px_28px_rgba(0,0,0,0.18)] transition hover:bg-[#16b8dd] lg:flex [writing-mode:vertical-rl] rotate-180"
    @click="scrollToSection('#contact')"
  >
    {{ t('common.contactSupport') }}
  </button>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection } = useSmoothScroll()
</script>