const fs = require('fs')

// Bot Settings
global.storename = "Ikann"
global.botname = "IkannNew"
global.ownername = "Ikann"
global.owner = "6285765183832"
global.ownerLid = "157814915899472@lid"
global.versi = "1.9"
global.sessionName = "ikannses"

global.packname = "ikann"
global.botNumber = "628815176172"
global.author = "Sticker"
global.wm = "ikann-2025"
global.chjid = "120363401697002820"
global.thum169 = "https://files.catbox.moe/zy1b8p.jpg"
global.thum11 = "https://files.catbox.moe/zwd5na.jpg"
global.linkSaluran = "https://whatsapp.com/channel/0029Vb6BnbsB4hdNFnu4gv3d"
global.namaSaluran = "ɪᴋᴀɴɴɴᴇᴡ - ᴜᴘᴅᴀᴛᴇ"
global.geminiToken = 'AIzaSyC01Fb7od3nOIoCCjsFN7J8DD5c34MPrNg'

global.mess = {
owner: "Fitur khusus owner!",
prem: "Fitur khusus premium!",
grup: "Fitur khusus grup chat!",
privat: "Fitur khusus privat chat!",
admin: "Fitur khusus admin!",
botadmin: "Bot bukan admin!",
no: "Kamu tidak dapat mengakses fitur ini!",
op: "Fitur khusus owner dan premium!",
or: "Fitur khusus owner dan reseller!",
ob: "Fitur khusus owner dan bot!",
oa: "Fitur khusus owner dan admin!"
}

// Game Menu
global.gamewaktu = 60
global.limit = 15

// true pake prefix
global.prefixx = true
global.antispam = false
global.autoread = false
global.welcome = true
global.goodbye = true

global.tekswelcome = "Welcome @user 🎉\n\nGrup: @group"
global.teksgoodbye = "Goodbye @user 😂\n\nGrup: @group"

// Cpanel Setting
global.gmailPanel = "@buyer.ikann"
global.passPanel = "@ikann"
global.domain = "https://sinta.premium-servers.xyz/" // Di belakang domain kasih /
global.apikey = "ptla_CVEvLD0UFUZUYZdPtCUHNnl9VRIZdVjGzCpG4xd6x9M" // ptla
global.capikey = "ptlc_kMMpCScf0CIjB4y7gMp94HzwVihaBhx5ThEb8TNdNPZ" // ptlc
global.eggs = "15"
global.locc = "1"

// Orkut Setting
global.orkut = {
codeqr: "-",
merchant: "-",
key: "-"
}

global.apis = {
link: {
fast: 'https://api.fasturl.link',
lol: 'https://api.lolhuman.xyz',
zenz: 'https://zenz.biz.id'
},
keys: {
'https://api.lolhuman.xyz': '-' // apikey lolhuman
}
}

global.rpg = {
emoticon(string) {
string = string.toLowerCase()
let emot = {
level: '📊',
limit: '🎫',
health: '❤️',
exp: '✨',
atm: '💳',
money: '💰',
bank: '🏦',
potion: '🥤',
diamond: '💎',
common: '📦',
uncommon: '🛍️',
mythic: '🎁',
legendary: '🗃️',
superior: '💼',
pet: '🔖',
trash: '🗑',
armor: '🥼',
sword: '⚔️',
pickaxe: '⛏️',
fishingrod: '🎣',
wood: '🪵',
rock: '🪨',
string: '🕸️',
horse: '🐴',
cat: '🐱',
dog: '🐶',
fox: '🦊',
robo: '🤖',
dragon: '🐉',
lion: '🦁',
rhinoceros: '🦏',
centaur: '🦄',
scorpion: '🦂',
griffin: '🦅',
phoenix: '🐦‍🔥',
wolf: '🐺',
petfood: '🍖',
iron: '⛓️',
gold: '🪙',
emerald: '❇️',
upgrader: '🧰',
bibitanggur: '🌱',
bibitjeruk: '🌿',
bibitapel: '☘️',
bibitmangga: '🍀',
bibitpisang: '🌴',
anggur: '🍇',
jeruk: '🍊',
apel: '🍎',
mangga: '🥭',
pisang: '🍌',
botol: '🍾',
kardus: '📦',
kaleng: '🏮',
plastik: '📜',
gelas: '🧋',
chip: '♋',
umpan: '🪱',
skata: '🧩',
bitcoin: '☸️',
polygon: '☪️',
dogecoin: '☯️',
etherium: '⚛️',
solana: '✡️',
memecoin: '☮️',
donasi: '💸',
ammn: '⚖️',
bbca: '💵',
bbni: '💴',
cuan: '💷',
bbri: '💶',
msti: '📡',
steak: '🥩',
ayam_goreng: '🍗',
ribs: '🍖',
roti: '🍞',
udang_goreng: '🍤',
bacon: '🥓',
gandum: '🌾',
minyak: '🥃',
garam: '🧂',
babi: '🐖',
ayam: '🐓',
sapi: '🐮',
udang: '🦐'
}
if (typeof emot[string] !== 'undefined') {
return emot[string]
} else {
return ''
}
}
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
delete require.cache[file]
require(file)})