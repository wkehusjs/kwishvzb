let handler = async (m, { ikann, args, prefix, command }) => {
  await ikann.sendMessage(m.chat, {
    react: { text: '⏳', key: m.key },
  });

  try {
    const url = args[0];
    if (!url) {
      return await ikann.sendMessage(m.chat, {
        text: `*🪷 Masukkan URL anime dari Otakudesu!*\n*Contoh: ${prefix + command} [URL OtakuDesu]*`,
      }, { quoted: m });
    }

    const res = await fetch(`https://zenzxz.dpdns.org/anime/otakudesu/detail?url=${encodeURIComponent(url)}`);
    const json = await res.json();

    if (!json?.status || !json?.result) {
      return await ikann.sendMessage(m.chat, {
        text: '*❌ Anime tidak ditemukan atau URL tidak valid!*',
        quoted: m,
      });
    }

    const {
      judul, japanese, skor, produser, tipe, status,
      total_episodes, durasi, release_date, studio,
      genre, image_url, episode_list
    } = json.result;

    let teks = `✨ *📺 Otakudesu - Detail Anime*\n`;
    teks += `*━━━━━━━━━━━━━━━━━━━━*\n`;
    teks += `🎞️ *Judul: _${judul}_*\n`;
    teks += `🈶 *Judul Jepang: _${japanese}_*\n`;
    teks += `🌟 *Skor: ${skor || 'N/A'}*\n`;
    teks += `🎙️ *Produser: ${produser}*\n`;
    teks += `🎥 *Tipe: ${tipe}*\n`;
    teks += `📶 *Status: ${status}*\n`;
    teks += `🔢 *Jumlah Episode: ${total_episodes}*\n`;
    teks += `⏳ *Durasi per Episode: ${durasi}*\n`;
    teks += `📆 *Tanggal Rilis: ${release_date}*\n`;
    teks += `🏭 *Studio Produksi: ${studio}*\n`;
    teks += `🏷️ *Genre: ${genre.map(g => `_${g}_`).join(', ')}*\n`;
    teks += `*━━━━━━━━━━━━━━━━━━━━*\n`;

    if (Array.isArray(episode_list) && episode_list.length > 0) {
      teks += `🆕 *Episode Terbaru:*\n`;
      teks += `*━━━━━━━━━━━━━━━━━━━━*\n`;
      for (const ep of episode_list) {
        teks += `🎬 *${ep.title}*\n`;
        teks += `📅 *Rilis: ${ep.date}*\n`;
        teks += `🔗 *Tonton: ${ep.episode_url}*\n`;
        teks += `*━━━━━━━━━━━━━━━━━━━━*\n`;
      }
    }

    await ikann.sendMessage(m.chat, {
      text: teks.trim(),
      contextInfo: {
        externalAdReply: {
          title: judul,
          body: '📺 Otakudesu Anime Detail',
          thumbnailUrl: `https://images.weserv.nl/?url=${encodeURIComponent(image_url.replace(/^https?:\/\//, ''))}&w=600&output=webp`,
          mediaType: 1,
          renderLargerThumbnail: true,
          sourceUrl: url
        }
      }
    }, { quoted: m });

  } catch {
    await ikann.sendMessage(m.chat, {
      text: '*⚠️ Terjadi kesalahan saat mengambil data anime.*',
      quoted: m,
    });
  } finally {
    await ikann.sendMessage(m.chat, {
      react: { text: '', key: m.key },
    });
  }
};

handler.help = ['otakudesudetail'];
handler.tags = ['search'];
handler.command = ['otakudesudetail', 'otakudetail', 'odesudetail'];

module.exports = handler;