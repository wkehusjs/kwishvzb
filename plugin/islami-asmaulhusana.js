const axios = require('axios')

let handler = async (m, { text, command, prefix }) => {
  try {
    if (!text) return m.reply(`📖 *Contoh:* ${prefix + command} 1`)

    let url = global.API('zenz', '/islam/asmaulhusna', { id: text })
    let res = await axios.get(url)
    let data = res.data

    if (!data.status || !data.asmaulhusna) {
      return m.reply('❌ Data tidak ditemukan.')
    }

    let caption = `🕋 *Asmaul Husna ke-${data.asmaulhusna.id}*\n`
    caption += `🇸🇦 Arab: ${data.asmaulhusna.arab}\n`
    caption += `🔠 Latin: ${data.asmaulhusna.latin}\n`
    caption += `📄 Arti: ${data.asmaulhusna.indo}`

    m.reply(caption)
  } catch (e) {
    console.error(e)
    m.reply('❌ Terjadi kesalahan saat mengambil data Asmaul Husna.')
  }
}

handler.help = ['asmaulhusna <id>']
handler.tags = ['islam']
handler.command = ['asmaulhusna']

module.exports = handler
