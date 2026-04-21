<template>
  <footer id="contact" class="bg-[#f6f3ef]">
    <div class="site-shell py-16">
      <div class="grid gap-12 lg:grid-cols-[1.1fr_0.9fr_1fr]">
        <div>
          <BrandLogo />

          <div class="mt-8 flex items-center gap-4 text-[#f5a109]">
            <a href="#" class="transition hover:opacity-70" aria-label="Facebook"><Facebook :size="15" /></a>
            <a href="#" class="transition hover:opacity-70" aria-label="Instagram"><Instagram :size="15" /></a>
            <a href="#" class="transition hover:opacity-70" aria-label="Twitter"><Twitter :size="15" /></a>
            <a href="#" class="transition hover:opacity-70" aria-label="LinkedIn"><Linkedin :size="15" /></a>
          </div>
        </div>

        <div id="blogs">
          <h3 class="footer-heading">{{ t('footer.usefulLinks') }}</h3>
          <ul class="mt-6 space-y-4 text-[14px] text-[#3f3f3f]">
            <li><a href="#blogs" class="footer-link">{{ t('footer.blogs') }}</a></li>
            <li><a href="#about" class="footer-link" @click.prevent="scrollToSection('#about')">{{ t('footer.aboutUs') }}</a></li>
            <li><a href="#contact" class="footer-link" @click.prevent="scrollToSection('#contact')">{{ t('footer.contactUs') }}</a></li>
            <li><a href="#" class="footer-link">{{ t('footer.terms') }}</a></li>
            <li><a href="#" class="footer-link">{{ t('footer.privacy') }}</a></li>
          </ul>
        </div>

        <div>
          <h3 class="footer-heading">{{ t('footer.contactDetails') }}</h3>

          <ul class="mt-6 space-y-5 text-[14px] text-[#3f3f3f]">
            <li class="flex gap-3">
              <Phone :size="16" class="mt-0.5 shrink-0 text-[#f5a109]" />
              <div>
                <p class="font-medium text-[#1f1f1f]">{{ t('footer.phoneLabel') }}</p>
                <a href="tel:+8618827036936" class="footer-link">+86 188 2703 6936</a>
              </div>
            </li>

            <li class="flex gap-3">
              <Mail :size="16" class="mt-0.5 shrink-0 text-[#f5a109]" />
              <div>
                <p class="font-medium text-[#1f1f1f]">{{ t('footer.emailLabel') }}</p>
                <a href="mailto:olive655@163.com" class="footer-link">olive655@163.com</a>
              </div>
            </li>

            <li class="flex gap-3">
              <MapPin :size="16" class="mt-0.5 shrink-0 text-[#f5a109]" />
              <div>
                <p class="font-medium text-[#1f1f1f]">{{ t('footer.addressLabel') }}</p>
                <p>{{ t('footer.address') }}</p>
              </div>
            </li>

            <li class="flex gap-3">
              <Phone :size="16" class="mt-0.5 shrink-0 text-[#f5a109]" />
              <div>
                <p class="font-medium text-[#1f1f1f]">WhatsApp</p>
                <a href="https://wa.me/8618827036936" target="_blank" rel="noopener noreferrer" class="footer-link">+86 188 2703 6936</a>
              </div>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="bg-[#f5a109]">
      <div class="site-shell flex flex-col gap-2 py-4 text-[12px] text-white md:flex-row md:items-center md:justify-between">
        <p>{{ t('footer.copyright') }}</p>
        <p>{{ t('footer.designedBy') }}</p>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Twitter } from 'lucide-vue-next'
import { useI18n } from 'vue-i18n'
import BrandLogo from '@/components/BrandLogo.vue'
import { useSmoothScroll } from '@/composables/useSmoothScroll'

const { t } = useI18n({ useScope: 'global' })
const { scrollToSection } = useSmoothScroll()
</script>