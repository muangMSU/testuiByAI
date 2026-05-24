<script setup lang="ts">
import { nextTick, onMounted, ref } from 'vue'

interface ChatMessage {
  id: string
  role: 'ai' | 'user'
  text: string
}

const messages = ref<ChatMessage[]>([
  {
    id: '1',
    role: 'ai',
    text: 'สวัสดีคุณเจน ผมคือ MedBot ผู้ช่วยอัจฉริยะด้านการรักษา วันนี้มีอะไรให้ผมช่วยดูแลคุณไหมครับ?'
  },
  {
    id: '2',
    role: 'user',
    text: 'ช่วงนี้ฉันมีน้ำมูกไหลและคันตาบ่อยมากเลยค่ะ ควรทำยังไงดี?'
  },
  {
    id: '3',
    role: 'ai',
    text: 'จากอาการของคุณ ดูเหมือนว่าจะเป็นโรคภูมิแพ้อากาศครับ ผมแนะนำให้ทานยา Cetirizine 10mg เพื่อช่วยบรรเทาอาการน้ำมูกไหลและคันตาครับ'
  }
])

const userText = ref('')
const textareaRef = ref<HTMLTextAreaElement | null>(null)
const chatScrollRef = ref<HTMLElement | null>(null)
const isSending = ref(false)
const errorMessage = ref('')

const resizeTextarea = () => {
  if (textareaRef.value) {
    textareaRef.value.style.height = '0'
    textareaRef.value.style.height = textareaRef.value.scrollHeight + 'px'
  }
}

const scrollToBottom = async () => {
  await nextTick()
  if (chatScrollRef.value) {
    chatScrollRef.value.scrollTop = chatScrollRef.value.scrollHeight
  }
}

const sendMessage = async () => {
  const text = userText.value.trim()
  if (!text || isSending.value) {
    return
  }

  messages.value.push({
    id: crypto.randomUUID(),
    role: 'user',
    text,
  })

  userText.value = ''
  resizeTextarea()
  await scrollToBottom()

  isSending.value = true
  errorMessage.value = ''
  try {
    const response = await $fetch<{ reply: string }>('/api/ai-consult', {
      method: 'POST',
      body: {
        message: text,
        history: messages.value.map(({ role, text: content }) => ({ role, text: content })),
      },
    })

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'ai',
      text: response.reply,
    })
  } catch (error: unknown) {
    const fallback = 'ขออภัยครับ ระบบ AI มีปัญหาชั่วคราว กรุณาลองใหม่อีกครั้ง'
    errorMessage.value = error instanceof Error && error.message ? error.message : fallback

    messages.value.push({
      id: crypto.randomUUID(),
      role: 'ai',
      text: fallback,
    })
  } finally {
    isSending.value = false
    await scrollToBottom()
  }
}

onMounted(async () => {
  resizeTextarea()
  await scrollToBottom()
})
</script>

