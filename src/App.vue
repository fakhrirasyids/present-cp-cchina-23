<template>
  <div class="min-h-screen bg-[#f6f3ef]">
    <Header />

    <main>
      <HeroSection />
      <ProductsSection />
      <AboutSection />
      <CategoryShowcaseSection />
      <StatsStripSection />
      <BenefitsSection />
      <FooterSection />
    </main>
  </div>
</template>

<script setup lang="ts">
import Header from '@/components/Header.vue'
import HeroSection from '@/sections/HeroSection.vue'
import ProductsSection from '@/sections/ProductsSection.vue'
import AboutSection from '@/sections/AboutSection.vue'
import CategoryShowcaseSection from '@/sections/CategoryShowcaseSection.vue'
import StatsStripSection from '@/sections/StatsStripSection.vue'
import BenefitsSection from '@/sections/BenefitsSection.vue'
import FooterSection from '@/sections/FooterSection.vue'
</script>