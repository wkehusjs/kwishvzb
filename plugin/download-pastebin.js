const axios = require('axios');

let handler = async (m, { text, ikann, command }) => {
  if (!text || !text.includes('pastebin.com')) {
    return m.reply(`🚫 Kirim link pastebin!\nContoh: *.${command} https://pastebin.com/abcd123*`);
  }

  try {
    const apiUrl = `https://berak.vercel.app/download/pastebin?url=${encodeURIComponent(text)}`;
    const { data } = await axios.get(apiUrl);

    if (!data?.status || !data?.result) throw new Error('Gagal ambil dari Pastebin');

    await ikann.sendMessage(m.chat, {
      text: data.result
    }, { quoted: m });

  } catch (err) {
    console.error(err);
    m.reply(`❌ Gagal membuat file: ${err.message}`);
  }
};

handler.help = ['pastebin <url>'];
handler.tags = ['tools'];
handler.command = ['pastebin'];

module.exports = handler;