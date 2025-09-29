const axios = require('axios')
const FormData = require('form-data')
const crypto = require('crypto')

const uploadToCatbox = async (buffer, filename) => {
  const form = new FormData()
  form.append('reqtype', 'fileupload')
  form.append('fileToUpload', buffer, filename)

  const res = await axios.post('https://catbox.moe/user/api.php', form, {
    headers: form.getHeaders(),
  })

  if (res.data.startsWith('http')) return res.data
  throw new Error('Upload ke Catbox gagal')
}

const ghibliAI = async imageUrl => {
  const sessionId = crypto.randomUUID().replace(/-/g, '')
  const payload = {
    imageUrl,
    sessionId,
    prompt: "Please convert this image into Studio Ghibli art style with the Ghibli AI generator.",
    timestamp: Date.now().toString()
  }
  const { data: { taskId } } = await axios.post("https://ghibliai.ai/api/transform-stream", payload)
  while (true) {
    const { data } = await axios.get(`https://ghibliai.ai/api/transform-stream?taskId=${taskId}`)
    if (data.status === 'success') return data.result || data.imageUrl
    if (data.status === 'error') throw new Error(data.error || "Proses gagal")
    await new Promise(r => setTimeout(r, 2000))
  }
}

const handler = async (m, { ikann, args }) => {
  try {
    let imageUrl
    if (args[0]) {
      if (!/^https?:\/\/.+\.(jpg|jpeg|png|gif|webp)$/i.test(args[0])) return m.reply("Link tidak valid")
      imageUrl = args[0]
    } else {
      const q = m.quoted || m
      const mime = (q.msg || q).mimetype || ''
      if (!mime.startsWith('image/')) return m.reply("Kirim gambar atau URL gambar terlebih dahulu")
      const media = await q.download()
      imageUrl = await uploadToCatbox(media, `ghibli.${mime.split('/')[1]}`)
    }

    await m.reply("Tunggu 1-4 menit ya...")
    const result = await ghibliAI(imageUrl)
    if (result?.startsWith('http')) {
      await ikann.sendMessage(m.chat, { image: { url: result }, caption: "✅ Selesai!" }, { quoted: m })
    } else {
      await m.reply("Gagal memproses gambar.")
    }
  } catch (e) {
    console.error(e)
    m.reply("Terjadi kesalahan: " + e.message)
  }
}

handler.help = ['ghibli']
handler.command = ['ghibli', 'toghibli']
handler.tags = ['ai']
module.exports = handler