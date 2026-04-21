<template>
  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="opacity-0"
    enter-to-class="opacity-100"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="opacity-100"
    leave-to-class="opacity-0"
  >
    <div v-if="modelValue" class="fixed inset-0 z-[160] bg-black/45 backdrop-blur-[2px]" @click="close" />
  </Transition>

  <Transition
    enter-active-class="transition duration-300 ease-out"
    enter-from-class="translate-x-full"
    enter-to-class="translate-x-0"
    leave-active-class="transition duration-200 ease-in"
    leave-from-class="translate-x-0"
    leave-to-class="translate-x-full"
  >
    <aside
      v-if="modelValue"
      class="fixed right-0 top-0 z-[170] flex h-dvh w-full max-w-[360px] flex-col bg-white"
    >
      <div class="flex items-center justify-between border-b border-[#ece3d8] px-5 py-5">
        <BrandLogo />
        <button
          type="button"
          class="rounded-full p-2 text-[#1f1f1f] transition hover:bg-[#f7f3ee]"
          :aria-label="t('nav.closeNav')"
          @click="close"
        >
          <X :size="22" />
        </button>
      </div>

      <div class="border-b border-[#ece3d8] px-5 py-4">
        <LanguageDropdown />
      </div>

      <nav class="flex-1 overflow-y-auto px-5 py-5">
        <button
          v-for="item in items"
          :key="item.href"
          type="button"
          class="flex w-full items-center justify-between border-b border-[#f0e9df] py-4 text-left text-[15px] font-semibold tracking-[0.02em] text-[#2c2c2c]"
          @click="navigate(item.href)"
        >
          <span>{{ item.label }}</span>
          <ArrowRight :size="16" class="text-[#f5a109]" />
        </button>
      </nav>

      <div class="border-t border-[#ece3d8] px-5 py-5">
        <button type="button" class="btn-primary w-full" @click="navigate('#contact')">
          {{ t('common.letsConnect') }}
        </button>
      </div>
    </aside>
  </Transition>
</template>

<script setup lang="ts">
import { ArrowRight, X } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import BrandLogo from '@/components/BrandLogo.vue'
import LanguageDropdown from '@/components/LanguageDropdown.vue'

type NavItem = {
  href: string
  label: string
}

const props = defineProps<{
  modelValue: boolean
  items: NavItem[]
}>()

const emit = defineEmits<{
  (event: 'update:modelValue', value: boolean): void
  (event: 'navigate', href: string): void
}>()

const { t } = useI18n({ useScope: 'global' })

function close() {
  emit('update:modelValue', false)
}

function navigate(href: string) {
  emit('navigate', href)
  close()
}
</script>