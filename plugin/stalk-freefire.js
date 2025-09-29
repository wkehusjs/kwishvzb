const axios = require('axios');

async function ffstalk(id, region) {
  try {
    const response = await axios.get(`https://api.fasturl.link/stalk/freefire?uid=${id}&region=${region}&media=true`);
    return response.data.result;
  } catch (err) {
    console.error(err);
    throw new Error(`FFStalk Error: ${err.message}`); // Re-throw the error to be caught in the main handler
  }
}

let handler = async (m, { args, text, ikann, prefix, command }) => {
  if (!text) return m.reply(`*❌ Contoh:* ${prefix}${command} <id>, <region>`);

  try {
    const pp = args.join(" ")
    const id = pp.split(", ")[0];
    const region = pp.split(", ")[1];

    if (!id || !region) {
      return m.reply("❌ ID dan Region harus diisi dengan benar. Contoh: .ffstalk 123456789, ID");
    }

    let data = await ffstalk(id, region);
    let user = data.accountInfo;
    let guild = data.guildInfo;
    let pet = data.petInfo;
    
    if (!user || !guild || !pet) {
        return m.reply("❌ Data tidak ditemukan. Pastikan ID dan Region benar.");
    }

    let vgg = `👤 Account Info:
Nama: ${user.name}
Id: ${user.userId}
Booyah Pass: ${user.bpBadges}
Create Account: ${user.createTimeDate}
Like: ${user.likes}
Level: ${user.level}
Last Login: ${user.lastLoginDate}

👥 Guild Info:
Nama: ${guild.name}
Level: ${guild.level}
Id: ${guild.id}
Member: ${guild.memberCount}

🐱 Pet Info:
Nama: ${pet.name}
Level: ${pet.level}
`;

    ikann.sendMessage(m.chat, {
      image: { url: data.mediaAssets.bannerImageUrl },
      caption: vgg
    }, { quoted: m });

  } catch (error) {
    console.error('Request Error:', error);
    return m.reply(`❌ *Gagal Mengirim Request*

Error: ${error.message}`);
  }
};

handler.help = ['ffstalk <id>, <region>'];
handler.tags = ['stalk'];
handler.command = ['ffstalk', 'stalkff'];

module.exports = handler;