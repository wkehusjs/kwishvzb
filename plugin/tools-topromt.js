const axios = require('axios')
const FormData = require('form-data')

async function Uguu(buffer, filename) {
  const form = new FormData()
  form.append('files[]', buffer, { filename })

  const { data } = await axios.post('https://uguu.se/upload.php', form, {
    headers: form.getHeaders(),
  })

  if (data.files && data.files[0]) {
    return data.files[0].url
  } else {
    throw new Error('eror, gagal upload ke uguu, coba lagi')
  }
}

let handler = async (m, { ikann }) => {
  try {
    const q = m.quoted ? m.quoted : m
    const mime = (q.msg || q).mimetype || ''

    if (!mime.startsWith('image/')) {
      return m.reply('kirim atau replay gambar')
    }

    await m.reply('sabar')

    const media = await q.download()
    const filename = `image_${Date.now()}.jpg`
    const imageUrl = await Uguu(media, filename)

    const apiUrl = `https://zenzxz.dpdns.org/tools/toprompt?url=${encodeURIComponent(imageUrl)}`
    const { data } = await axios.get(apiUrl)

    if (!data.status) throw 'eror'

    await ikann.sendMessage(m.chat, {
      text: `hasil : \n\n${data.result}`,
    }, { quoted: m })

  } catch (err) {
    m.reply(err.message || err)
  }
}

handler.command = ['toprompt']
handler.tags = ['tools']
handler.help = ['toprompt']

module.exports = handler