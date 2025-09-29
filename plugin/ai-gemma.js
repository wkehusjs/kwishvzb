let handler = async (m, { ikann, text, prefix, command }) => {
try {
if (!text) return m.reply(`📌 *Masukkan teks untuk berbicara dengan Gemma AI!*\n\n📍 *Contoh:*\n${prefix + command} Hai!`)

let apiUrl = `https://api.siputzx.my.id/api/ai/gemma?prompt=You%20are%20an%20assistant%20that%20always%20responds%20in%20Indonesian%20with%20a%20friendly%20and%20informal%20tone&message=${encodeURIComponent(text)}`
let response = await fetch(apiUrl)
if (!response.ok) throw new Error("⚠️ *Gagal mengambil respons dari Gemma AI! Coba lagi nanti.*")

let json = await response.json()
if (!json.status || !json.data) throw new Error("💎 *Gemma AI tidak dapat merespons saat ini!*")

await ikann.sendMessage(m.chat, {
text: `💎 *Gemma AI:*\n\n${json.data}`,
contextInfo: {
externalAdReply: {
title: "Gemma AI Chat",
body: "🤖 Chat dengan Gemma AI",
thumbnailUrl: "https://i.supa.codes/fFn6_A",
sourceUrl: "https://instagram.com/finix_ui",
mediaType: 1,
renderLargerThumbnail: true
}
}
}, { quoted: m })
} catch (error) {
m.reply(error.message)
}
}

handler.help = ['gemma'];
handler.tags = ['ai'];
handler.command = ['gemma'];

module.exports = handler;