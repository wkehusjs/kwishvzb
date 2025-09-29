let handler = async (m, { ikann, text, prefix, command }) => {
  try {
    if (!text) return m.reply(`📌 *Masukkan teks untuk berbicara dengan DuckAI!*\n\n📍 *Contoh: ${prefix + command} Siapa kamu?*`)

    let apiUrl = `https://api.siputzx.my.id/api/ai/duckai?query=${encodeURIComponent(text)}`
    let response = await fetch(apiUrl)
    if (!response.ok) return m.reply("⚠️ *Gagal mengambil respons dari DuckAI! Coba lagi nanti.*")

    let json = await response.json()
    if (!json.status || !json.response) return m.reply("🦆 *DuckAI tidak dapat merespons saat ini!*")

    await ikann.sendMessage(m.chat, {
      text: `🦆 *DuckAI:*\n\n${json.response}`,
      contextInfo: {
        externalAdReply: {
          title: "DuckAI Chat",
          body: "🤖 Chat dengan DuckAI",
          thumbnailUrl: "https://i.supa.codes/CARJ1z",
          sourceUrl: "https://instagram.com/finix_ui",
          mediaType: 1,
          renderLargerThumbnail: true
        }
      }
    }, { quoted: m })

  } catch (e) {
    console.error(e)
    m.reply("❌ *Terjadi kesalahan saat memproses permintaan DuckAI!*")
  }
}

handler.help = ["duckai"]
handler.tags = ["ai"]
handler.command = ["duckai"]

module.exports = handler