const axios = require("axios");
const { CookieJar } = require("tough-cookie");

function formatNumber(num) {
  return num.toLocaleString("en-US");
}

function toRupiah(usd, rate = 16000) {
  return "Rp " + formatNumber(Math.round(usd * rate));
}

async function tiktokMonet(username) {
  if (typeof username !== "string") {
    throw new Error("Username harus berupa string.");
  }

  // Import modul ESM secara dinamis
  const { wrapper } = await import('axios-cookiejar-support');
  
  const jar = new CookieJar();
  const client = wrapper(axios.create({ jar, withCredentials: true }));

  // Akses halaman awal (biasanya untuk ambil cookie/session)
  await client.get("https://tikcalculator.com/");
  
  // Ambil data kalkulasi
  const { data } = await client.get(`https://tikcalculator.com/result?username=${username}`);

  if (!data || !data.username) throw new Error('Data tidak ditemukan atau format berubah.');

  const result = {
    status: data.status,
    id: data.user_id,
    username: data.username,
    fullname: data.fullname,
    verified: data.verified ? "✅ Verified" : "❌ Not Verified",
    avatar: data.avatar,
    bio: data.bio,
    followers: formatNumber(data.followers),
    totalLikes: formatNumber(data.hearts),
    totalVideos: formatNumber(data.videos),
    estimatedEarningsUSD: `$${formatNumber(data.earnings.toFixed(2))}`,
    estimatedEarningsIDR: toRupiah(data.earnings)
  };

  return result;
}

let handler = async (m, { text, command, prefix }) => {
  if (!text) return m.reply(`Contoh: ${prefix + command} vilmeijuga`);

  try {
    const data = await tiktokMonet(text);

    let caption = `💰 *TIKTOK MONETISASI*\n\n`;
    caption += `👤 *Username:* @${data.username}\n`;
    caption += `📛 *Nama:* ${data.fullname}\n`;
    caption += `✅ *Verifikasi:* ${data.verified}\n`;
    caption += `📌 *Bio:* ${data.bio || '-'}\n\n`;
    caption += `👥 *Followers:* ${data.followers}\n`;
    caption += `❤️ *Total Likes:* ${data.totalLikes}\n`;
    caption += `🎬 *Total Video:* ${data.totalVideos}\n\n`;
    caption += `💵 *Estimasi Pendapatan:*\n• USD: ${data.estimatedEarningsUSD}\n• IDR: ${data.estimatedEarningsIDR}\n`;

    await m.reply(caption);
  } catch (e) {
    console.error(e);
    m.reply('❌ Gagal mengambil data. Username mungkin salah, website down, atau format response berubah.');
  }
};

handler.help = ['tiktokmonet <username>'];
handler.tags = ['tools'];
handler.command = ['tiktokmonet', 'ttmonet'];

module.exports = handler;
