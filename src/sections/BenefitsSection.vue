<template>
  <section class="section-padding bg-white">
    <div class="site-shell">
      <div class="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div>
          <div class="section-kicker">{{ t('benefits.eyebrow') }}</div>

          <h2 class="mt-6 text-[38px] font-semibold leading-[1.28] tracking-[-0.03em] text-[#2a2a2a] md:text-[52px]">
            {{ t('benefits.title') }}
          </h2>

          <p class="mt-6 max-w-[580px] text-[15px] leading-8 text-[#66625c]">
            {{ t('benefits.body') }}
          </p>

          <div class="mt-12 grid gap-6 sm:grid-cols-2">
            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-full border border-[#f8d7a4] text-[#f5a109]">
                <Users :size="22" />
              </div>
              <div>
                <h3 class="text-[22px] font-semibold tracking-[-0.03em] text-[#242424]">
                  {{ t('benefits.team') }}
                </h3>
                <p class="mt-2 text-[14px] leading-7 text-[#66625c]">
                  {{ t('benefits.teamBody') }}
                </p>
              </div>
            </div>

            <div class="flex items-start gap-4">
              <div class="flex h-12 w-12 items-center justify-center rounded-full border border-[#f8d7a4] text-[#f5a109]">
                <Factory :size="22" />
              </div>
              <div>
                <h3 class="text-[22px] font-semibold tracking-[-0.03em] text-[#242424]">
                  {{ t('benefits.infrastructure') }}
                </h3>
                <p class="mt-2 text-[14px] leading-7 text-[#66625c]">
                  {{ t('benefits.infrastructureBody') }}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="overflow-hidden">
          <img
            :src="brandAssets.benefits.charcoal"
            :alt="t('benefits.title')"
            class="h-[420px] w-full object-cover shadow-[0_20px_40px_rgba(17,24,39,0.08)] md:h-[520px]"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Factory, Users } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import { brandAssets } from '@/lib/brandAssets'

const { t } = useI18n({ useScope: 'global' })
</script>