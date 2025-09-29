const APIKEY = `AIzaSyC01Fb7od3nOIoCCjsFN7J8DD5c34MPrNg`
const PROMPT = 'Using the nano-banana model, a commercial 1/7 scale figurine of the character in the picture was created, depicting a realistic style and a realistic environment. The figurine is placed on a computer desk with a round transparent acrylic base. There is no text on the base. The computer screen shows the Zbrush modeling process of the figurine. Next to the computer screen is a BANDAI-style toy box with the original painting printed on it.'

const handler = async (m, { ikann, args, prefix, command }) => {
  try {

    const { GoogleGenAI } = await import('@google' + '/genai');

    const mime = m.quoted?.mimetype || ''
    if (!/image/.test(mime)) {

      return m.reply(`Reply gambar dengan caption ${prefix + command}`)
    }

    await ikann.sendMessage(m.chat, { text: '⏳ Processing Image to Figure...' });

    const imageBuffer = await m.quoted.download()
    if (!imageBuffer) return m.reply('❌ error ketika mengunduh gambar',);

    const ai = new GoogleGenAI({ apiKey: APIKEY })
    const base64Image = imageBuffer.toString('base64')

    const contents = [
      { text: PROMPT },
      {
        inlineData: {
          mimeType: mime,
          data: base64Image
        }
      }
    ]

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image-preview',
      contents
    })

    const parts = response?.candidates?.[0]?.content?.parts || []

    for (const part of parts) {
      if (part.inlineData?.data) {
        const buffer = Buffer.from(part.inlineData.data, 'base64')
        // [MODIFIKASI] Mengirim gambar hasil dengan quoted fkontak
        await ikann.sendMessage(m.chat, { image: buffer})
      }
    }
  } catch (e) {
    ikann.reply(m.chat, `❗Error kak : ${e.message}`, m, { quoted: fkontak })
  }
}

handler.help = ['tofigure']
handler.tags = ['ai']
handler.command = ['tofigure']

module.exports = handler;