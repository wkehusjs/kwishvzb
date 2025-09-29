const fetch = require('node-fetch')

let handler = async (m, { text, command }) => {
  if (!text) return m.reply(`Contoh:\n.${command} what is artificial intelligence?`)

  try {
    const api = `https://zelapioffciall.vercel.app/ai/quantum?text=${encodeURIComponent(text)}`
    const res = await fetch(api)
    if (!res.ok) throw await res.text()
    
    const json = await res.json()
    if (!json.result) return m.reply('❌ Gagal mendapatkan respon dari AI.')

    m.reply(json.result)
  } catch (e) {
    console.error('[QUANTUM AI ERROR]', e)
    m.reply('❌ Terjadi kesalahan saat mengambil respon dari Quantum AI.')
  }
}

handler.help = ['quantum <pertanyaan>']
handler.tags = ['ai']
handler.command = ['quantum']

module.exports = handler