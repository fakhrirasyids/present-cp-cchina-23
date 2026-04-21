<template>
  <section id="about" class="bg-white">
    <div class="site-shell py-0">
      <div class="grid overflow-hidden lg:grid-cols-[1.04fr_0.88fr_1.02fr]">
        <div class="bg-[#595959] px-8 py-14 text-white lg:px-10 lg:py-16">
          <div class="section-kicker border-[#f5a109] text-white">{{ t('about.eyebrow') }}</div>

          <h2 class="mt-6 text-[42px] font-semibold leading-[1.24] tracking-[-0.03em] lg:text-[52px]">
            {{ t('about.title') }}
          </h2>

          <p class="mt-6 text-[15px] leading-8 text-white/82">
            {{ t('about.body1') }}
          </p>

          <p class="mt-5 text-[15px] leading-8 text-white/82">
            {{ t('about.body2') }}
          </p>

          <button type="button" class="btn-primary mt-10 min-w-[174px]" @click="scrollToSection('#contact')">
            <span>{{ t('about.cta') }}</span>
            <ArrowRight :size="15" />
          </button>
        </div>

        <div class="relative min-h-[420px]">
          <img
            :src="brandAssets.about.workers"
            :alt="t('about.title')"
            class="h-full w-full object-cover"
            style="object-position: center center;"
          />
        </div>

        <div class="grid lg:grid-rows-[1fr_auto]">
          <div class="bg-[#f5a109] px-8 py-12 text-white lg:px-10 lg:py-14">
            <div class="text-[54px] font-semibold leading-none tracking-[-0.04em]">
              20+
            </div>
            <div class="mt-4 text-[14px] font-semibold uppercase tracking-[0.18em] text-white/95">
              {{ t('about.experienceTitle') }}
            </div>
            <p class="mt-6 max-w-[280px] text-[15px] leading-8 text-white/92">
              {{ t('about.experienceBody') }}
            </p>
          </div>

          <div class="bg-[#f4ebe3] px-8 py-10 lg:px-10">
            <div class="flex items-start gap-5">
              <img :src="brandAssets.icons.trust" :alt="t('about.trustTitle')" class="h-14 w-14 object-contain" />
              <div>
                <h3 class="text-[28px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#252525]">
                  {{ t('about.trustTitle') }}
                </h3>
              </div>
            </div>

            <div class="mt-10 flex items-center gap-2">
              <span class="h-1.5 w-1.5 rounded-full bg-[#2f2f2f]" />
              <span class="h-1.5 w-1.5 rounded-full bg-[#d2c9bf]" />
              <span class="h-1.5 w-1.5 rounded-full bg-[#d2c9bf]" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { useSmoothScroll } from '@/composables/useSmoothScroll'
import { brandAssets } from '@/lib/brandAssets'

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection } = useSmoothScroll()
</script>