<template>
  <section id="contact" class="section-padding bg-sand/50">
    <div class="site-shell">
      <div class="grid grid-cols-1 gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div class="panel p-7 sm:p-9">
          <div class="section-eyebrow">{{ t('contact.eyebrow') }}</div>
          <h2 class="section-title mt-5">{{ t('contact.title') }}</h2>
          <p class="prose-muted mt-6">{{ t('contact.body') }}</p>
          <dl class="mt-8 space-y-5">
            <div>
              <dt class="text-sm font-semibold uppercase tracking-[0.16em] text-brand">{{ t('contact.details.emailLabel') }}</dt>
              <dd class="mt-2 text-lg font-medium text-ink"><a href="mailto:sales@ecoemberexports.com" class="hover:text-brand">{{ t('contact.details.email') }}</a></dd>
            </div>
            <div>
              <dt class="text-sm font-semibold uppercase tracking-[0.16em] text-brand">{{ t('contact.details.phoneLabel') }}</dt>
              <dd class="mt-2 text-lg font-medium text-ink"><a href="tel:+6281234567890" class="hover:text-brand">{{ t('contact.details.phone') }}</a></dd>
            </div>
            <div>
              <dt class="text-sm font-semibold uppercase tracking-[0.16em] text-brand">{{ t('contact.details.locationLabel') }}</dt>
              <dd class="mt-2 text-lg font-medium text-ink">{{ t('contact.details.location') }}</dd>
            </div>
          </dl>
        </div>
        <div class="panel p-7 sm:p-9">
          <form class="grid grid-cols-1 gap-5" @submit.prevent>
            <label class="grid gap-2"><span class="text-sm font-semibold text-slate-700">{{ t('contact.form.name') }}</span><input type="text" class="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" /></label>
            <label class="grid gap-2"><span class="text-sm font-semibold text-slate-700">{{ t('contact.form.company') }}</span><input type="text" class="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" /></label>
            <label class="grid gap-2"><span class="text-sm font-semibold text-slate-700">{{ t('contact.form.email') }}</span><input type="email" class="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" /></label>
            <label class="grid gap-2"><span class="text-sm font-semibold text-slate-700">{{ t('contact.form.product') }}</span><input type="text" class="h-12 rounded-2xl border border-slate-200 px-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" /></label>
            <label class="grid gap-2"><span class="text-sm font-semibold text-slate-700">{{ t('contact.form.message') }}</span><textarea rows="6" class="rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10"></textarea></label>
            <button type="submit" class="btn-primary w-full sm:w-auto">{{ t('contact.form.submit') }}</button>
          </form>
        </div>
      </div>
      <div class="mt-10 border-t border-slate-200 pt-6 text-sm text-slate-500">{{ t('footer.note') }}</div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'
const { t } = useI18n({ useScope: 'global' })
</script>
