const fetch = require('node-fetch');
const FormData = require('form-data');

const qr = {
  readFromBuffer: async (imageBuffer) => {
    if (!Buffer.isBuffer(imageBuffer)) throw new Error('Invalid buffer input');
    const file = new FormData();
    file.append('file', imageBuffer, { filename: 'file' });

    const headers = file.getHeaders();

    const response = await fetch('http://api.qrserver.com/v1/read-qr-code/', {
      method: 'POST',
      body: file,
      headers
    });

    if (!response.ok) throw new Error(`${response.statusText} ${response.status}\n${await response.text()}`);

    const json = await response.json();
    const data = json?.[0]?.symbol?.[0]?.data;
    if (!data) throw new Error(`Request OK tapi hasil anomali. JSON:\n${JSON.stringify(json, null, 2)}`);

    return data;
  },

  readFromUrl: async (url) => {
    let imageUrl;
    try {
      imageUrl = new URL(url).toString();
    } catch {
      throw new Error('URL invalid atau kosong');
    }

    const response = await fetch(`https://api.qrserver.com/v1/read-qr-code/?fileurl=${encodeURIComponent(imageUrl)}`);

    if (!response.ok) throw new Error(`${response.statusText} ${response.status}\n${await response.text()}`);

    const json = await response.json();
    const data = json?.[0]?.symbol?.[0]?.data;
    if (!data) throw new Error(`Request OK tapi hasil anomali. JSON:\n${JSON.stringify(json, null, 2)}`);

    return data;
  },

  create: async (text) => {
    if (typeof text !== 'string' || text.length === 0) throw new Error('Input text invalid atau kosong');

    const response = await fetch(`http://api.qrserver.com/v1/create-qr-code/?data=${encodeURIComponent(text)}&size=1000x1000&margin=50&qzone=1`);
    if (!response.ok) throw new Error(`${response.statusText} ${response.status}`);

    const arrayBuffer = await response.arrayBuffer();
    return Buffer.from(arrayBuffer);
  }
};

let handler = async (m, { command, text, quoted, prefix, ikann, mine }) => {
  if (command === 'createqr') {
    if (!text) return m.reply(`Gunakan: ${prefix}createqr <teks>`);
    try {
      const buff = await qr.create(text);
      await ikann.sendMessage(m.chat, { image: buff, caption: 'Berikut QR code-nya' });
    } catch (e) {
      m.reply('Gagal buat QR: ' + e.message);
    }
  } else if (command === 'readqr') {
    const mime = quoted?.mimetype || '';
    if (!quoted || !/image/.test(mime)) return m.reply('Balas gambar QR yang ingin dibaca!');
    try {
      const buffer = await quoted.download();
      const data = await qr.readFromBuffer(buffer);
      m.reply('Hasil QR: ' + data);
    } catch (e) {
      m.reply('Gagal baca QR: ' + e.message);
    }
  } else {
    m.reply('Perintah tidak dikenal');
  }
};

handler.help = ['createqr <teks>', 'readqr (reply gambar)'];
handler.tags = ['tools', 'qrcode'];
handler.command = ['createqr', 'readqr'];

module.exports = handler;