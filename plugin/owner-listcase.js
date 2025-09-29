const fs = require('fs')

let handler = async (m, { ikann, command, listbut2 }) => {
  const code = fs.readFileSync('./ikann.js', 'utf8')
  const regex = /case\s+'([^']+)':/g
  const matches = []
  let match

  while ((match = regex.exec(code))) {
    matches.push(match[1])
  }

  const rows = matches.map((id, i) => ({
    title: `📂 ${id}`,
    description: `Klik untuk mengambil case ${id}`,
    id: `.getcase 1 ${id}`,
  }))

  const pesan = `Ketuk tombol di bawah untuk melihat semua case.`
  const listnye = {
    title: 'Daftar Case',
    sections: [
      {
        title: `📦 Total Case: ${matches.length}`,
        highlight_label: '',
        rows: rows.length > 0
          ? rows
          : [{ title: 'Belum ada case', description: 'File ikann.js kosong atau tidak terbaca.', id: '0' }],
      },
    ],
  }

  await listbut2(m.chat, pesan, listnye, m)
}

handler.command = ['listcase']
handler.tags = ['owner']
handler.help = ['listcase']
handler.owner = true

module.exports = handler