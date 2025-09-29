let handler = async (m, { ikann, text, prefix, command }) => {
if (!text) return m.reply(`⚠️ *Masukkan teks untuk menghasilkan gambar!*\n\n*Contoh: ${prefix + command} buatkan gambar ayam*`)
try {
let apiUrl = `https://api.nekorinn.my.id/ai-img/ai4chat?text=${text}&ratio=1%3A1`
let response = await fetch(apiUrl)
if (!response.ok) return m.reply('⚠️ *Terjadi kesalahan dalam memproses gambar. Coba lagi nanti!*')
let imgBuffer = await response.arrayBuffer()
await ikann.sendMessage(m.chat, { 
image: Buffer.from(imgBuffer), 
caption: `✨ *AI Image Generated:*\n\n📜 *Prompt:* ${text}`, 
contextInfo: { 
externalAdReply: { 
showAdAttribution: true, 
mediaType: 1, 
title: "OpenAI Image Generator", 
body: "Gambar dibuat oleh AI OpenAI", 
thumbnailUrl: "https://files.catbox.moe/06nyas.jpg", 
renderLargerThumbnail: true, 
sourceUrl: "https://instagram.com/finix_ui",
} 
} 
}, { quoted: m })
} catch (e) {
console.error(e)
m.reply(`❌ *Terjadi Kesalahan Teknis!*\n⚠️ *Detail:* ${e.message}`)
}
}

handler.help = ['image']
handler.tags = ['ai']
handler.command = ['aimg']

module.exports = handler