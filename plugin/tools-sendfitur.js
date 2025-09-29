let handler = async (m, { text, ikann }) => {
  if (!text) return m.reply('*❌ Contoh:* .sendcode <kode JavaScript> | <type>')

  try {
    // Pisah dengan tanda "|", bukan koma
    const [rawCode, rawType] = text.split('|')
    const code = rawCode?.trim()
    const type = rawType?.trim() || 'undefined'

    if (!code) return m.reply('❌ Harap kirim kode yang valid.')

    const formattedText = `/* Sumber: https://whatsapp.com/channel/0029Vb6BnbsB4hdNFnu4gv3d
Type: ${type}
© Made in chines */

${code}`

    const sendidch = [
      '120363419495456788@newsletter',
      '120363401697002820@newsletter',
      '120363355241958923@newsletter'
    ]

    for (const jid of sendidch) {
      try {
        await ikann.sendMessage(jid, {
          text: formattedText,
          mentions: [m.sender]
        })
      } catch (err) {
        console.error(`❌ Gagal kirim ke ${jid}:`, err)
      }
    }

    return m.reply(`✅ Kode berhasil dikirim ke channel developer.`)

  } catch (error) {
    console.error('Request Error:', error)
    return m.reply(`❌ *Gagal Mengirim Request*\n\nError: ${error.message}`)
  }
}

handler.help = ['sendcode']
handler.tags = ['tool']
handler.command = ['sendcode']

module.exports = handler