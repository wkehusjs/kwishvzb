const fetch = require('node-fetch')

const handler = async (m, {
    ikann,
    text
}) => {
    const isi = text || m.quoted?.text
    if (!isi) return m.reply('Send/Reply Teksnya')

    const res = await fetch(`https://www.apis-anomaki.zone.id/ai/ai-detectortext?text=${encodeURIComponent(isi)}`)
    const json = await res.json()
    if (!json?.status || !json?.result?.success) return ikann.reply(m.chat, 'Gagal mendeteksi teks.', m)

    const hasil = json.result.data
    const desk = hasil.explanation

    const trs = await fetch(`https://www.apis-anomaki.zone.id/tools/translate?word=${encodeURIComponent(desk)}&to=id&from=en`)
    const tjson = await trs.json()
    const translated = tjson?.result?.translated || explanation

    const teks = `- *Deteksi Teks AI*\n\n*Persentase AI:* ${hasil.persentase}\n\n- *Penjelasan:*\n${translated}`
    m.reply(teks)
}

handler.help = ['deteksi']
handler.tags = ['ai']
handler.command = ['deteksi']
module.exports = handler;