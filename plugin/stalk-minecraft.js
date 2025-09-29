let handler = async (m, { ikann, args, prefix, command }) => {
  await ikann.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });

  try {
    const username = args[0];
    if (!username) return m.reply(`🍀 *Contoh penggunaan:*\n*${prefix + command} naruyaizumi*`);

    const res = await fetch(`https://zenzxz.dpdns.org/stalker/minecraft?username=${encodeURIComponent(username)}`);
    const json = await res.json();

    if (!json.status || !json.result) return m.reply('❌ *Data tidak ditemukan!*');

    const { gamertag, profilePictureUrl, gamerscore, gamesPlayed, gameHistory } = json.result;

    const rawMatch = profilePictureUrl.match(/url=(.+?)&/);
    const imageUrl = rawMatch ? decodeURIComponent(rawMatch[1]) : 'https:' + profilePictureUrl;

    let teks = `🎮 *Minecraft Stalker*\n\n`;
    teks += `👤 *Gamertag: ${gamertag}*\n`;
    teks += `⭐ *Gamerscore: ${gamerscore}*\n`;
    teks += `🕹️ *Total Game Dimainkan: ${gamesPlayed}*\n\n`;

    if (Array.isArray(gameHistory) && gameHistory.length > 0) {
      teks += `📚 *Riwayat Permainan Terakhir:*\n`;

      for (let i = 0; i < gameHistory.length; i++) {
        const game = gameHistory[i];
        teks += `\n${i + 1}. 🎮 *${game.name}*\n`;
        teks += `   ├ 🕒 *Terakhir Dimainkan: ${game.lastPlayed}*\n`;
        teks += `   ├ 🏅 *Skor Tercapai: ${game.gamerscore}*\n`;
        teks += `   └ 🧩 *Pencapaian: ${game.achievements}*\n`;
      }
    }

    await ikann.sendMessage(m.chat, {
      image: { url: imageUrl },
      caption: teks
    }, { quoted: m });

  } catch (e) {
    await ikann.sendMessage(m.chat, {
      text: typeof e === 'string' ? e : '❌ Terjadi kesalahan saat mengambil data.',
      quoted: m
    });
  } finally {
    await ikann.sendMessage(m.chat, { react: { text: '', key: m.key } });
  }
};

handler.help = ['mcstalk'];
handler.tags = ['tool'];
handler.command = ['mcstalk'];

module.exports = handler;