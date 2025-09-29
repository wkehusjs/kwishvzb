const axios = require('axios')

async function uploadAudio(mp3Url) {
  try {
    const audioRes = await axios.get(mp3Url, { responseType: 'arraybuffer' })

    const boundary = '----WebKitFormBoundary' + Math.random().toString(16).slice(2)

    const multipartBody = Buffer.concat([
      Buffer.from(`--${boundary}\r\n`),
      Buffer.from(`Content-Disposition: form-data; name="fileName"; filename="audio.mp3"\r\n`),
      Buffer.from(`Content-Type: audio/mpeg\r\n\r\n`),
      Buffer.from(audioRes.data),
      Buffer.from(`\r\n--${boundary}--\r\n`)
    ])

    const res = await axios.post('https://aivocalremover.com/api/v2/FileUpload', multipartBody, {
      headers: {
        'Content-Type': `multipart/form-data; boundary=${boundary}`,
        'Content-Length': multipartBody.length,
        'User-Agent': 'Mozilla/5.0',
        'X-Requested-With': 'XMLHttpRequest'
      }
    })

    const { data } = res
    if (data?.error) throw new Error(data.message)

    return {
      key: data.key,
      file_name: data.file_name
    }
  } catch (err) {
    throw new Error('Upload gagal: ' + err.message)
  }
}

async function processAudio(file_name, key) {
  const params = new URLSearchParams({
    file_name,
    action: 'watermark_video',
    key,
    web: 'web'
  })

  try {
    const res = await axios.post('https://aivocalremover.com/api/v2/ProcessFile', params.toString(), {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
        'User-Agent': 'Mozilla/5.0',
        'X-Requested-With': 'XMLHttpRequest'
      }
    })

    const { data } = res
    if (data?.error) throw new Error(data.message)

    return {
      vocal: data.vocal_path,
      instrumental: data.instrumental_path
    }
  } catch (err) {
    throw new Error('Proses gagal: ' + err.message)
  }
}

let handler = async (m, { ikann, text, args }) => {
  const quoted = m.quoted ? m.quoted : m
  const mime = quoted.mimetype || quoted.msg?.mimetype || ''

  if (!/audio|mp3/.test(mime)) return m.reply('Reply audio mp3-nya ya kak.')
  const buffer = await quoted.download()

  try {
    const { key, file_name } = await uploadAudio('data:audio/mp3;base64,' + buffer.toString('base64'))
    const { vocal, instrumental } = await processAudio(file_name, key)

    await ikann.sendMessage(m.chat, { audio: { url: instrumental }, mimetype: 'audio/mpeg' }, { quoted: m })
    await ikann.sendMessage(m.chat, { audio: { url: vocal }, mimetype: 'audio/mpeg' }, { quoted: m })
  } catch (err) {
    m.reply('Gagal memproses audio: ' + err.message)
  }
}

handler.help = ['vocalremover']
handler.tags = ['tools']
handler.command = ['vocalremover']

module.exports = handler
