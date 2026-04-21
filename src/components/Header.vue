<template>
  <header class="fixed inset-x-0 top-0 z-[140]">
    <div class="hidden border-b border-[#e7ddd2] bg-[#f7f3ee] md:block">
      <div class="site-shell flex items-center justify-between py-2.5">
        <div class="flex items-center gap-4 text-[#f5a109]">
          <a href="#" class="transition hover:opacity-70" aria-label="Facebook"><Facebook :size="14" /></a>
          <a href="#" class="transition hover:opacity-70" aria-label="Instagram"><Instagram :size="14" /></a>
          <a href="#" class="transition hover:opacity-70" aria-label="Twitter"><Twitter :size="14" /></a>
          <a href="#" class="transition hover:opacity-70" aria-label="LinkedIn"><Linkedin :size="14" /></a>
        </div>

        <div class="flex items-center gap-6 text-[12px] text-[#4a4a4a]">
          <a href="tel:+8618827036936" class="inline-flex items-center gap-2 hover:text-[#f5a109]">
            <Phone :size="12" class="text-[#f5a109]" />
            <span>+86 188 2703 6936</span>
          </a>
          <a href="mailto:olive655@163.com" class="inline-flex items-center gap-2 hover:text-[#f5a109]">
            <Mail :size="12" class="text-[#f5a109]" />
            <span>olive655@163.com</span>
          </a>
        </div>
      </div>
    </div>

    <div
      class="border-b border-[#ece3d8] bg-white transition-shadow duration-300"
      :class="elevated ? 'shadow-[0_10px_28px_rgba(15,23,42,0.08)]' : ''"
    >
      <nav class="site-shell flex h-[78px] items-center justify-between gap-6">
        <a href="#hero" class="shrink-0" @click.prevent="handleNav('#hero')">
          <BrandLogo />
        </a>

        <div class="hidden items-center gap-8 lg:flex">
          <a
            v-for="item in navItems"
            :key="item.href"
            :href="item.href"
            class="border-b-2 pb-1 text-[12px] font-semibold uppercase tracking-[0.16em] transition-colors"
            :class="getNavLinkClass(item.href)"
            @click.prevent="handleNav(item.href)"
          >
            {{ item.label }}
          </a>
        </div>

        <div class="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            class="flex h-10 w-10 items-center justify-center rounded-full border border-[#ece3d8] text-[#1f1f1f] transition hover:border-[#f5a109] hover:text-[#f5a109]"
            aria-label="Search"
          >
            <Search :size="16" />
          </button>

          <LanguageDropdown />

          <button
            type="button"
            class="inline-flex items-center gap-2 text-[13px] font-semibold text-[#f5a109] transition hover:text-[#db8b00]"
            @click="handleNav('#contact')"
          >
            <span>{{ t('common.letsConnect') }}</span>
            <ArrowRight :size="15" />
          </button>
        </div>

        <button
          type="button"
          class="inline-flex items-center justify-center rounded-full border border-[#ece3d8] p-2.5 text-[#1f1f1f] transition hover:border-[#f5a109] hover:text-[#f5a109] lg:hidden"
          :aria-label="t('nav.openNav')"
          @click="drawerOpen = true"
        >
          <Menu :size="20" />
        </button>
      </nav>
    </div>

    <MobileDrawer
      v-model="drawerOpen"
      :items="navItems"
      @navigate="handleNav"
    />
  </header>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { ArrowRight, Facebook, Instagram, Linkedin, Mail, Menu, Phone, Search, Twitter } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import BrandLogo from '@/components/BrandLogo.vue'
import LanguageDropdown from '@/components/LanguageDropdown.vue'
import MobileDrawer from '@/components/MobileDrawer.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

type NavItem = { href: string; label: string }

const ACTIVE_CLASS = 'border-[#f5a109] text-[#f5a109]'
const IDLE_CLASS = 'border-transparent text-[#1f1f1f] hover:text-[#f5a109]'

const drawerOpen = ref(false)
const elevated = ref(false)
const activeHref = ref('#hero')

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection, HEADER_OFFSET } = useSmoothScroll()

const navItems = computed<NavItem[]>(() => [
  { href: '#hero', label: t('nav.home') },
  { href: '#products', label: t('nav.product') },
  { href: '#about', label: t('nav.aboutUs') },
  { href: '#contact', label: t('nav.contactUs') },
  { href: '#blogs', label: t('nav.blogs') },
])

function getNavLinkClass(href: string) {
  return activeHref.value === href ? ACTIVE_CLASS : IDLE_CLASS
}

function updateShadow() {
  elevated.value = window.scrollY > 10
}

function updateActiveSection() {
  const currentY = window.scrollY + HEADER_OFFSET + 80
  const candidates = navItems.value.filter((item) => item.href.startsWith('#'))

  let matched = '#hero'

  for (const item of candidates) {
    const id = item.href.replace('#', '')
    const element = document.getElementById(id)
    if (!element) continue

    const top = element.offsetTop
    const bottom = top + element.offsetHeight

    if (currentY >= top && currentY < bottom) {
      matched = item.href
    }
  }

  activeHref.value = matched
}

function onScroll() {
  updateShadow()
  updateActiveSection()
}

function handleNav(href: string) {
  activeHref.value = href
  scrollToSection(href)
  drawerOpen.value = false
}

onMounted(() => {
  updateShadow()
  updateActiveSection()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', updateActiveSection)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', updateActiveSection)
})
</script>