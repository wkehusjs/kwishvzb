const axios = require('axios');

let handler = async (m, { text, prefix, command, ikann }) => {
  let args = text.split('|');
  if (args.length < 17)
    return m.reply(`Contoh:\n${prefix + command} Jawa Barat|Bandung|3273xxxxxxxxxxxx|Budi Santoso|01-01-1990|Laki-Laki|O|Jl. Mawar No. 123|005/006|Kebon Jeruk|Andir|Islam|Belum Kawin|Karyawan|WNI|Seumur Hidup|Jakarta, 26 Juni 2025|https://telegra.ph/file/example.jpg`);

  let [
    provinsi, kota, nik, nama, ttl,
    jenisKelamin, golonganDarah, alamat, rtRw,
    kelurahan, kecamatan, agama, status,
    pekerjaan, kewarganegaraan, masaBerlaku,
    terbuat, pp
  ] = args.map(v => v.trim());

  // Gunakan global.API untuk membentuk link API otomatis
  let query = {
    provinsi, kota, nik, nama, ttl,
    jenisKelamin, golonganDarah, alamat, rtRw,
    kelDesa: kelurahan, kecamatan, agama, status,
    pekerjaan, kewarganegaraan, masaBerlaku,
    terbuat, pasPhoto: pp
  };

  let url = global.API('fast', '/maker/ktp', query);

  try {
    let { data } = await axios.get(url, { responseType: 'arraybuffer' });
    await ikann.sendMessage(m.chat, {
      image: data,
      caption: `✅ KTP berhasil dibuat atas nama *${nama}*`
    }, { quoted: m });
  } catch (e) {
    console.error(e);
    m.reply('❌ Gagal membuat gambar KTP. Periksa kembali input atau URL API.');
  }
};

handler.help = ['ktp'].map(v => v + ' <isi dengan |>');
handler.tags = ['maker'];
handler.command = ['ktp']

module.exports = handler;