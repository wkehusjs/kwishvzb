const { pakustadz } = require('@ikanngeming/blubub');

let handler = async (m, { args, ikann }) => {
if (!args[0]) {
return m.reply('*❌ Mohon isi request fitur!*\n*Contoh:* .req Fitur download video TikTok');
}

try {
const text = args.join(' ');
let hasil = await pakustadz(text)
ikann.sendMessage(m.chat, {
image: { url: hasil },
caption: '👋 Halo Pak Ustadz…'
},
{ quoted: m }
)

} catch (error) {
console.error('Request Error:', error);
return m.reply(`*❌ Gagal Mengirim Request*\n` +
`Error: ${error.message}\n\n` +
`Coba lagi nanti atau hubungi developer langsung.`);
}
};

handler.help = ['pakustad'];
handler.tags = ['tool'];
handler.command = ['pakustad'];

module.exports = handler;