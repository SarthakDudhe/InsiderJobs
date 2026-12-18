import 'dotenv/config'

export const groqModel = process.env.GROQ_MODEL?.trim() || 'openai/gpt-oss-20b'