<template>
  <div class="flex-1 flex flex-col h-[calc(100vh-64px)] lg:h-screen relative w-full bg-background pb-[80px] lg:pb-0">
    <!-- Desktop Header Anchor -->
    <header class="hidden lg:flex justify-between items-center px-md py-md border-b border-outline-variant bg-surface shrink-0">
      <div class="flex items-center gap-sm">
        <span class="material-symbols-outlined text-primary text-[28px]" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
        <h2 class="font-headline-lg text-headline-lg text-primary font-bold">การปรึกษา</h2>
      </div>
      <div class="flex gap-sm">
        <button class="text-on-surface-variant p-sm hover:bg-surface-container-low rounded-full transition-colors" title="Export Chat">
          <span class="material-symbols-outlined">download</span>
        </button>
        <button class="text-on-surface-variant p-sm hover:bg-surface-container-low rounded-full transition-colors" title="End Consultation">
          <span class="material-symbols-outlined text-error">close</span>
        </button>
      </div>
    </header>

    <!-- Chat Area -->
    <div ref="chatScrollRef" class="flex-1 overflow-y-auto p-margin-mobile md:p-md lg:p-lg flex flex-col gap-md">
      <!-- Context Header -->
      <div class="text-center mb-md">
        <span class="inline-block bg-surface-container-low text-on-surface-variant font-label-sm text-label-sm px-sm py-xs rounded-full border border-outline-variant">
          วันนี้, 10:42 น.
        </span>
      </div>

      <template v-for="msg in messages" :key="msg.id">
        <!-- AI Message -->
        <div v-if="msg.role === 'ai'" class="flex gap-sm max-w-[85%] md:max-w-[70%]">
          <div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center shrink-0 shadow-sm border border-outline-variant">
            <span class="material-symbols-outlined text-primary text-[20px]" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
          </div>
          <div class="bg-surface-container-lowest border border-outline-variant text-on-surface p-sm md:p-md rounded-2xl rounded-tl-sm shadow-medical flex flex-col gap-xs">
            <p class="font-body-md text-body-md whitespace-pre-line">{{ msg.text }}</p>
          </div>
        </div>

        <!-- User Message -->
        <div v-if="msg.role === 'user'" class="flex gap-sm max-w-[85%] md:max-w-[70%] self-end flex-row-reverse">
          <img alt="User" class="w-10 h-10 rounded-full object-cover shrink-0 shadow-sm border border-outline-variant" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLvmNVlgEo6JzMzXSgYAYkZx07C8Ep1xQxo3mh-nJobID4-ndmfV8-Vp36OgeXx4pidIVsKDBA-zaw6hVmvXm65TU9o8_I2O-s6wlcco1ozuefc8hu3qmyfL7ViI9_I08BScOnJOtCTivtP9dnukcxrKPT3NpjUCsUOryFi7fDvE1BTgEvhB_bZNwbEfeNZr1d9Uvi3bsgVoAQl2me5PIpFr8azPyq6GAUpzQDq863Z5FqrHpZmaxfIEg1fBBvUOBWAtgSzT6CUeE"/>
          <div class="bg-tertiary text-on-tertiary p-sm md:p-md rounded-2xl rounded-tr-sm shadow-md flex flex-col gap-xs">
            <p class="font-body-md text-body-md whitespace-pre-line">{{ msg.text }}</p>
          </div>
        </div>
      </template>

      <div v-if="isSending" class="flex gap-sm max-w-[85%] md:max-w-[70%]">
        <div class="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center shrink-0 shadow-sm border border-outline-variant">
          <span class="material-symbols-outlined text-primary text-[20px]" style="font-variation-settings: 'FILL' 1;">smart_toy</span>
        </div>
        <div class="bg-surface-container-lowest border border-outline-variant text-on-surface p-sm md:p-md rounded-2xl rounded-tl-sm shadow-medical flex items-center gap-xs">
          <span class="material-symbols-outlined animate-spin text-primary text-[18px]">progress_activity</span>
          <p class="font-body-md text-body-md text-on-surface-variant">AI กำลังพิมพ์...</p>
        </div>
      </div>

      <div v-if="errorMessage" class="rounded-xl border border-error bg-error-container px-sm py-2 text-body-sm text-error">
        {{ errorMessage }}
      </div>

    </div>

    <!-- Input Area -->
    <div class="p-sm md:p-md bg-surface border-t border-outline-variant shrink-0 z-10 mb-[60px] lg:mb-0">
      <div class="max-w-3xl mx-auto flex items-end gap-sm bg-surface-container-lowest border border-outline-variant rounded-2xl p-xs shadow-sm focus-within:border-primary focus-within:ring-1 focus-within:ring-primary transition-all">
        <button class="p-sm text-on-surface-variant hover:text-primary transition-colors shrink-0">
          <span class="material-symbols-outlined">attach_file</span>
        </button>
        <textarea 
          ref="textareaRef"
          v-model="userText"
          @input="resizeTextarea"
          @keydown.enter.exact.prevent="sendMessage"
          class="w-full bg-transparent border-none focus:ring-0 resize-none max-h-32 py-sm font-body-md text-body-md text-on-surface placeholder:text-outline" 
          placeholder="อธิบายอาการของคุณหรือสอบถามคำถามทางการแพทย์..." 
          rows="1"
        ></textarea>
        <button
          class="p-sm bg-primary text-on-primary rounded-xl hover:bg-primary-container hover:text-on-primary-container transition-colors shrink-0 shadow-sm flex items-center justify-center w-12 h-12 mb-xs mr-xs disabled:opacity-60 disabled:cursor-not-allowed"
          type="button"
          :disabled="isSending || !userText.trim()"
          @click="sendMessage"
        >
          <span v-if="!isSending" class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">send</span>
          <span v-else class="material-symbols-outlined animate-spin">progress_activity</span>
        </button>
      </div>
      <div class="text-center mt-xs">
        <span class="font-label-sm text-label-sm text-outline flex items-center justify-center gap-1">
          <span class="material-symbols-outlined text-[14px]">shield_locked</span> MedBot AI อาจมีข้อผิดพลาดได้ โปรดตรวจสอบคำแนะนำทางการแพทย์ที่สำคัญเสมอ
        </span>
      </div>
    </div>
  </div>
</template>