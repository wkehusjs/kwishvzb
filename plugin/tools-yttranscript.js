let handler = async (m, { args }) => {
  try {
    if (!args[0]) return m.reply('Masukkan Link video YouTube-nya')

    let res = await fetch('https://kome.ai/api/transcript', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Origin': 'https://kome.ai',
        'Referer': 'https://kome.ai/tools/youtube-transcript-generator',
        'User-Agent': 'Mozilla/5.0',
        'Accept': 'application/json, text/plain, */*'
      },
      body: JSON.stringify({
        video_id: args[0],
        format: true
      })
    })

    let data = await res.json()


    m.reply(`${data.transcript}`)
  } catch (e) {
    m.reply(e.message)
  }
}

handler.help = ['yttranscript']
handler.command = ['yttranscript']
handler.tags = ['tools']

module.exports = handler;