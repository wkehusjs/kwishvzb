const axios = require('axios');

let handler = async (m, { ikann, text }) => {
  if (!text) return m.reply('📌 *Contoh:* .ytmp3 https://youtu.be/dQw4w9WgXcQ');

  try {
    let apiUrl = `https://api.zenzxz.my.id/downloader/ytmp3?url=${encodeURIComponent(text)}`;

    const { data } = await axios.get(apiUrl);

    if (!data.status || !data.download_url) {
      return m.reply('❌ Gagal mengambil data dari API.');
    }

    let caption = `
🎵 *Title:* ${data.title}
🎞️ *Duration:* ${data.duration} detik
⚙️ *Type:* ${data.type}
📽️ *Quality:* ${data.format}
`.trim();

    await ikann.sendMessage(m.chat, {
      image: { url: data.thumbnail },
      caption: caption
    }, { quoted: m });

    await ikann.sendMessage(m.chat, {
      audio: { url: data.download_url },
      mimetype: 'audio/mpeg',
      fileName: `${data.title}.mp3`
    }, { quoted: m });

  } catch (e) {
    console.error(e);
    m.reply('⚠️ Terjadi kesalahan saat mengambil audio.');
  }
};

handler.command = ['ytmp3'];
handler.help = ['ytmp3 <url>'];
handler.tags = ['downloader'];

module.exports = handler;