// server/api/contact.ts
export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  // Валидация
  if (!body.name || !body.email || !body.message) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Все поля обязательны'
    })
  }

  // Здесь логика отправки email (через nodemailer, resend и т.д.)
  console.log('Новое сообщение:', body)

  return { success: true }
})