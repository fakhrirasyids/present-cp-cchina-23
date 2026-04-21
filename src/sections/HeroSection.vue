<template>
  <section
    id="hero"
    class="relative overflow-hidden bg-[#5d5f64] pt-[118px]"
  >
    <SupportRail />

    <div class="absolute inset-0">
      <img
        :src="brandAssets.hero"
        :alt="t('hero.title')"
        class="h-full w-full object-cover"
        style="object-position: 70% center; filter: grayscale(8%) contrast(1.02) brightness(0.82);"
      />
      <div class="absolute inset-0 bg-[linear-gradient(90deg,rgba(52,52,52,0.76)_0%,rgba(52,52,52,0.60)_34%,rgba(52,52,52,0.20)_64%,rgba(52,52,52,0.10)_100%)]" />
    </div>

    <div class="relative z-10">
      <div class="site-shell flex min-h-[560px] items-center py-16 md:min-h-[640px] lg:min-h-[690px]">
        <div class="max-w-[560px] text-white">
          <p class="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/85">
            {{ t('hero.eyebrow') }}
          </p>

          <h1 class="mt-8 max-w-[520px] text-[40px] font-semibold leading-[1.25] tracking-[-0.03em] md:text-[56px]">
            {{ t('hero.title') }}
          </h1>

          <button type="button" class="btn-primary mt-12 min-w-[182px]" @click="scrollToSection('#products')">
            <span>{{ t('hero.cta') }}</span>
            <ArrowRight :size="15" />
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import SupportRail from '@/components/SupportRail.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { brandAssets } from '@/lib/brandAssets'

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection } = useSmoothScroll()
</script>