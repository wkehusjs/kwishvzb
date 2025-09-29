const fs = require('fs')
const path = require('path')

let handler = async (m, { args }) => {
  let dir = args[0] || '.'
  if (!fs.existsSync(dir)) {
    return m.reply(`🚫 Direktori *${dir}* tidak ditemukan.`)
  }

  let list = fs.readdirSync(dir)
    .map(name => {
      let fullPath = path.join(dir, name)
      let stats = fs.statSync(fullPath)
      return {
        name,
        isDir: stats.isDirectory()
      }
    }).sort((a, b) => {
      if (a.isDir && !b.isDir) return -1
      if (!a.isDir && b.isDir) return 1
      return a.name.localeCompare(b.name)
    }).map(item => {
      return item.isDir
        ? `📁 */${item.name}/*`
        : `📄 *${item.name}*`
    }).join('\n')

  m.reply(`📂 *Isi Direktori \`${dir}\`:*\n${list}`)
}

handler.help = ['ls [folder]']
handler.tags = ['owner']
handler.command = ['ls']
handler.owner = true

module.exports = handler