interface GeminiTextPart {
  text: string
}

interface GeminiContent {
  role: 'user' | 'model'
  parts: GeminiTextPart[]
}

interface GeminiGenerateResponse {
  candidates?: Array<{
    content?: {
      parts?: GeminiTextPart[]
    }
  }>
}

interface ChatMessage {
  role: 'user' | 'ai'
  text: string
}

interface ConsultRequestBody {
  message?: string
  history?: ChatMessage[]
}

interface FetchLikeError {
  response?: {
    status?: number
    _data?: {
      error?: {
        message?: string
      }
    }
  }
  data?: {
    error?: {
      message?: string
    }
  }
}

function toGeminiHistory(history: ChatMessage[]): GeminiContent[] {
  return history
    .filter((item) => typeof item.text === 'string' && item.text.trim().length > 0)
    .slice(-20)
    .map((item) => ({
      role: item.role === 'ai' ? 'model' : 'user',
      parts: [{ text: item.text.trim() }],
    }))
}

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig(event)
  const apiKey = config.geminiApiKey
  const configuredModel = config.geminiModel || 'gemini-2.5-flash'

  if (!apiKey) {
    throw createError({
      statusCode: 500,
      statusMessage: 'GEMINI_API_KEY is not configured',
    })
  }

  const body = await readBody<ConsultRequestBody>(event)
  const message = body?.message?.trim()

  if (!message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Message is required',
    })
  }

  const prompt = [
    'คุณคือ MedBot AI ผู้ช่วยด้านข้อมูลสุขภาพเบื้องต้น',
    'ตอบเป็นภาษาไทย อ่านง่าย สุภาพ กระชับ และไม่วินิจฉัยโรคแบบยืนยัน',
    'ให้คำแนะนำทั่วไปและเตือนให้พบแพทย์เมื่อมีอาการรุนแรงหรือเร่งด่วน',
    `คำถามของผู้ใช้: ${message}`,
  ].join('\n')

  const modelCandidates = [
    configuredModel,
    'gemini-2.5-flash',
    'gemini-2.5-flash-lite',
    'gemini-2.5-pro',
    'gemini-2.0-flash',
    'gemini-2.0-flash-lite',
    'gemini-1.5-flash-latest',
    'gemini-1.5-flash',
  ].filter((value, index, arr) => Boolean(value) && arr.indexOf(value) === index)

  let response: GeminiGenerateResponse | null = null
  let lastErrorMessage = ''

  for (const model of modelCandidates) {
    try {
      response = await $fetch<GeminiGenerateResponse>(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`,
        {
          method: 'POST',
          body: {
            contents: [
              ...toGeminiHistory(body?.history || []),
              {
                role: 'user',
                parts: [{ text: prompt }],
              },
            ],
          },
        },
      )

      break
    } catch (error: unknown) {
      const fetchError = error as FetchLikeError
      const status = fetchError.response?.status
      lastErrorMessage =
        fetchError.response?._data?.error?.message ||
        fetchError.data?.error?.message ||
        (error instanceof Error ? error.message : 'Unknown Gemini API error')

      // Continue trying other model IDs when model is unavailable.
      if (status === 404) {
        continue
      }

      throw createError({
        statusCode: 502,
        statusMessage: lastErrorMessage,
      })
    }
  }

  if (!response) {
    throw createError({
      statusCode: 502,
      statusMessage: lastErrorMessage || 'No available Gemini model could be used',
    })
  }

  const reply = response?.candidates?.[0]?.content?.parts?.map((part) => part.text).join('\n').trim()

  if (!reply) {
    throw createError({
      statusCode: 502,
      statusMessage: 'Gemini returned an empty response',
    })
  }

  return {
    reply,
  }
})
