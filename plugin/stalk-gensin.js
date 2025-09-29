let handler = async (m, { ikann, args, prefix, command }) => {
  await ikann.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });

  try {
    const uid = args[0];
    if (!uid) return m.reply(`🌌 *Contoh penggunaan:*\n*${prefix + command} 800000123*`);

    const res = await fetch(`https://zenzxz.dpdns.org/stalker/genshin?uid=${encodeURIComponent(uid)}`);
    const json = await res.json();

    if (!json.status || !json.result) return m.reply('❌ *Data tidak ditemukan atau UID salah!*');

    const { username, avatar, adventureRank, worldLevel, signature, totalAchievements, spiralAbyss } = json.result;

    let teks = `✨ *Genshin Impact Stalker*\n\n`;
    teks += `👤 *Username: ${username}*\n`;
    teks += `🎮 *Adventure Rank: ${adventureRank}*\n`;
    teks += `🌍 *World Level: ${worldLevel}*\n`;
    teks += `🖋️ *Signature: ${signature || '—'}*\n`;
    teks += `🏆 *Total Achievement: ${totalAchievements}*\n`;
    teks += `🌀 *Spiral Abyss: ${spiralAbyss || '—'}*\n`;

    await ikann.sendMessage(m.chat, {
      image: { url: avatar },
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

handler.help = ['genshinstalk'];
handler.tags = ['stalk'];
handler.command = ['genshinstalk', 'stalkgenshin'];

module.exports = handler;