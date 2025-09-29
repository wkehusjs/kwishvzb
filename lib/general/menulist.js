const fs = require('fs')
const path = require('path')
const chalk = require('chalk')

//=== Fungsi: ambil case dari ikann.js berdasarkan komentar menu
const extractCasesBySection = (() => {
  const filePath = path.join(__dirname, '../../ikann.js')
  const code = fs.readFileSync(filePath, 'utf8')
  const lines = code.split('\n')

  const sections = {}
  let currentSection = 'lainnya'

  for (const line of lines) {
    const sectionMatch = line.match(/\/\/\s*====\s*(.+)/i)
    const caseMatch = line.match(/case\s+['"`](.+?)['"`]:/)

    if (sectionMatch) {
      currentSection = sectionMatch[1].trim().toLowerCase() // <-- lowercase!
      if (!sections[currentSection]) sections[currentSection] = []
    } else if (caseMatch) {
      if (!sections[currentSection]) sections[currentSection] = []
      sections[currentSection].push(caseMatch[1])
    }
  }

  return {
    game: () => sections['game menu'] || [],
    owner: () => sections['owner menu'] || [],
    rpg: () => sections['rpg menu'] || [],
    main: () => sections['main menu'] || [],
    jpm: () => sections['jpm menu'] || [],
    grup: () => sections['grup menu'] || [],
    down: () => sections['download menu'] || [],
    cpanel: () => sections['cpanel menu'] || [],
    buy: () => sections['buy menu'] || [],
    search: () => sections['search menu'] || [],
    others: () => sections['others menu'] || [],
    tools: () => sections['tools menu'] || [],
    maker: () => sections['maker menu'] || [],
    pushh: () => sections['push menu'] || [],
    ai: () => sections['ai menu'] || []
  }
})()

//=== Fungsi: ambil command dari plugins/ berdasarkan prefix nama file
const generateDynamicMenus = {
  ai: () => getPluginCommands('ai-'),
  owner: () => getPluginCommands('owner-'),
  others: () => getPluginCommands('others-'),
  tools: () => getPluginCommands('tools-'),
  group: () => getPluginCommands('group-'),
  maker: () => getPluginCommands('maker-'),
  download: () => getPluginCommands('download-'),
}

function getPluginCommands(prefix = '', exclude = []) {
  const dir = path.join(__dirname, '../plugin')
  let list = []

  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.js')) : []

  for (const file of files) {
    if (exclude.length && exclude.some(ex => file.startsWith(ex))) continue
    if (prefix && !file.startsWith(prefix)) continue

    try {
      const plugin = require(path.join(dir, file))
      let cmds = plugin.command
      if (!cmds) continue
      if (!Array.isArray(cmds)) cmds = [cmds]
      list.push(...cmds)
    } catch (e) {
      console.error(`Gagal baca plugin ${file}:`, e)
    }
  }

  return list
}

//=== Menu Utama
global.menu = `❏「 *L I S T - M E N U* 」
│ あ allmenu
│ あ gamemenu
│ あ rpgmenu
│ あ mainmenu
│ あ searchmenu
│ あ grupmenu
│ あ downloadmenu
│ あ ownermenu
│ あ toolsmenu
│ あ aimenu
│ あ othersmenu
│ あ stalkmenu
│ あ cpanelmenu
│ あ buymenu
│ あ jpmmenu
╰──────────────━`

//=== Menu Dinamis Berdasarkan Case/Plugin
global.gamemenu = `❏「 *G A M E - M E N U* 」
${[...extractCasesBySection.game()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.rpgmenu = `❏「 *R P G - M E N U* 」
${[...extractCasesBySection.rpg()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.mainmenu = `❏「 *M A I N - M E N U* 」
${[...extractCasesBySection.main()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.grupmenu = `❏「 *G R U P - M E N U* 」
${[...extractCasesBySection.grup(), ...generateDynamicMenus.group()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.ownermenu = `❏「 *O W N E R - M E N U* 」
${[...extractCasesBySection.owner(), ...generateDynamicMenus.owner()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.toolsmenu = `❏「 *T O O L S - M E N U* 」
${[...extractCasesBySection.tools(), ...generateDynamicMenus.tools()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.aimenu = `❏「 *A I - M E N U* 」
${[...extractCasesBySection.ai(), ...generateDynamicMenus.ai()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.searchmenu = `❏「 *S E A R C H - M E N U* 」
${[...extractCasesBySection.search()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.othersmenu = `❏「 *O T H E R S - M E N U* 」
${[...extractCasesBySection.others(), ...generateDynamicMenus.others()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.stalkmenu = `❏「 *S T A L K - M E N U* 」
│ あ ffstalk
╰──────────────━`

global.cpanelmenu = `❏「 *C P A N E L - M E N U* 」
${[...extractCasesBySection.cpanel()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.makermenu = `❏「 *M A K E R - M E N U* 」
${[...extractCasesBySection.maker(), ...generateDynamicMenus.maker()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.buymenu = `❏「 *B U Y - M E N U* 」
│ あ buysc
╰──────────────━`

global.downloadmenu = `❏「 *D O W N L O A D - M E N U* 」
${[...extractCasesBySection.down(), ...generateDynamicMenus.others()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.pushmenu = `❏「 *P U S H - M E N U* 」
${[...extractCasesBySection.pushh()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

global.jpmmenu = `❏「 *J P M - M E N U* 」
${[...extractCasesBySection.jpm()].map(v => `│ あ ${v}`).join('\n')}
╰──────────────━`

// Watcher untuk hot reload
let file = require.resolve(__filename)
fs.watchFile(file, () => {
  fs.unwatchFile(file)
  console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
  delete require.cache[file]
  require(file)
})
