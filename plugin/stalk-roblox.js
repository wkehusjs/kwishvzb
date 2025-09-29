const axios = require('axios');

const handler = async (m, { text, command, prefix, ikann }) => {
  if (!text) return m.reply(`📛 Contoh penggunaan:\n${prefix + command} belumbernoda`);

  try {
    const url = global.API('zenz', '/stalker/roblox', { username: text });
    const { data } = await axios.get(url);
    const res = data.data;

    let caption = `🎮 *ROBLOX USER STALK*\n\n`;
    caption += `📛 *Username:* ${res.account.username}\n`;
    caption += `🆙 *Display Name:* ${res.account.displayName}\n`;
    caption += `📄 *Deskripsi:* ${res.account.description || "-"}\n`;
    caption += `📅 *Dibuat:* ${res.account.created}\n`;
    caption += `✅ *Verified Badge:* ${res.account.hasVerifiedBadge ? "✔️" : "❌"}\n`;
    caption += `📵 *Banned:* ${res.account.isBanned ? "✅" : "❌"}\n\n`;

    caption += `🌐 *Status:* ${res.presence.isOnline ? "🟢 Online" : "🔴 Offline"}\n`;
    caption += `🕹️ *Aktif Terakhir:* ${res.presence.lastOnline}\n`;
    caption += `🎮 *Game Baru-baru Ini:* ${res.presence.recentGame}\n\n`;

    caption += `👥 *Teman:* ${res.stats.friendCount}\n`;
    caption += `👣 *Followers:* ${res.stats.followers}\n`;
    caption += `➡️ *Following:* ${res.stats.following}\n\n`;

    if (res.badges && res.badges.length > 0) {
      caption += `🏅 *Badge (Top 5):*\n`;
      for (let i = 0; i < Math.min(5, res.badges.length); i++) {
        const badge = res.badges[i];
        caption += `- ${badge.name}${badge.description ? `: ${badge.description}` : ""}\n`;
      }
    }

    if (res.friendList && res.friendList.length > 0) {
      caption += `\n👫 *Teman (Top 5):*\n`;
      for (let i = 0; i < Math.min(5, res.friendList.length); i++) {
        const f = res.friendList[i];
        caption += `- ${f.displayName} (@${f.name})\n`;
      }
    }

    await ikann.sendMessage(m.chat, {
      image: { url: res.account.profilePicture },
      caption
    }, { quoted: m });

  } catch (e) {
    console.error(e);
    m.reply("❌ Gagal mengambil data. Username mungkin tidak ditemukan atau API error.");
  }
};

handler.command = ['roblox', 'rbx'];
handler.tags = ['stalker'];
handler.help = ['roblox <username>'];

module.exports = handler;
