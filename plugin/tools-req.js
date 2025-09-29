const { nglgen } = require('@ikanngeming/blubub');

let handler = async (m, { args, ikann }) => {
if (!args[0]) {
return m.reply('*❌ Mohon isi request fitur!*\n*Contoh:* .req Fitur download video TikTok');
}

try {
const text = args.join(' ');
const formattedText = `*📝 Request Fitur Baru*\n\n` +
`*💡 Permintaan:* ${text}\n` +
`*👤 Dari:* @${m.sender.split('@')[0]}\n` +
`*📅 Tanggal:* ${new Date().toLocaleString()}\n\n` +
`*IkannNew*`;

let ngl = await nglgen('Request Feature', text)

const sendidch = [
'120363419495456788@newsletter',
'120363401697002820@newsletter',
'120363355241958923@newsletter'
];

for (const jid of sendidch) {
try {
await ikann.sendMessage(jid, {
image: { url: ngl },
caption: formattedText,
mentions: [m.sender]
});
} catch (err) {
console.error(`❌ Gagal kirim ke ${jid}:`, err);
throw new Error('Gagal mengirim ke developer');
}
}

return m.reply(`*✨ Request Terkirim!*\n\n` +
`Permintaan fitur *"${text}"* sudah dikirim ke developer.\n` +
`Semoga bisa segera diwujudkan ya! 🤞\n\n` +
`_Terima kasih atas kontribusinya!_`);

} catch (error) {
console.error('Request Error:', error);
return m.reply(`*❌ Gagal Mengirim Request*\n` +
`Error: ${error.message}\n\n` +
`Coba lagi nanti atau hubungi developer langsung.`);
}
};

handler.help = ['req'];
handler.tags = ['tool'];
handler.command = ['req'];

module.exports = handler;