import { defineNuxtConfig } from "nuxt/config";

const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env || {}

export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/css/tailwind.css'],
  runtimeConfig: {
    geminiApiKey: env.GEMINI_API_KEY || '',
    geminiModel: env.GEMINI_MODEL || 'gemini-2.5-flash',
  },
  typescript: {
    strict: true,
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'th',
        class: 'light',
      },
      link: [
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap',
        },
      ],
      script: [
        {
          src: 'https://cdn.tailwindcss.com?plugins=forms,container-queries',
        }
      ]
    },
  },
});