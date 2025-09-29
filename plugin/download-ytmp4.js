const axios = require('axios');

let handler = async (m, { ikann, text }) => {
  if (!text) return m.reply('📌 *Contoh:* .ytmp4 https://youtu.be/dQw4w9WgXcQ');

  try {
    let apiUrl = `https://api.zenzxz.my.id/downloader/ytmp4?url=${encodeURIComponent(text)}`;

    const { data } = await axios.get(apiUrl);

    if (!data.status || !data.download_url) {
      return m.reply('❌ Gagal mengambil data dari API.');
    }

    let caption = `
🎥 *Title:* ${data.title}
🎞️ *Duration:* ${data.duration} detik
⚙️ *Type:* ${data.type}
📽️ *Quality:* ${data.format}
`.trim();

    await ikann.sendMessage(m.chat, {
      video: { url: data.download_url },
      caption: caption
    }, { quoted: m });

  } catch (e) {
    console.error(e);
    m.reply('⚠️ Terjadi kesalahan saat mengambil video.');
  }
};

handler.command = ['ytmp4'];
handler.help = ['ytmp4 <url>'];
handler.tags = ['downloader'];

module.exports = handler;
