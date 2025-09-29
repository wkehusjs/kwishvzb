let handler = async (m, { ikann, text, prefix, command }) => {
  try {
    if (!text) return m.reply(`📌 *Masukkan teks untuk berbicara dengan DeepSeek!*\n\n📍 *Contoh:* ${prefix + command} Halo apa kabar?`)
    
    // Encode teks untuk URL
    let apiUrl = `https://api.siputzx.my.id/api/ai/deepseek-llm-67b-chat?content=${encodeURIComponent(text)}`
    
    // Tambahkan header User-Agent
    let response = await fetch(apiUrl, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.102 Safari/537.36' }
    })
    
    if (!response.ok) throw new Error(`⚠️ *Gagal mengambil respons (${response.status})*`)
    
    let json = await response.json()
    if (!json?.status || !json.data) throw new Error("🤖 *Respon tidak valid dari server*")
    
    // Potong teks jika terlalu panjang (max 4000 karakter)
    const responseText = json.data.length > 4000 ? json.data.substring(0, 4000) + '...' : json.data
    
    await ikann.sendMessage(m.chat, {
      text: `🔍 *DeepSeek AI:*\n\n${responseText}`,
      contextInfo: {
        externalAdReply: {
          title: "DeepSeek AI",
          body: "🤖 Chat dengan DeepSeek",
          thumbnailUrl: "https://files.catbox.moe/ws0t7d.jpg",
          sourceUrl: "https://instagram.com/finix_ui",
          mediaType: 1,
          renderLargerThumbnail: true
        }
      }
    }, { quoted: m })
    
  } catch (e) {
    console.error(e)
    m.reply(`❌ *Terjadi error:* ${e.message || 'Gagal memproses permintaan'}`)
  }
}

handler.help = ["deepseek"]
handler.tags = ["ai"]
handler.command = ["deepseek"]

module.exports = handler