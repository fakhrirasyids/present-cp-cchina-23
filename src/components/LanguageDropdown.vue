<template>
  <div ref="root" class="relative">
    <button
      type="button"
      class="inline-flex items-center gap-2 rounded-full border border-[#e5ddd2] bg-white px-3.5 py-2 text-[12px] font-semibold uppercase tracking-[0.18em] text-[#2d2d2d] transition hover:border-[#f5a109] hover:text-[#f5a109]"
      aria-haspopup="menu"
      :aria-expanded="open ? 'true' : 'false'"
      @click="toggle"
    >
      <span>{{ currentLabel }}</span>
      <svg class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
        <path
          fill-rule="evenodd"
          d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.29a.75.75 0 01.02-1.08z"
          clip-rule="evenodd"
        />
      </svg>
    </button>

    <div
      v-if="open"
      class="absolute right-0 top-full z-40 mt-2 min-w-[140px] overflow-hidden rounded-2xl border border-[#e9e1d7] bg-white shadow-[0_18px_40px_rgba(17,24,39,0.12)]"
      role="menu"
    >
      <button
        v-for="item in localeItems"
        :key="item.value"
        type="button"
        class="flex w-full items-center justify-between px-4 py-3 text-left text-sm transition"
        :class="item.value === current ? 'bg-[#fff7ea] text-[#f5a109]' : 'text-[#2d2d2d] hover:bg-[#faf6f0]'"
        role="menuitem"
        @click="switchTo(item.value)"
      >
        <span>{{ item.label }}</span>
        <span
          v-if="item.value === current"
          class="text-[11px] font-semibold uppercase tracking-[0.18em]"
        >
          ✓
        </span>
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import type { SupportedLocale } from '@/i18n'
import { setLocaleRef } from '@/i18n'

const root = ref<HTMLElement | null>(null)
const open = ref(false)

const { locale, t } = useI18n({ useScope: 'global' })

const current = computed<SupportedLocale>(() => {
  return locale.value === 'zh' ? 'zh' : 'en'
})

const currentLabel = computed(() => {
  return current.value === 'zh'
    ? t('languageSwitcher.shortZh')
    : t('languageSwitcher.shortEn')
})

const localeItems = computed<{ value: SupportedLocale; label: string }[]>(() => [
  { value: 'en', label: t('lang.en') },
  { value: 'zh', label: t('lang.zh') },
])

function toggle() {
  open.value = !open.value
}

function switchTo(next: SupportedLocale) {
  if (next === current.value) {
    open.value = false
    return
  }

  setLocaleRef(locale, next)
  open.value = false
}

function onDocumentClick(event: MouseEvent) {
  const target = event.target as Node | null
  if (!target || !root.value) return
  if (!root.value.contains(target)) open.value = false
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') open.value = false
}

onMounted(() => {
  document.addEventListener('click', onDocumentClick, { capture: true })
  document.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  document.removeEventListener('click', onDocumentClick, { capture: true } as EventListenerOptions)
  document.removeEventListener('keydown', onKeydown)
})
</script>