const path = require('path')
const { readFileSync, existsSync } = require('fs')

let handler = async (m, { ikann, args, prefix, command }) => {
    if (!args[0]) return m.reply(`🍓 *Masukkan nama file plugin yang ingin diambil~*\n\n*Contoh: ${prefix + command} main-menu*`)
    
    let filename = args[0].trim() + '.js'
    let filepath = path.join(process.cwd(), 'plugin', filename)
    
    if (!existsSync(filepath)) return m.reply(`🍎 *File "plugin/${filename}" tidak ditemukan!*`)
    
    await ikann.sendMessage(m.chat, {
        document: readFileSync(filepath),
        fileName: filename,
        mimetype: 'text/javascript',
        caption: `📂 *Berikut file: plugin/${filename}*\n🍡 *Semoga bermanfaat yaa~*`
    }, { quoted: m })
}

handler.help = ['getfile']
handler.tags = ['owner']
handler.command = ['getfile']
handler.owner = true

module.exports = handler