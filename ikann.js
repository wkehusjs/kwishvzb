process.on('uncaughtException', console.error)
process.on('unhandledRejection', console.error)

require('./lib/settings/settings')
require('./lib/general/menulist')
const { WA_DEFAULT_EPHEMERAL, getAggregateVotesInPollMessage, generateWAMessageFromContent, proto, generateWAMessageContent, generateWAMessage, prepareWAMessageMedia, downloadContentFromMessage, areJidsSameUser, getContentType, useMultiFileAuthState, makeWASocket, fetchLatestBaileysVersion, makeCacheableSignalKeyStore, makeWaSocket } = require("@whiskeysockets/baileys")

const fs = require('fs');
const path = require('path');
const { GoogleGenerativeAI } = require("@google/generative-ai")
const util = require('util');
const axios = require('axios');
const chalk = require('chalk');
const moment = require("moment-timezone");
const ms = require('parse-ms')
const nou = require("node-os-utils");
const os = require('os')
const FormData = require('form-data');
const didyoumean = require('didyoumean');
const ffmpeg = require('fluent-ffmpeg')

const { exec, execSync } = require('child_process')

//==========================
const own = JSON.parse(fs.readFileSync("./data/owner.json"));
const ress = JSON.parse(fs.readFileSync("./data/reseller.json"));
const adminnel = JSON.parse(fs.readFileSync("./data/adminnel.json"));
const ownnel = JSON.parse(fs.readFileSync("./data/onwnel.json"));
const patner = JSON.parse(fs.readFileSync("./data/patner.json"));
const prem = JSON.parse(fs.readFileSync("./data/premium.json"));
let bl = JSON.parse(fs.readFileSync('./data/bl.json'));
let _afk = JSON.parse(fs.readFileSync('./data/afk.json'))
let sewa = JSON.parse(fs.readFileSync('./data/sewa.json', 'utf8'))
// ==========================
const { yt_search, angka, CatBox, CloudMini, toBase64, randomNomor, createQRIS, checkStatus, smeme, run } = require('./lib/general/scrape')
const afk = require('./lib/general/scrape')
const antispam = require('./lib/general/scrape')
const _sewa = require('./lib/general/scrape')
//==========================

const family100 = {}
const tictactoe = {}
const petakbom = {}
const tebakgambar = {}
const tebakkalimat = {}
const tebakkata = {}
const tebaklirik = {}
const tebakanime = {}
const tebaklagu = {}
const kuis = {}
const tebakkimia = {}
const tebakbendera = {}
const siapakahaku = {}
const asahotak = {}
const susunkata = {}
const caklontong = {}
const kuismath = {}
const tebakgame = {}
const permintaan = {}
const laporan = {}
const globalCooldowns = new Map();
const userSessions = {}
const exceptFiles = []
//==========================

module.exports = ikann = async (ikann, m, chatUpdate, mek, store) => {
try {

const chalk = require('chalk')
const code = fs.readFileSync('./ikann.js', 'utf8')
var regex = /case\s+'([^']+)':/g
var matches = []
var match
while ((match = regex.exec(code))) {
matches.push(match[1])
}
global.help = Object.values(matches).flatMap(v => v ?? []).map(entry => entry.trim().split(' ')[0].toLowerCase()).filter(Boolean)
global.handlers = []
const handlersDir = path.join(__dirname, 'plugin')
fs.readdirSync(handlersDir).forEach(file => {
const filePath = path.join(handlersDir, file)
if (fs.statSync(filePath).isFile() && file.endsWith('.js')) {
const handler = require(filePath)
global.handlers.push(handler)
global.help.push(...handler.command)
}})

const { type } = m

var body = m.body
var budy = m.text
const prefix = /^[.]/.test(body) ? body.match(/^[.]/gi) : '.'
const isCmd = body.startsWith(prefix)
const ico = isCmd ? body.slice(1).trim().split(' ').shift().toLowerCase() : ''
const icoo = body.replace(/^[!#.]/, '').trim().split(/ +/).shift().toLowerCase()
const command = prefixx ? ico : icoo
const pushname = m.pushName || "No Name"
const botNumber = await ikann.decodeJid(ikann.user.id)
const bulan = moment.tz('Asia/Jakarta').format('DD MMMM')
const bulan2 = moment.tz('Asia/Jakarta').format('MMMM')
const bulan3 = moment.tz('Asia/Jakarta').format('DD')
const tahun = moment.tz('Asia/Jakarta').format('YYYY')
const tanggal = moment().tz("Asia/Jakarta").format("dddd, d")
const tanggall = moment().tz("Asia/Jakarta").format("d")
const testiDate = `${tanggal}-${bulan}-${tahun}`
const testiDateText = `${tanggall}-${bulan2}-${tahun}`
const jam = moment(Date.now()).tz('Asia/Jakarta').locale('id').format('HH:mm:ss')
const wibTime = moment().tz('Asia/Jakarta').format('HH:mm:ss')
const penghitung = moment().tz("Asia/Jakarta").format("dddd, D MMMM - YYYY")
const tglini = new Date().toLocaleString();

const toJids = (list = []) => {
  return list
    .filter(v => typeof v === 'string' && v.trim() !== '')
    .map(v => v.replace(/[^0-9]/g, '')) // ambil angka saja
    .flatMap(v => [`${v}@s.whatsapp.net`, `${v}@lid`]); // hasilkan dua format
};

const ownerJids   = toJids([ownerLid, botNumber, ...own]);
const resellerJids= toJids([ownerLid, botNumber, ...ress]);
const adminnelJids= toJids([ownerLid, botNumber, ...adminnel]);
const ownnelJids  = toJids([ownerLid, botNumber, ...ownnel]);
const patnerJids  = toJids([ownerLid, botNumber, ...patner]);
const premiumJids = toJids([ownerLid, botNumber, ...prem]);
// normalisasi
const normalizeJid = (jid = '') => jid.toString().trim().toLowerCase();

// fallback: ambil nomor doang
const normalizeNumber = (jid = '') => jid.replace(/[^0-9]/g, '');

// ambil sender
let senderLidCheck;

if (m.isGroup) {
  if (!m.metadata) {
    m.metadata = await ikann.groupMetadata(m.chat).catch(() => ({}));
  }
  const participants = m.metadata?.participants || [];
  senderLidCheck = participants.find(p => {
    const jid = normalizeJid(p.jid);
    const lid = normalizeJid(p.lid);
    const sender = normalizeJid(m.sender);
    return jid === sender || lid === sender;
  })?.lid;
}

// kalau bukan grup, langsung pakai m.sender
if (!senderLidCheck) {
  senderLidCheck = normalizeJid(m.sender);
}

// siapkan versi fallback (nomor doang)
const senderNumber = normalizeNumber(senderLidCheck);

// cek role (pakai jid atau nomor)
const isOwner = [owner, botNumber, ...own]
.filter(v => typeof v === 'string' && v.trim() !== '')
.map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
.includes(m.sender)
const isReseller= resellerJids.map(normalizeJid).includes(senderLidCheck) || resellerJids.includes(senderNumber);
const isAdminnel= adminnelJids.map(normalizeJid).includes(senderLidCheck) || adminnelJids.includes(senderNumber);
const isOwnnel  = ownnelJids.map(normalizeJid).includes(senderLidCheck) || ownnelJids.includes(senderNumber);
const isPatner  = patnerJids.map(normalizeJid).includes(senderLidCheck) || patnerJids.includes(senderNumber);
const isPremium = premiumJids.map(normalizeJid).includes(senderLidCheck) || premiumJids.includes(senderNumber);



if (budy.startsWith('=> ')) {
if (!m.fromMe && !isOwner) return
function Return(sul) {
sat = JSON.stringify(sul, null, 2)
bang = util.format(sat)
if (sat == undefined) {
bang = util.format(sul)
}
return m.reply(bang)
}
try {
m.reply(util.format(eval(`(async () => { return ${budy.slice(3)} })()`)))
} catch (e) {
m.reply(util.format(e))
}}

if (budy.startsWith('> ')) {
if (!m.fromMe && !isOwner) return
try {
let evaled = await eval(budy.slice(2))
if (typeof evaled !== 'string') evaled = require('util').inspect(evaled)
await m.reply(evaled)
} catch (err) {
await m.reply(util.format(err))
}}

if (budy.startsWith('$ ')) {
if (!m.fromMe && !isOwner) return 
exec(budy.slice(2), (err, stdout) => {
if (err) return m.reply(`${err}`)
if (stdout) return m.reply(stdout)
})}

const isAfkOn = afk.checkAfkUser(m.sender, _afk)
const args = body.trim().split(/ +/).slice(1)
const full_args = body.replace(command, '').slice(1).trim()
const text = q = args.join(" ")
const quoted = m.quoted ? m.quoted : m
const from = m.key.remoteJid
const mime = (quoted.msg || quoted).mimetype || ''
const isMedia = /image|video|sticker|audio/.test(mime)
const isMediaa = /image|video/.test(mime)
const isPc = from.endsWith('@s.whatsapp.net')
const isGc = from.endsWith('@g.us')
const more = String.fromCharCode(8206)
const readmore = more.repeat(4001)
const qmsg = (quoted.msg || quoted)
const sender = m.key.fromMe ? (ikann.user.id.split(':')[0]+'@s.whatsapp.net' || ikann.user.id) : (m.key.participant || m.key.remoteJid)
const groupMetadata = m.isGroup ? await ikann.groupMetadata(m.chat) : {};
const participants = m.isGroup ? groupMetadata.participants || [] : [];
const groupAdmins = m.isGroup
? participants.filter(p => p.admin !== null && p.admin !== undefined).map(p => p.id)
: [];
const groupOwner = m.isGroup ? groupMetadata.owner || null : null;
let isBotAdmins = false;

if (m.isGroup) {
if (!m.metadata) {
m.metadata = await ikann.groupMetadata(m.chat).catch(() => ({}));
}

const participants = m.metadata?.participants || [];

const adminLids = participants
.filter(p => {
const admin = (p.admin || '').toLowerCase();
return admin === 'admin' || admin === 'superadmin' || p.isAdmin === true;
})
.map(p => (p.lid || '').toLowerCase());
const botJid = (botNumber || '').toLowerCase();
let botLid = participants.find(p => {
const jid = (p.jid || '').toLowerCase();
const lid = (p.lid || '').toLowerCase();
return jid === botJid || lid === botJid;
})?.lid;

if (!botLid) botLid = botJid;

isBotAdmins = adminLids.includes(botLid);
}
let isAdmins = false;

if (m.isGroup) {
if (!m.metadata) {
m.metadata = await ikann.groupMetadata(m.chat).catch(() => ({}));
}

const participants = m.metadata?.participants || [];

const adminLids = participants
.filter(p => {
const admin = (p.admin || '').toLowerCase();
return admin === 'admin' || admin === 'superadmin' || p.isAdmin === true;
})
.map(p => (p.lid || '').toLowerCase());

let senderLid = participants.find(p => {
const jid = (p.jid || '').toLowerCase();
const lid = (p.lid || '').toLowerCase();
const sender = (m.sender || '').toLowerCase();
return jid === sender || lid === sender;
})?.lid;

if (!senderLid) senderLid = (m.sender || '').toLowerCase();

isAdmins = adminLids.includes(senderLid);
}

const groupMembers = m.isGroup ? groupMetadata.participants : ''
const isGroup = m.isGroup
const froms = m.quoted ? m.quoted.sender : text ? (text.replace(/[^0-9]/g, '') ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : false) : false;
const tag = `${m.sender.split('@')[0]}`
const tagg = `${m.sender.split('@')[0]}`+'@s.whatsapp.net'
const isImage = (type == 'imageMessage')
const isVideo = (type == 'videoMessage')
const isAudio = (type == 'audioMessage')
const isSticker = (type == 'stickerMessage')
const m2 = '`'
const qlocJpm = {key: {participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: `status@broadcast`} : {})}, message: {locationMessage: {name: `IkannNew`,jpegThumbnail: ""}}}
const _p = prefix
const p_c = prefix+command
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

if (!ikann.public) {
if (!isOwner && !m.key.fromMe) return
}

async function react() {
await ikann.sendMessage(from, { react: { text: '⏳', key: m.key }})
}

const ftext = {key : {participant : '0@s.whatsapp.net', ...(m.chat ? { remoteJid: `status@broadcast` } : {}) }, message: {extendedTextMessage: {text: `${command} ${text}`,thumbnailUrl: thum11}}}
ikann.ments = (teks = '') => {
return teks.match('@') ? [...teks.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net') : []}
ikann.sendTeks = async(chatId, text = '', quoted = '', opts = {}) => {
return ikann.sendMessage(chatId, { text: text, mentions: await ikann.ments(text), ...opts}, {quoted: quoted})}
ikann.sendPoll = (jid, name = '', values = [], selectableCount = global.select) => {
return ikann.sendMessage(jid, {poll: { name, values, selectableCount }})}
const reply = (teks) => {
return ikann.sendMessage(m.chat, { text: teks, mentions: ikann.ments(teks) }, {quoted: m})
}

// ==== Function Button
async function buttonjpm(chat, text, url1, watermarkText = `By ${wm}`, quotedMessage, mediaPath = null, mediaType = "image") {
let mediaObject = {}
let mediaMessage = {}

if (mediaPath) {
let mediaBuffer = fs.readFileSync(mediaPath)
mediaObject = mediaType === "video" ? { video: mediaBuffer } : { image: mediaBuffer }

const uploadFile = {
		upload: ikann.waUploadToServer
	};

	mediaMessage = await prepareWAMessageMedia(mediaObject,
		uploadFile,
	);
}

let message = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
messageContextInfo: {
deviceListMetadata: {},
deviceListMetadataVersion: 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999,
isForwarded: true,
businessMessageForwardInfo: { 
businessOwnerJid: ikann.decodeJid(ikann.user.id) 
},
},
body: proto.Message.InteractiveMessage.Body.create({ text: text }),
footer: proto.Message.InteractiveMessage.Footer.create({ text: watermarkText }),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: !!mediaPath
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [{ 
name: "cta_url", 
buttonParamsJson: url1 
}]
})
})
}
}
}, { quoted: quotedMessage })

if (mediaPath) {
Object.assign(message.message.viewOnceMessage.message.interactiveMessage.header, mediaMessage)
}

await ikann.relayMessage(chat, message.message, { messageId: message.key.id })
}

ikann.sendButtonImage = async(chat, judul, teks, imageUrl, button, wmnye = `By ${wm}`, q) => {
let { data } = await axios.get(imageUrl, { responseType: 'arraybuffer' })
const uploadFile = { upload: ikann.waUploadToServer };
var imageMessage = await prepareWAMessageMedia(
{ image: data, }, uploadFile, )
let msg = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: ikann.ments(teks),
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: chjid + "@newsletter",
newsletterName: `Channel ${wm}`, 
serverMessageId: -1
},
businessMessageForwardInfo: { businessOwnerJid: ikann.decodeJid(ikann.user.id) },
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: wmnye
}),
header: proto.Message.InteractiveMessage.Header.create({
title: judul,
subtitle: "P",
imageMessage: imageMessage.imageMessage,
hasMediaAttachment: true
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: button,
})})
}}
}, { quoted: q })
ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}

async function buttonpanel(chat, teks, copy1, copy2, lohmain, wmnye = `By ${wm}`, jm) {
let msg = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: chjid + "@newsletter",
newsletterName: `Channel ${wm}`, 
serverMessageId: 145
},
businessMessageForwardInfo: { 
businessOwnerJid: ikann.decodeJid(ikann.user.id) 
},
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: wmnye
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: false
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "cta_copy",
"buttonParamsJson": `{\"display_text\":\"Username\",\"id\":\"${copy1}\",\"copy_code\":\"${copy1}\"}`
},
{
"name": "cta_copy",
"buttonParamsJson": `{\"display_text\":\"Password\",\"id\":\"${copy2}\",\"copy_code\":\"${copy2}\"}`
},
{
"name": "cta_url",
"buttonParamsJson": `{\"display_text\":\"Login\",\"url\":\"${lohmain}\",\"merchant_url\":\"${lohmain}\"}`
}
],
})
})
}
}
}, { quoted: jm });

await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
});
}

async function copybut(chat, teks, name, copy, wmnye = `By ${wm}`, jm) {
let msg = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: null,
newsletterName: null, 
serverMessageId: 145
},
businessMessageForwardInfo: { 
businessOwnerJid: ikann.decodeJid(ikann.user.id) },
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: wmnye
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: false
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "cta_copy",
"buttonParamsJson": `{\"display_text\":\"${name}\",\"id\":\"${copy}\",\"copy_code\":\"${copy}\"}`
}
],
})})
}}
}, { quoted: jm })
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}

async function quickreply1(chat, teks, quick1, wmnye = `By ${wm}`, jm) {
let msg = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: null,
newsletterName: null, 
serverMessageId: -1
},
businessMessageForwardInfo: { businessOwnerJid: ikann.decodeJid(ikann.user.id) },
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: wmnye
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: false
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "quick_reply",
"buttonParamsJson": quick1
}
],
})})
}}
}, { quoted: jm })
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}

async function listbut2(chat, teks, listnye, jm) {
let msg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 999999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: chjid + "@newsletter",
newsletterName: `Channel ${wm}`,
serverMessageId: 145
}
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: `By ${wm}`
}),
header: proto.Message.InteractiveMessage.Header.create({
title: ``,
thumbnailUrl: "",
gifPlayback: true,
subtitle: "",
hasMediaAttachment: true,
...(await prepareWAMessageMedia({
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
mimetype: "image/png",
fileLength: 99999999999999,
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `${botname.toUpperCase()}`,
}, {
upload: ikann.waUploadToServer
}))
}),
gifPlayback: true,
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "single_select",
"buttonParamsJson": JSON.stringify(listnye)
}],
}), })}
}}, {quoted: jm})
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}

ikann.sendButtonSpecial = async(chat, judul, teks, thumb, button, quot) => {
let msg = generateWAMessageFromContent(chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: ikann.ments(teks),
externalAdReply: {
showAdAttribution: true,
containsAutoReply: true,
title: `Ikann`,
body: `Rawr`,
thumbnailUrl: thumb,
sourceUrl: '',
mediaType: 1,
renderLargerThumbnail: true
}
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: 'IkannNew 2030'
}),
header: proto.Message.InteractiveMessage.Header.create({
title: judul,
thumbnailUrl: thumb,
gifPlayback: true,
subtitle: "IkannNew",
hasMediaAttachment: true,
...(await prepareWAMessageMedia({
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
mimetype: "application/pdf",
fileLength: 15000000,
jpegThumbnail:fs.readFileSync("./lib/thumbnail/thumbnail169.jpg"),
fileName: `Ikann`,
 }, {
upload: ikann.waUploadToServer
}))
}),
gifPlayback: true,
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: button,
})
})
}
}
}, { quoted: m })

await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}

async function sendAudio(chat, link, quot) {
ikann.sendMessage(chat, { audio: { url: link }, mimetype: 'audio/mpeg' }, { quoted: quot })
}

// ==== Function YtDl
const { ytM4, ytM3 } = require('./lib/general/scrape')
const downloadMp4 = async (link) => {
try {
const { download } = await ytM4(link)
if (download) {
ikann.sendMessage(m.chat, { video: { url: download } }, { quoted: m })
} else {
console.log('Aduh error')
}} catch (err) {
m.reply('Aduh, videonya ga bisa di-download... Coba lagi nanti')
console.error(err)
}}

const downloadMp3 = async (link) => {
try {
const { download } = await ytM3(link)
if (download) {
ikann.sendMessage(m.chat, { audio: { url: download }, mimetype: 'audio/mpeg' }, { quoted: m })
} else {
console.log('Aduh error')
}} catch (err) {
m.reply('Aduh, audionya ga bisa di-download... Coba lagi nanti')
console.error(err)
}}

const { downloader } = require('@ikanngeming/blubub')
const downloadMp4v2 = async (link) => {
try {
const result = await downloader.ytdlv2(link, 'mp4', 480)
if (result.download) {
const buffer = fs.readFileSync(result.download)
ikann.sendMessage(m.chat, { video: buffer }, { quoted: m })
fs.unlinkSync(result.download)
} else {
throw new Error('Aduh error')
}} catch (err) {
m.reply('Aduh, videonya ga bisa di-download... Coba lagi nanti')
console.error(err)
}}

const downloadMp3v2 = async (link) => {
try {
const result = await downloader.ytdlv2(link, 'mp3', 320)
if (result.download) {
const buffer = fs.readFileSync(result.download)
ikann.sendMessage(m.chat, { audio: buffer, mimetype: 'audio/mpeg' }, { quoted: m })
fs.unlinkSync(result.download)
} else {
throw new Error('Aduh error')
}} catch (err) {
m.reply('Aduh, audionya ga bisa di-download... Coba lagi nanti')
console.error(err)
}}

async function senderToLid(nomor) {
  try {
    let jid = nomor.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
    let info = await ikann.onWhatsApp(jid)

    if (!info || !info[0]) return { error: 'User tidak ditemukan' }

    // ambil lid kalau ada, kalau tidak ada fallback ke jid
    let lid = info[0].lid ? info[0].lid : info[0].jid
    return lid || { error: 'LID/JID tidak tersedia' }

  } catch (e) {
    console.error("❌ nomorToLid error:", e)
    return { error: 'Terjadi error saat mengambil LID/JID.' }
  }
}

// ==== Function Game
const parseMention = (text = '') => {
return [...text.matchAll(/@([0-9]{5,16}|0)/g)].map(v => v[1] + '@s.whatsapp.net')
}

const tambahUang = (duit) => {
let user = global.db.data.users[m.sender]
user.money += duit
}

const bejir = (a, b) => {
let bjir = 
{key: {remoteJid: 'status@broadcast', 
participant: '0@s.whatsapp.net'}, 
message: {orderMessage: {itemCount: 1000, 
status: 1, surface: 1, 
message: a, orderTitle: '', thumbnail: b, 
sellerJid: '0@s.whatsapp.net'}}};
return bjir
}

if ((from in family100)) {
let { soal, jawaban, hadiah, waktu } = family100[from]
for (let i of jawaban){
if (body.toLowerCase().includes(i)) {
let anu = jawaban.indexOf(i)
jawaban.splice(anu, 1)
m.reply(`*GAME FAMILY 100*\nJawaban kamu benar!\n\nJawaban: ${i}\n\n${jawaban.length < 1 ? 'Semua jawaban sudah tertebak!\nHadiah: 1,200 uang' : 'Sisa yang belum ditebak : '+jawaban.length}`)
}}
if (jawaban.length < 1){
tambahUang(1200)
clearTimeout(waktu);
delete family100[from];
}}

this.game = this.game ? this.game : {}
let room = Object.values(this.game).find(room => room.id && room.game && room.state && room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender) && room.state == 'PLAYING')
if (room) {
let ok
let isWin = !1
let isTie = !1
let isSurrender = !1
if (!/^([1-9]|(me)?.nyerah|surr?ender|off|skip)$/i.test(m.text)) return
isSurrender = !/^[1-9]$/.test(m.text)
if (m.sender !== room.game.currentTurn) {
if (!isSurrender) return !0
}
if (!isSurrender && 1 > (ok = room.game.turn(m.sender === room.game.playerO, parseInt(m.text) - 1))) {
m.reply({
'-3': 'Game telah berakhir',
'-2': 'Invalid',
'-1': 'Posisi invalid',
0: 'Posisi invalid',
}[ok])
return !0
}
if (m.sender === room.game.winner) isWin = true
else if (room.game.board === 511) isTie = true
let arr = room.game.render().map(v => {
return {
X: '❌',
O: '⭕',
1: '1️⃣',
2: '2️⃣',
3: '3️⃣',
4: '4️⃣',
5: '5️⃣',
6: '6️⃣',
7: '7️⃣',
8: '8️⃣',
9: '9️⃣',
}[v]
})
if (isSurrender) {
room.game._currentTurn = m.sender === room.game.playerX
isWin = true
}
let winner = isSurrender ? room.game.currentTurn : room.game.winner
let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game telah berakhir` : `Giliran ${['❌', '⭕'][1 * room.game._currentTurn]} (@${room.game.currentTurn.split('@')[0]})`}
❌: @${room.game.playerX.split('@')[0]}
⭕: @${room.game.playerO.split('@')[0]}

${isWin ? `@${winner.split('@')[0]} Menang!` : isTie ? `Game telah berakhir` : `Ketik .nyerah tuk menyerah`}`
if ((room.game._currentTurn ^ isSurrender ? room.x : room.o) !== m.chat)
room[room.game._currentTurn ^ isSurrender ? 'x' : 'o'] = m.chat
if (room.x !== room.o) await ikann.sendText(room.x, str, m, { mentions: parseMention(str) } )
await ikann.sendText(room.o, str, m, { mentions: parseMention(str) } )
if (isTie || isWin) {
delete this.game[room.id]
}}

let pilih = "◽", bomb = "💣";
if (petakbom[m.sender]) {
if (!/^[1-9]|10$/i.test(body)) return !0;
if (petakbom[m.sender].petak[parseInt(body) - 1] === 1) return !0;
if (petakbom[m.sender].petak[parseInt(body) - 1] === 2) {
petakbom[m.sender].board[parseInt(body) - 1] = bomb;
petakbom[m.sender].pick++;
petakbom[m.sender].bomb--;
petakbom[m.sender].nyawa.pop();

let brd = petakbom[m.sender].board;
if (petakbom[m.sender].nyawa.length < 1) {
await m.reply(`*GAME TELAH BERAKHIR*\nKamu terkena bom!\n\n ${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}`);
delete petakbom[m.sender];
} else await m.reply(`*PILIH ANGKA*\n\nKamu terkena bom!\n ${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nNyawa: ${petakbom[m.sender].nyawa}`);
return !0;
}
if (petakbom[m.sender].petak[parseInt(body) - 1] === 0) {
petakbom[m.sender].petak[parseInt(body) - 1] = 1;
petakbom[m.sender].board[parseInt(body) - 1] = pilih;
petakbom[m.sender].pick++;
petakbom[m.sender].lolos--;
let brd = petakbom[m.sender].board;
if (petakbom[m.sender].lolos < 1) {
await m.reply(`*KAMU MENANG*\n\n${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nSisa Nyawa: ${petakbom[m.sender].nyawa}\nBom: ${petakbom[m.sender].bomb}`);
delete petakbom[m.sender];
} else m.reply(`*PILIH ANGKA*\n\n${brd.slice(0, 3).join("")}\n${brd.slice(3, 6).join("")}\n${brd.slice(6).join("")}\n\nTerpilih: ${petakbom[m.sender].pick}\nSisa Nyawa: ${petakbom[m.sender].nyawa}\nBom: ${petakbom[m.sender].bomb}`)
}}

if (fs.existsSync(`./data/${m.chat}.json`)) {
var casinoo = setCasino(`${m.chat}`)
if (m.sender == `${casinoo.Y}` && body.toLowerCase() == 'n') {
ikann.sendMessage(m.chat, { text: `*GAME DIBATALKAN*\n\n• @${casinoo.Y.split("@")[0]} Membatalkan game`, mentions: [casinoo.Y] }, {quoted: m })
deleteCasino(m.chat)
}
if (m.sender == `${casinoo.Y}` && body.toLowerCase() == 'y') {
var angka1 = await randomNomor(10, 20)
var angka2 = await randomNomor(10, 20)
if (angka1 > angka2) {
starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 👑
• @${casinoo.Y.split('@')[0]} --> ${angka2} 🥈

Pemenang: [ @${casinoo.Z} ]
Mendapatkan: Rp ${nebal(casinoo.nominal)}`
ikann.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y]}, {quoted: m })
await addSaldo(`${casinoo.Z}@s.whatsapp.net`, nebal(casinoo.nominal))
await minSaldo(`${casinoo.Y}`, nebal(casinoo.nominal))
deleteCasino(m.chat)
} else if (angka1 < angka2) {
starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 🥈
• @${casinoo.Y.split('@')[0]} --> ${angka2} 👑

Pemenang: [ @${casinoo.Y.split('@')[0]} ]
Mendapatkan: Rp ${nebal(casinoo.nominal)}`
ikann.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y] }, {quoted: m })
await addSaldo(`${casinoo.Y}`, nebal(casinoo.nominal))
await minSaldo(`${casinoo.Z}@s.whatsapp.net`, nebal(casinoo.nominal))
deleteCasino(m.chat)
} else if (angka1 = angka2) {
starGame = `*🎰 GAME CASINO 💰*

• @${casinoo.Z} --> ${angka1} 📍
• @${casinoo.Y.split('@')[0]} --> ${angka2} 📍

Hasil draw, tidak ada pemenang!`
ikann.sendMessage(m.chat, { text: starGame, mentions: [casinoo.Z + "@s.whatsapp.net", casinoo.Y]}, { quoted: m })
deleteCasino(m.chat)
}}
}

if ((from in tebakgambar)) {
let { soal, jawaban, hadiah, waktu } = tebakgambar[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakgambar[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakgambar[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebakkalimat)) {
let { soal, jawaban, hadiah, waktu } = tebakkalimat[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakkalimat[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakkalimat[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebakkata)) {
let { soal, jawaban, hadiah, waktu } = tebakkata[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakkata[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakkata[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebaklirik)) {
let { soal, jawaban, hadiah, waktu } = tebaklirik[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebaklirik[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebaklirik[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebakanime)) {
let { soal, jawaban, hadiah, waktu } = tebakanime[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakanime[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakanime[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebaklagu)) {
let { soal, jawaban, hadiah, waktu } = tebaklagu[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebaklagu[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebaklagu[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in kuis)) {
let { soal, jawaban, hadiah, waktu } = kuis[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete kuis[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete kuis[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in siapakahaku)) {
let { soal, jawaban, hadiah, waktu } = siapakahaku[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete siapakahaku[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete siapakahaku[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebakkimia)) {
let { soal, jawaban, hadiah, waktu } = tebakkimia[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakkimia[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakkimia[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in tebakbendera)) {
let { soal, jawaban, hadiah, waktu } = tebakbendera[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete tebakbendera[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete tebakbendera[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in asahotak)) {
let { soal, jawaban, hadiah, waktu } = asahotak[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete asahotak[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete asahotak[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in susunkata)) {
let { soal, jawaban, hadiah, waktu } = susunkata[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete susunkata[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete susunkata[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in caklontong)) {
let { soal, jawaban, hadiah, waktu } = caklontong[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete caklontong[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete caklontong[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

if ((from in kuismath)) {
let { soal, jawaban, hadiah, waktu } = kuismath[m.chat]
if (body.toLowerCase().includes(jawaban) && !m.fromMe) {
await m.reply(`*JAWABAN BENAR*\nJawaban: ${jawaban}\nHadiah: 600 uang`);
tambahUang(600)
ikann.sendMessage(m.chat, {react: {text: '🔵', key: m.key}})
clearTimeout(waktu);
delete kuismath[m.chat];
} else if (!m.fromMe && m.text.includes('.nyerah')) {
ikann.sendMessage(m.chat, {react: {text: '🙂', key: m.key,}})
await ikann.sendMessage(m.chat, {text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`}, {quoted: m})
clearTimeout(waktu);
delete kuismath[m.chat];
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: {text: '🔴', key: m.key,}})}
}

const JwbTrue = (tebak, hadiah) => {
return`*🎮 ${tebak} 🎮*\n\nJawaban Benar! 🎉\n+ ${hadiah} Limit`
}
const waktuHabis = (jawaban) => {
return `*WAKTU HABIS!*\nJawaban: ${jawaban}`
}

if (tebakgame[m.chat] && !m.fromMe) {
let json = JSON.parse(JSON.stringify(tebakgame[m.chat][1]))
jawaban = json.jawaban.toLowerCase().trim()
if (body.toLowerCase() == jawaban && !m.fromMe) {
await addLimit(m.sender, tebakgame[m.chat][2]) 
await m.reply(JwbTrue("TEBAK GAME", tebakgame[m.chat][2]) + `\n\nKetik .tebakgame untuk bermain lagi...`)
clearTimeout(tebakgame[m.chat][3])
delete tebakgame[m.chat]
} else if (body.toLowerCase().includes('.nyerah', '. nyerah')) {
m.reply('Yahh, masa nyerah :)')
clearTimeout(tebakgame[m.chat][3])
delete tebakgame[m.chat]
} else if (!m.fromMe) {
ikann.sendMessage(m.chat, {react: { text: "🔴",key: m.key,}})
}}

function totalCase() {
try {
const script = fs.readFileSync('./ikann.js', 'utf-8')
const jumlah = (script.match(/case ['"`](.+?)['"`]:/g) || []).length
return jumlah
} catch (e) {
return 0
}
}

function totalPlugin() {
try {
const pluginDir = path.join(__dirname, './plugin')
const files = fs.readdirSync(pluginDir).filter(f => f.endsWith('.js'))

let total = 0
for (const file of files) {
const plugin = require(path.join(pluginDir, file))
const names = Array.isArray(plugin.name) ? plugin.name : [plugin.name]
total += names.length
}

return total
} catch (e) {
return 0
}
}
const totalFitur = totalPlugin() + totalCase()

const onlyOwn = () => {
m.reply(mess.owner)
}
const onlyPrem = () => {
m.reply(mess.prem)
}
const onlyGrup = () => {
m.reply(mess.grup)
}
const onlyPrivat = () => {
m.reply(mess.privat)
}
const onlyAdmin = () => {
m.reply(mess.admin)
}
const onlyBotAdmin = () => {
m.reply(mess.botadmin)
}
const onlyNo = () => {
m.reply(mess.no)
}

const onlyOp = () => {
m.reply(mess.op)
}
const onlyOr = () => {
m.reply(mess.or)
}
const onlyOb = () => {
m.reply(mess.ob)
}
const onlyOa = () => {
m.reply(mess.oa)
}

const example = (teks) => {
return `Contoh: ${p_c} ${teks}`
}

if (didyoumean && command) {
const commandList = getCommandListFromPlugins()
const threshold = 0.6

function getCommandListFromPlugins() {
const dir = path.join(__dirname, 'plugin')
let commands = []

try {
const files = fs.readdirSync(dir).filter(file => file.endsWith('.js'))
for (const file of files) {
const plugin = require(path.join(dir, file))
if (plugin && plugin.command) {
if (Array.isArray(plugin.command)) {
commands.push(...plugin.command)
} else {
commands.push(plugin.command)
}
}
}
} catch (e) {
console.error("Gagal membaca plugin:", e)
}

return commands
}

function levenshtein(a, b) {
const m = a.length, n = b.length
if (m === 0) return n
if (n === 0) return m
let dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
for (let i = 0; i <= m; i++) dp[i][0] = i
for (let j = 0; j <= n; j++) dp[0][j] = j
for (let i = 1; i <= m; i++) {
for (let j = 1; j <= n; j++) {
let cost = a[i - 1] === b[j - 1] ? 0 : 1
dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
}
}
return dp[m][n]
}

function similarity(a, b) {
let maxLength = Math.max(a.length, b.length)
if (maxLength === 0) return 1
return (maxLength - levenshtein(a, b)) / maxLength
}

let bestMatch = ''
let highestSim = 0

for (const c of commandList) {
let sim = similarity(command.toLowerCase(), c.toLowerCase())
let lengthDiff = Math.abs(command.length - c.length)
if (sim > highestSim && lengthDiff <= 1) {
highestSim = sim
bestMatch = c
}
}

let percentage = parseInt(highestSim * 100)

if (highestSim >= threshold && command.toLowerCase() !== bestMatch.toLowerCase()) {
let response = `🚫 *Command tidak ditemukan:*\n> \`${prefix + command}\`\n\n💡 Mungkin maksud kamu:\n\n• ${prefix + bestMatch}\n• Kemiripan: ${percentage}%`

const buttons = [
{
buttonId: `${prefix + bestMatch} ${text || ''}`.trim(),
buttonText: { displayText: `${prefix + bestMatch}` },
type: 1
}
]

await ikann.sendMessage(m.chat, {
text: response,
footer: 'Did you mean',
buttons: buttons,
headerType: 1,
viewOnce: true
}, { quoted: m })
}
}

const chFilePath = path.join(__dirname, 'data/ch.json')

function getChList() {
try {
if (!fs.existsSync(chFilePath)) return []
const data = fs.readFileSync(chFilePath)
return JSON.parse(data)
} catch (err) {
console.error('Gagal baca ch.json:', err)
return []
}
}

function updateChList(newArray) {
try {
fs.writeFileSync(chFilePath, JSON.stringify(newArray, null, 2))
return true
} catch (err) {
console.error('Gagal tulis ch.json:', err)
return false
}
}

async function backup() {
const _id = require('crypto').randomBytes(9).toString('hex').toUpperCase();
const __id = _id
try {
m.reply('Mengumpulkan semua file ke folder...')
m.reply('Sukses backup script.');
const {
execSync
} = require("child_process");
const ls = (await execSync("ls")).toString().split("\n").filter((pe) =>
pe != "node_modules" &&
pe != "session" &&
pe != "package-lock.json" &&
pe != "yarn.lock" &&
pe != "");
const exec = await execSync(`zip -r Backup${__id}.zip ${ls.join(" ")}`);
await ikann.sendMessage( m.isGroup ? owner + '@s.whatsapp.net' : from, {
document: await fs.readFileSync(`./Backup${__id}.zip`),
mimetype: "application/zip",
fileName: `Backup${__id}.zip`,
}, {
quoted: m
});
await execSync(`rm -rf Backup${__id}.zip`);
} catch (err) {
m.reply('Terjadi kesalahan' + err)
}
}

const fileSewa = path.join(__dirname, 'sewa.json')
// ====== Helper Sewa ======
function loadSewa() {
  try {
    let data = fs.readFileSync(fileSewa, 'utf8')
    return JSON.parse(data)
  } catch {
    return []
  }
}

function saveSewa(data) {
  fs.writeFileSync(fileSewa, JSON.stringify(data, null, 2))
}

// Auto cek expired
async function autoCheckExpired(ikann) {
  setInterval(async () => {
    let dataArray = loadSewa()
    let now = Date.now()
    let changed = false

    for (let i = dataArray.length - 1; i >= 0; i--) {
      let data = dataArray[i]
      if (data.expired <= now) {
        try {
          await ikann.sendMessage(data.id, { text: '❌ Masa sewa bot sudah habis, bot akan keluar dari grup.' })
          await ikann.groupLeave(data.id)
        } catch (e) {
          console.log(`Gagal keluar dari grup ${data.id}:`, e)
        }
        dataArray.splice(i, 1)
        changed = true
      }
    }

    if (changed) saveSewa(dataArray)
  }, 60 * 1000) // cek tiap 1 menit
}

// ========== Function Rpg & Database ========== //
global.db.data.cooldowns = global.db.data.cooldowns || {}

try {
const currentTimee = Date.now()
let isNumber = x => typeof x === 'number' && !isNaN(x)
let user = global.db.data.users[m.sender]
if (typeof user !== 'object') global.db.data.users[m.sender] = {}
if (user) {
if (!isNumber(user.exp)) user.exp = 0
if (!isNumber(user.level)) user.level = 1
if (!isNumber(user.money)) user.money = 0
if (!isNumber(user.energy)) user.energy = 50
if (!isNumber(user.lastdaily)) user.lastdaily = 0
if (!isNumber(user.lastmisi)) user.lastmisi = 0
if (!isNumber(user.lastmining)) user.lastmining = 0
if (!isNumber(user.botol)) user.botol = 0
if (!isNumber(user.kaleng)) user.kaleng = 0
if (!isNumber(user.gelas)) user.gelas = 0
if (!isNumber(user.kardus)) user.kardus = 0
if (!isNumber(user.plastik)) user.plastik = 0
if (!isNumber(user.lastheal)) user.lastheal = 0
if (!isNumber(user.lastdungeon)) user.lastdungeon = 0
if (!isNumber(user.sword)) user.sword = 0
if (!isNumber(user.armor)) user.armor = 0
if (!isNumber(user.pickaxe)) user.pickaxe = 0
if (!isNumber(user.sworddurability)) user.sworddurability = 0
if (!isNumber(user.pickaxedurability)) user.pickaxedurability = 0
if (!isNumber(user.armordurability)) user.armordurability = 0
if (!isNumber(user.fishingroddurability)) user.fishingroddurability = 0
if (!isNumber(user.umpan)) user.umpan = 0
if (!isNumber(user.lastumpan)) user.lastumpan = 0
if (!isNumber(user.heath)) user.heath = 100
if (!isNumber(user.potion)) user.potion = 0
if (!isNumber(user.trash)) user.trash = 0
if (!isNumber(user.wood)) user.wood = 0
if (!isNumber(user.rock)) user.rock = 0
if (!isNumber(user.string)) user.string = 0
if (!isNumber(user.iron)) user.iron = 0
if (!isNumber(user.gold)) user.gold = 0
if (!isNumber(user.diamond)) user.diamond = 0
if (!isNumber(user.emerald)) user.emerald = 0
if (!isNumber(user.upgrader)) user.upgrader = 0
if (!isNumber(user.bibitanggur)) user.bibitanggur = 0
if (!isNumber(user.bibitmangga)) user.bibitmangga = 0
if (!isNumber(user.bibitpisang)) user.bibitpisang = 0
if (!isNumber(user.bibitapel)) user.bibitapel = 0
if (!isNumber(user.bibitjeruk)) user.bibitjeruk = 0
if (!isNumber(user.anggur)) user.anggur = 0
if (!isNumber(user.mangga)) user.mangga = 0
if (!isNumber(user.pisang)) user.pisang = 0
if (!isNumber(user.apel)) user.apel = 0
if (!isNumber(user.jeruk)) user.jeruk = 0
if (!isNumber(user.lastmulung)) user.lastmulung = 0
if (!isNumber(user.gandum)) user.gandum = 0
if (!isNumber(user.minyak)) user.minyak = 0
if (!isNumber(user.garam)) user.garam = 0
if (!isNumber(user.common)) user.common = 0
if (!isNumber(user.uncommon)) user.uncommon = 0
if (!isNumber(user.mythic)) user.mythic = 0
if (!isNumber(user.legendary)) user.legendary = 0
if (!isNumber(user.fishingrod)) user.fishingrod = 0
if (!isNumber(user.pet)) user.pet = 0
if (!isNumber(user.petfood)) user.petfood = 0
if (!isNumber(user.horse)) user.horse = 0
if (!isNumber(user.cat)) user.cat = 0
if (!isNumber(user.dog)) user.dog = 0
if (!isNumber(user.fox)) user.fox = 0
if (!isNumber(user.robo)) user.robo = 0
if (!isNumber(user.steak)) user.steak = 0
if (!isNumber(user.ayam_goreng)) user.ayam_goreng = 0
if (!isNumber(user.ribs)) user.ribs = 0
if (!isNumber(user.roti)) user.roti = 0
if (!isNumber(user.udang_goreng)) user.udang_goreng = 0
if (!isNumber(user.bacon)) user.bacon = 0
if (!isNumber(user.kepiting)) user.kepiting = 0
if (!isNumber(user.lobster)) user.lobster = 0
if (!isNumber(user.udang)) user.udang = 0
if (!isNumber(user.cumi)) user.cumi = 0
if (!isNumber(user.gurita)) user.gurita = 0
if (!isNumber(user.buntal)) user.buntal = 0
if (!isNumber(user.dory)) user.dory = 0
if (!isNumber(user.orca)) user.orca = 0
if (!isNumber(user.lumba)) user.lumba = 0
if (!isNumber(user.paus)) user.paus = 0
if (!isNumber(user.atm)) user.atm = 0
if (!isNumber(user.hiu)) user.hiu = 0
if (!isNumber(user.phoenix)) user.phoenix = 0
if (!isNumber(user.bank)) user.bank = 0
// ========================================== \\
if (!('banned' in user)) user.banned = false
} else global.db.data.users[m.sender] = {
banned: false,
// ========================================== \\
exp: 0,
level: 1,
money: 0,
energy: 50,
lastdaily: 0,
lastmisi: 0,
lastmining: 0,
botol: 0,
kaleng: 0,
gelas: 0,
kardus: 0,
plastik: 0,
lastheal: 0,
lastdungeon: 0,
sword: 0,
armor: 0,
pickaxe: 0,
sworddurability: 0,
pickaxedurability: 0,
armordurability: 0,
fishingroddurability: 0,
umpan: 0,
lastumpan: 0,
heath: 100,
potion: 0,
trash: 0,
wood: 0,
rock: 0,
string: 0,
iron: 0,
gold: 0,
diamond: 0,
emerald: 0,
upgrader: 0,
bibitanggur: 0,
bibitmangga: 0,
bibitpisang: 0,
bibitapel: 0,
bibitjeruk: 0,
anggur: 0,
mangga: 0,
pisang: 0,
apel: 0,
jeruk: 0,
lastmulung: 0,
gandum: 0,
minyak: 0,
garam: 0,
common: 0,
uncommon: 0,
mythic: 0,
legendary: 0,
fishingrod: 0,
pet: 0,
petfood: 0,
horse: 0,
cat: 0,
dog: 0,
fox: 0,
robo: 0,
steak: 0,
ayam_goreng: 0,
ribs: 0,
roti: 0,
udang_goreng: 0,
bacon: 0,
kepiting: 0,
lobster: 0,
udang: 0,
cumi: 0,
gurita: 0,
buntal: 0,
dory: 0,
orca: 0,
lumba: 0,
paus: 0,
atm: 0,
hiu: 0,
phoenix: 0,
bank: 0
}
let chats = global.db.data.chats[m.chat]
if (typeof chats !== 'object') global.db.data.chats[m.chat] = {}
if (chats) {
if (!('antilink' in chats)) chats.antilink = false
if (!('antilinkgc' in chats)) chats.antilink = false
if (!('antilinkch' in chats)) chats.antilink = false
if (!('antitoxic' in chats)) chats.antitoxic = false
if (!('antitagsw' in chats)) chats.antitagsw = false
if (!('warnings' in chats)) chats.warnings = {}
if (!('welcome' in chats)) chats.welcome = false
if (!('antihidetag' in chats)) chats.antihidetag = false
if (!('antipromosi' in chats)) chats.antipromosi = {
aktif: false,
list: []
}
} else global.db.data.chats[m.chat] = {
antilink: false,
antilinkgc: false,
antilinkch: false,
antitoxic: false,
antitagsw: false,
warnings: {},
welcome: false,
antihidetag: false,
antipromosi: {
aktif: false,
list: []
}
}
fs.writeFileSync('./data/db/database.json', JSON.stringify(global.db.data, null, 2))
} catch(err) {
console.log('')
}

function item(sword, armor, health, prefix) {
let msg = '*PERALATAN TIDAK MEMADAI*\n'
if (sword < 1) msg += `\n⚔️ Kamu butuh *Sword* - gunakan perintah *${prefix}craft sword*`
if (armor < 1) msg += `\n🛡️ Kamu butuh *Armor* - gunakan perintah *${prefix}craft armor*`
if (health < 90) msg += `\n❤️ Nyawamu terlalu rendah - gunakan *${prefix}heal* untuk mengisi nyawa`
return msg
}

function isNumber(x) {
return typeof x === 'number' && !isNaN(x)
}

const getRandom = (ext) => {
return `${Math.floor(Math.random() * 10000)}${ext}`
}

function getTime(cooldown, date) {
let elapsed = new Date() - date
let remaining = cooldown - elapsed
return clockString(remaining)
}

function clockString(ms) {
let y = Math.floor(ms / 31536000000)
let d = Math.floor(ms / 86400000) % 365
let h = Math.floor(ms / 3600000) % 24
let m = Math.floor(ms / 60000) % 60
let s = Math.floor(ms / 1000) % 60
return [
y ? `🍰 ${y} Tahun` : '',
d ? `🍪 ${d} Hari` : '',
h ? `🍡 ${h} Jam` : '',
m ? `🍭 ${m} Menit` : '',
s ? `🍫 ${s} Detik` : ''
].filter(Boolean).join(' ')
}
function toRupiah(angka) {
var saldo = '';
var angkarev = angka.toString().split('').reverse().join('');
for (var i = 0; i < angkarev.length; i++)
if (i % 3 == 0) saldo += angkarev.substr(i, 3) + '.';
return '' + saldo.split('', saldo.length - 1).reverse().join('');
}

function pickRandom(list) {
return list[Math.floor(Math.random() * list.length)];
}

function randomKarakter(jumlah) {
const huruf = 'abcdefghijklmnopqrstuvwxyz'
let hasil = ''
for (let i = 0; i < jumlah; i++) {
const indexAcak = Math.floor(Math.random() * huruf.length);
let hurufAcak = huruf[indexAcak];
hurufAcak = Math.random() < 0.5 ? hurufAcak.toUpperCase() : hurufAcak;
hasil += hurufAcak;
}
return hasil;
}

const fileWelcome = './data/welcome.json';
async function loadWelcomeData() {
if (!fs.existsSync(fileWelcome)) {
fs.writeFileSync(fileWelcome, '{}', 'utf-8');
}
const raw = fs.readFileSync(fileWelcome);
return JSON.parse(raw);
}

async function saveWelcomeData(data) {
fs.writeFileSync(fileWelcome, JSON.stringify(data, null, 2));
}

// ========== Function Grup ========== //
if (m.isGroup && global.db.data.chats[m.chat].antipromosi.aktif && Array.isArray(global.db.data.chats[m.chat].antipromosi.list) && global.db.data.chats[m.chat].antipromosi.list.length > 0) {
const isiPesan = (m.text || m.message?.conversation || '').toLowerCase()
const listKata = global.db.data.chats[m.chat].antipromosi.list
for (let kata of listKata) {
if (isiPesan.includes(kata)) {
if (!isBotAdmins) return !0
if (isAdmins) return !0
if (isOwner) return !0

await ikann.sendMessage(m.chat, {
delete: {
remoteJid: m.chat,
fromMe: false,
id: m.key.id,
participant: m.key.participant || m.sender
}
})
break
}
}
}

if (!global.listenerRegistered) {
global.listenerRegistered = true;

const fileDeteksi = './data/deteksi.json';
if (!fs.existsSync(fileDeteksi)) {
fs.writeFileSync(fileDeteksi, JSON.stringify({ events: [] }, null, 2));
}

ikann.ev.on('group-participants.update', async (anu) => {
try {
const groupId = anu.id;
const participants = anu.participants || [];
const author = anu.author || '';
const metadata = await ikann.groupMetadata(groupId);
const groupName = metadata.subject || 'Grup';

// Load data welcome dari JSON external dan fallback ke global.db
const dataWelcome = await loadWelcomeData();
const groupData = dataWelcome[groupId] || {};
const welcomeEnabled = groupData.isWelcome || global.db.data.chats[groupId]?.welcome;
const goodbyeEnabled = groupData.isGoodbye || global.db.data.chats[groupId]?.welcome;

if (!welcomeEnabled && !goodbyeEnabled) return;

// Anti-spam: baca deteksi.json
const detectionData = JSON.parse(fs.readFileSync(fileDeteksi));
const currentTime = Date.now();
detectionData.events = detectionData.events.filter(event => currentTime - event.timestamp < 5000);

for (let num of participants) {
const eventId = `${groupId}_${num}_${anu.action}`;
if (detectionData.events.some(event => event.id === eventId)) {
console.log(`[Spam Blokir] ${num} di ${groupId}`);
continue;
}
detectionData.events.push({ id: eventId, timestamp: currentTime });

// Ambil foto profil
let avatarUrl;
try {
avatarUrl = await ikann.profilePictureUrl(num, 'image');
} catch {
avatarUrl = 'https://files.catbox.moe/nwvkbt.png';
}

let captionText = '';
let type = '';
let imageUrl = '';

if (anu.action === 'add' && welcomeEnabled) {
type = 'welcome';
let teks = groupData.welcome || tekswelcome || 'Welcome @user\n\nGrup: @group';
captionText = teks
.replace(/@user/g, `@${num.split('@')[0]}`)
.replace(/@group/g, groupName);
}

if (anu.action === 'remove' && goodbyeEnabled) {
type = 'goodbye';
let teks = groupData.goodbye || teksgoodbye || 'Goodbye @user\n\nGrup: @group';
captionText = teks
.replace(/@user/g, `@${num.split('@')[0]}`)
.replace(/@group/g, groupName);
}

if (type && captionText) {
// Buat URL API welcome image
const params = new URLSearchParams({
name: groupName,
profile: avatarUrl,
background: 'https://telegra.ph/file/ce0d92af0f361dd51a6ea.png',
type
}).toString();

imageUrl = `https://editor.vreden.my.id/notify?${params}`;
const mentions = [num];
if (author && author !== num) mentions.push(author);

await ikann.sendMessage(groupId, {
image: { url: imageUrl },
caption: captionText,
mentions
});

console.log(`[✅ ${type}] Kirim untuk @${num.split('@')[0]} di ${groupId}`);
}
}

// Simpan deteksi untuk anti-spam
fs.writeFileSync(fileDeteksi, JSON.stringify(detectionData, null, 2));
} catch (err) {
console.log('[❌ Group Update Error]', err);
}
});
}

if (db.data.chats[m.chat].antihidetag) {
const mentionsCount = m.mentionedJid ? m.mentionedJid.length : 0
const allMembers = await ikann.groupMetadata(m.chat)
const isHidetag = mentionsCount > 0 && m.mentionedJid.length >= allMembers.participants.length - 1

if (isHidetag && !isOwner) {
await ikann.sendMessage(m.chat, { delete: m.key })
}
}

if (db.data.chats[m.chat].antilink) {
if (budy.match('chat.whatsapp|wa.me|whatsapp.com|t.me|https|http|www.')) {
if (!isBotAdmins) return !0
if (isAdmins) return !0
if (isOwner) return !0
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.key.participant }})
await ikann.groupParticipantsUpdate(m.chat, [m.sender], 'delete')
}}

if (db.data.chats[m.chat].antilinkgc) {
if (budy.match('chat.whatsapp')) {
if (!isBotAdmins) return !0
if (isAdmins) return !0
if (isOwner) return !0
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.key.participant }})
await ikann.groupParticipantsUpdate(m.chat, [m.sender], 'delete')
}}

if (db.data.chats[m.chat].antilinkch) {
if (budy.match('whatsapp.com|channel')) {
if (!isBotAdmins) return !0
if (isAdmins) return !0
if (isOwner) return !0
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.key.participant }})
await ikann.groupParticipantsUpdate(m.chat, [m.sender], 'delete')
}}

if ((m.mtype === "groupStatusMentionMessage" || m.message?.groupStatusMentionMessage) && db.data.chats[m.chat].antitagsw) {
if (!isBotAdmins) return
if (isAdmins || isOwner) return
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: m.sender }})
}

if (db.data.chats[m.chat].antitoxic) {
const budy = m.message.conversation || "";
const toxicWords = ['babi', 'ajg', 'anjing', 'mmk', 'mmek','memk','memek', 'kntl', 'kontl', 'kntol', 'puqi', 'puqimak', 'ppk', 'ppq', 'pepek', 'ppek', 'ppeq', 'jembud', 'jembut', 'jmbt', 'jmbd', 'jemboed', 'jemboet', 'jmbod', 'jmbud', 'jmbut', 'jmbot', 'bangsat', 'bangke', 'pantek', 'bgsat', 'bngsat', 'bgst', 'bgke', 'bngke', 'pntk', 'pntek', 'pantk', 'gblk', 'gblok', 'goblok', 'gblg', 'gblog', 'goblog', 'kintil', 'mimik', 'raimu', 'fefek', 'ngtd', 'ngntod', 'ngentd', 'ngentod', 'ngntt', 'ngntot', 'mgentt', 'ngentot', 'njing', 'jing', 'pussy', 'dick', 'stupid', 'dog', 'titit', 'titid', 'ttid', 'ttit', 'tytyd', 'tytyt', 'kontol', 'pepeq', 'koncol', 'ngentit', 'nying', 'dongo', 'tolol'];
const maxWarnings = 5;
if (toxicWords.some(word => budy.toLowerCase().includes(word))) {
db.data.chats[m.chat].warnings = db.data.chats[m.chat].warnings || {};
db.data.chats[m.chat].warnings[sender] = (db.data.chats[m.chat].warnings[sender] || 0) + 1;
const warnings = db.data.chats[m.chat].warnings[sender];
await ikann.sendMessage(m.chat, { text: 
`📮 *Kata-Kata Toxic Terdeteksi*

- Warning: ${warnings}/${maxWarnings}

*Jika warning mencapai ${maxWarnings}, kamu akan dikeluarkan dari grup.*
`}, {quoted: m});
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: sender } });
if (warnings >= maxWarnings) {
await ikann.sendMessage(m.chat, { text: 
`📮 *Kata-Kata Toxic Terdeteksi*

- Warning: ${warnings}/${maxWarnings}

*Kamu kena kick karna sudah 5x berkata kasar!*`}, {quoted: m});
await ikann.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: false, id: m.key.id, participant: sender } });
await ikann.groupParticipantsUpdate(m.chat, [sender], 'remove');
delete db.data.chats[m.chat].warnings[sender];
}}
}
// ========== Function Bot ========== //
if (isCmd && !isOwner && !m.key.fromMe) {
if (db.data.users[m.sender].banned) return m.reply('Kamu telah dibanned!')
}

if (command && global.autoread) {
const readkey = { remoteJid: m.chat, id: m.key.id, participant: m.isGroup ? m.key.participant : undefined }
await ikann.readMessages([readkey]); }

if (command && !m.key.fromMe && global.antispam) {
if (antispam.isFiltered(m.sender)) return m.reply('*( Anti Spam )* Tolong berikan jeda 5 detik.')
antispam.addFilter(m.sender)
}
// ========== Function Global ========== //
global.API = (name, path = '/', query = {}, apikeyqueryname) => (name in global.apis.link ? global.apis.link[name] : name) + path + (query || apikeyqueryname ? '?' + new URLSearchParams(Object.entries({
...query, ...(apikeyqueryname ? {
[apikeyqueryname]: global.apis.keys[name in global.apis.link ? global.apis.link[name] : name]
} : {})
})) : '')

global.scrape = require('./lib/general/scrape');

switch (command) {

case 'menu': {
let teks = `│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.9
│️•ʙᴀɪʟᴇʏꜱ : ɪᴢᴜᴍɪ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•
`

let bet = {
title: 'sᴇʟᴇᴄᴛ ᴛʜɪs ᴍᴇɴᴜ',
sections: [
{
title: `List menu yang sering dipakai`, 
highlight_label: `Populer`,
rows: [
{
title: "All Menu",
description: "Menampilkan All Menu",
id: `${_p}allmenu`, 
},
]},
{
title: `List menu yang dipisahkan`, 
highlight_label: ``,
rows: [
{
title: "Game Menu",
description: "Menampilkan Game Menu",
id: `${_p}gamemenu`, 
},
{
title: "Rpg Menu",
description: "Menampilkan Rpg Menu",
id: `${_p}rpgmenu`, 
},
{
title: "Main Menu",
description: "Menampilkan Main Menu",
id: `${_p}mainmenu`, 
},
{
title: "Search Menu",
description: "Menampilkan Search Menu",
id: `${_p}searchmenu`, 
},
{
title: "Grup Menu",
description: "Menampilkan Grup Menu",
id: `${_p}grupmenu`, 
},
{
title: "Download Menu",
description: "Menampilkan Download Menu",
id: `${_p}downloadmenu`, 
},
{
title: "Owner Menu",
description: "Menampilkan Owner Menu",
id: `${_p}onwermenu`, 
},
{
title: "Tools Menu",
description: "Menampilkan Tools Menu",
id: `${_p}toolsmenu`, 
},
{
title: "Ai Menu",
description: "Menampilkan Ai Menu",
id: `${_p}aimenu`, 
},
{
title: "Others Menu",
description: "Menampilkan Others Menu",
id: `${_p}othersmenu`, 
},
{
title: "Stalk Menu",
description: "Menampilkan Stalk Menu",
id: `${_p}stalkmenu`, 
},
{
title: "Cpanel Menu",
description: "Menampilkan Cpanel Menu",
id: `${_p}cpanelmenu`, 
},
{
title: "Buy Menu",
description: "Menampilkan Buy Menu",
id: `${_p}buymenu`, 
},
{
title: "Jpm Menu",
description: "Menampilkan Jpm Menu",
id: `${_p}jpmmenu`, 
},
{
title: "Maker Menu",
description: "Menampilkan Maker Menu",
id: `${_p}makermenu`, 
},
{
title: "Push Menu",
description: "Menampilkan Push Menu",
id: `${_p}pushmenu`, 
},
]},
]
}

let msg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: global.chjid,
newsletterName: 'ɪᴋᴀɴɴɴᴇᴡ - ᴜᴘᴅᴀᴛᴇ',
serverMessageId: null,
},
businessMessageForwardInfo: {
businessOwnerJid: ikann.decodeJid(ikann.user.id)
},
externalAdReply: {
title: global.lengkap,
body: `Wʜᴀᴛᴀᴘᴘ - Bᴏᴛs ʙʏ ${ownername}`,
thumbnailUrl: thum169,
sourceUrl: '',
mediaType: 1,
renderLargerThumbnail: true
}
},
body: proto.Message.InteractiveMessage.Body.create({
text: teks
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: ``
}),
header: proto.Message.InteractiveMessage.Header.create({
title: ``,
thumbnailUrl: thum169,
gifPlayback: true,
subtitle: "",
hasMediaAttachment: true,
...(await prepareWAMessageMedia({
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
mimetype: "image/png",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
fileName: `ɪᴋᴀɴɴɴᴇᴡ`,
}, {
upload: ikann.waUploadToServer
}))
}),
gifPlayback: true,
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "single_select",
"buttonParamsJson": JSON.stringify(bet)
},
{
"name": "quick_reply",
"buttonParamsJson": `{\"display_text\":\"sᴄʀɪᴘᴛ\",\"id\":\"${_p}sc\"}`
},
{
"name": "cta_url",
"buttonParamsJson": `{"display_text":"ɪɴғᴏʀᴍᴀᴛɪᴏɴ","url":"https://whatsapp.com/channel/0029Vb6BnbsB4hdNFnu4gv3d","merchant_url":"https://www.google.com"}`
}
],
}), })}
}}, {quoted: m })
await delay(500);
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
sendAudio(m.chat, 'https://files.catbox.moe/r3vl8a.mp3', m)
}
break

case 'allmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${gamemenu}

${rpgmenu}

${mainmenu}

${searchmenu}

${grupmenu}

${ownermenu}

${toolsmenu}

${aimenu}

${othersmenu}

${stalkmenu}

${cpanelmenu}

${buymenu}

${jpmmenu}

${downloadmenu}

${makermenu}
`

await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'gamemenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${gamemenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'rpgmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${rpgmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'mainmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${mainmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'searchmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${searchmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'grupmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${grupmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'downloadmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${downloadmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'ownermenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${ownermenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'toolsmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${toolsmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'aimenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${aimenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'othersmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${othersmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'stalkmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${stalkmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'cpanelmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${cpanelmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'buymenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${buymenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'jpmmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${jpmmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'pushmenu': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${pushmenu}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

case 'maker': {
let ptext = `╭────────────────────•
│ *‎${m2}</> I N F O - B O T </>${m2}*
╭────────────────────•
│•ʙᴏᴛ ɴᴀᴍᴇ : ɪᴋᴀɴɴ - ᴍᴅ
│•ᴠᴇʀꜱɪᴏɴ : 1.8
│️•ʙᴀɪʟᴇʏꜱ : ᴡʜɪꜱᴋᴇʏꜱᴏᴄᴋᴇᴛꜱ
│️•ᴏᴡɴᴇʀ : ɪᴋᴀɴɴ
╰────────────────────•
│ *‎${m2}</> I N F O - U S R </>${m2}*
╭──────────────────•
│•ɴᴀᴍᴀ: ${pushname || "anak haram"}
│•ꜱᴛᴀᴛᴜꜱ: ${isOwner ? 'ᴅᴇᴠᴇʟᴏᴘᴇʀ':'ᴜꜱᴇʀ'}
│•ᴘʀᴇᴍɪᴜᴍ: ${isPremium ? 'ʏᴇꜱ':'ɴᴏ'}
│•ʟɪᴍɪᴛ: ᴜɴʟɪᴍɪᴛᴇᴅ
╰──────────────────•

${maker}
`
await ikann.sendMessage(m.chat, {
buttons: [
{
buttonId: `.menu`,
buttonText: { displayText: 'Back to menu' },
type: 1
}
],
headerType: 1,
viewOnce: true,
document: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileName: `sepebw`,
mimetype: "pdf",
jpegThumbnail: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
fileLength: 0,
caption: ptext,
contextInfo: {
 isForwarded: true, 
 mentionedJid: [m.sender], 
 forwardedNewsletterMessageInfo: {
 newsletterJid: global.chjid + '@newsletter',
 newsletterName: global.namaSaluran
 },
externalAdReply: {
title: `${botname} - ${versi}`,
body: `King IkannNew`,
thumbnailUrl: thum169,
sourceUrl: linkSaluran,
mediaType: 1,
}
}}, { quoted: m })
await delay(1000);
}
break

// ==== Game Menu
case 'family100':
case 'f100': {
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/family100.json')));
console.log('Jawaban: ' + jawaban)
let famil = []
for (let i of jawaban) {
let fefsh = i.split('/') ? i.split('/')[0] : i
let iuhbs = fefsh.startsWith(' ') ? fefsh.replace(' ', '') : fefsh
let axsfh = iuhbs.endsWith(' ') ? iuhbs.replace(iuhbs.slice(-1), '') : iuhbs
famil.push(axsfh.toLowerCase())
}
await m.reply(`*GAME FAMILY 100*\n\nSoal: ${soal}\nTotal jawaban: ${jawaban.length}\n\nWaktu: ${gamewaktu} detik`)
family100[from] = {
soal: soal,
jawaban: famil,
hadiah: randomNomor(10, 20),
waktu: setTimeout(async function () {
let jwb = family100[from].jawaban
if (from in family100) {
let teks = `*WAKTU HABIS!*\nJawaban yang belum terjawab:\n`
for (let i of jwb) {
teks += `\n${i}`
}
m.reply(teks)
delete family100[from];
};
}, gamewaktu * 1000)
}
}
break

case 'ttt':
case 'ttc':
case 'tictactoe': {
if (!m.isGroup) return onlyGrup()
let TicTacToe = require("./lib/game/tictactoe")
this.game = this.game ? this.game : {}
if (Object.values(this.game).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))) return m.reply('Kamu masih didalam game!')
let room = Object.values(this.game).find(room => room.state === 'WAITING' && (text ? room.name === text : true))
if (room) {
m.reply('Lawan bermain ditemukan!')
room.o = m.chat
room.game.playerO = m.sender
room.state = 'PLAYING'
let arr = room.game.render().map(v => {
return {
X: '❌',
O: '⭕',
1: '1️⃣',
2: '2️⃣',
3: '3️⃣',
4: '4️⃣',
5: '5️⃣',
6: '6️⃣',
7: '7️⃣',
8: '8️⃣',
9: '9️⃣',
} [v]
})
let str = `Room ID: ${room.id}

${arr.slice(0, 3).join('')}
${arr.slice(3, 6).join('')}
${arr.slice(6).join('')}

Menunggu @${room.game.currentTurn.split('@')[0]}

Ketik .nyerah untuk menyerah`
if (room.x !== room.o) await ikann.sendText(room.x, str, m, {
mentions: parseMention(str)
})
await ikann.sendText(room.o, str, m, {
mentions: parseMention(str)
})
} else {
room = {
id: 'tictactoe-' + (+new Date),
x: m.chat,
o: '',
game: new TicTacToe(m.sender, 'o'),
state: 'WAITING'
}
if (text) room.name = text
m.reply('Menunggu lawan bermain' + (text ? ` mengetik command dibawah ini ${prefix+command} ${text}` : ''))
this.game[room.id] = room
}
}
break

case 'delttt':
case 'delttc':
case 'deltictactoe': {
let roomnya = Object.values(this.game).find(room => room.id.startsWith('tictactoe') && [room.game.playerX, room.game.playerO].includes(m.sender))
if (!roomnya) return m.reply(`Kamu sedang tidak bermain tictactoe!`)
delete this.game[roomnya.id]
m.reply(`Game tictactoe telah diakhiri!`)
}
break

case 'tebakbom':
case 'petakbom': {
if (petakbom[m.sender]) return m.reply(`Sesi game mu belum terselesaikan, lanjutkan:\n\n${petakbom[sender].board.join("")}\n\nKetik ${_p}delpetakbom untuk menghapus sesi game`);

function shuffle(array) {
return array.sort(() => Math.random() - 0.5);
}
petakbom[m.sender] = {
petak: shuffle([0, 0, 0, 2, 0, 2, 0, 2, 0]),
board: ["1️⃣", "2️⃣", "3️⃣", "4️⃣", "5️⃣", "6️⃣", "7️⃣", "8️⃣", "9️⃣"],
bomb: 3,
lolos: 6,
pick: 0,
hadiah: randomNomor(5000, 10000),
nyawa: ["❤️", "❤️", "❤️"]
};
await m.reply(`*PETAK BOM*

${petakbom[m.sender].board.slice(0, 3).join("")}
${petakbom[m.sender].board.slice(3, 6).join("")}
${petakbom[m.sender].board.slice(6).join("")}

Pillih angka diatas tetapi berhati-hati
lah, karena ada bom!

Bomb: ${petakbom[m.sender].bomb}
Nyawa: ${petakbom[m.sender].nyawa.join("")}`);
}
break

case 'delpetakbom': {
if (!(m.sender in petakbom)) return m.reply(`Kamu sedang tidak bermain petakbom!`)
delete petakbom[m.sender];
m.reply(`Game petakbom telah diakhiri!`)
}
break

case 'tebakgambar': {
if (from in tebakgambar) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
img,
jawaban,
deskripsi
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakgambar.json')));
console.log('Jawaban: ' + jawaban)
var teks1 = `*GAME TEBAK GAMBAR*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nDeskripsi: ${deskripsi}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
await ikann.sendMessage(from, {
image: {
url: img
},
caption: teks1
}, {
quoted: m
})
tebakgambar[from] = {
soal: img,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakgambar[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebakgambar[from].jawaban}`);
delete tebakgambar[from];
}, gamewaktu * 1000)
}
}
break

case 'tebakkalimat': {
if (from in tebakkalimat) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkalimat.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME TEBAK KALIMAT*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
tebakkalimat[from] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakkalimat[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal: ${soal}\n\nAdalah: ${jawaban}`);
delete tebakkalimat[from];
}, gamewaktu * 1000)
}
}
break

case 'tebakkata': {
if (from in tebakkata) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkata.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME TEBAK KATA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
tebakkata[from] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakkata[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal: ${soal}\n\nAdalah: ${jawaban}`);
delete tebakkata[from];
}, gamewaktu * 1000)
}
}
break

case 'tebaklirik': {
if (from in tebaklirik) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebaklirik.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME TEBAK LIRIK*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
tebaklirik[from] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebaklirik[from]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete tebaklirik[from];
}, gamewaktu * 1000)
}
}
break

case 'tebakanime': {
if (from in tebakanime) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
image,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakanime.json')));
console.log('Jawaban: ' + jawaban)
var teks1 = `*GAME TEBAK ANIME*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
await ikann.sendMessage(from, {
image: {
url: image
},
caption: teks1
}, {
quoted: m
})
tebakanime[m.chat] = {
soal: image,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakanime[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebakanime[m.chat].jawaban}`);
delete tebakanime[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'tebaklagu': {
if (from in tebaklagu) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
artis,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebaklagu.json')));
console.log('Jawaban: ' + jawaban)
if (jawaban.toLowerCase() == 'Audio tidak ditemukan, silahkan request ulang!') return m.reply('Terjadi kesalahan')
var teks1 = `*GAME TEBAK LAGU*\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nArtis: ${artis}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`
ikann.sendMessage(from, {
audio: {
url: soal
},
mimetype: 'audio/mpeg',
ptt: true
}, {
quoted: m
})
await ikann.sendMessage(from, {
text: teks1
}, {
quoted: m
})
tebaklagu[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebaklagu[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban: ${tebaklagu[m.chat].jawaban}`);
delete tebaklagu[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'kuis': {
if (from in kuis) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/kuis.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME KUIS*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
kuis[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (kuis[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete kuis[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'tebakkimia': {
if (from in tebakkimia) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakkimia.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME TEBAK KIMIA*\nSoal: ${soal}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
tebakkimia[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakkimia[m.chat]) m.reply(`*WAKTU HABIS!*\nNama unsur dari lambang ${soal}\n\nAdalah: ${jawaban}`)
delete tebakkimia[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'tebakbendera': {
if (from in tebakbendera) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/tebakbendera.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME TEBAK BENDERA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
tebakbendera[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (tebakbendera[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete tebakbendera[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'siapakahaku': {
if (from in siapakahaku) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/siapakahaku.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME SIAPAKAH AKU*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
siapakahaku[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (siapakahaku[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete siapakahaku[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'asahotak': {
if (from in asahotak) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/asahotak.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME ASAH OTAK*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
asahotak[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (asahotak[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete asahotak[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'susunkata': {
if (from in susunkata) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/susunkata.json')));
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME SUSUN KATA*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
susunkata[m.chat] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (susunkata[m.chat]) m.reply(`*WAKTU HABIS!*\nJawaban dari soal:\n${soal}\n\nAdalah: ${jawaban}`);
delete susunkata[m.chat];
}, gamewaktu * 1000)
}
}
break

case 'caklontong': {
if (from in caklontong) return m.reply('Masih ada sesi yang belum diselesaikan!');
var {
soal,
jawaban,
deskripsi
} = pickRandom(JSON.parse(fs.readFileSync('./lib/game/caklontong.json')));
console.log(`Jawaban: ${jawaban}\n${deskripsi}`)
await m.reply(`*GAME CAK LONTONG*\nSoal: ${soal}\nPetunjuk: ${jawaban.replace(/[b|c|d|f|g|h|j|k|l|m|n|p|q|r|s|t|v|w|x|y|z]/gi, '-')}\nWaktu: ${gamewaktu} detik\n\nKetik .nyerah untuk menyerah`)
caklontong[from] = {
soal: soal,
jawaban: jawaban.toLowerCase(),
hadiah: randomNomor(10, 20),
waktu: setTimeout(function () {
if (caklontong[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${jawaban}\n${deskripsi}`)
delete caklontong[from];
}, gamewaktu * 1000)
}
}
break

case 'math':
case 'kuismath': {
if (from in kuismath) return m.reply('Masih ada sesi yang belum diselesaikan!');
let {
genMath,
modes
} = require('./lib/game/math')
if (!q) return m.reply(`*MODE*\n• ${Object.keys(modes).join('\n• ')}\n\nContoh: ${prefix+command} easy`)
if (!(Object.keys(modes)).includes(args[0])) return m.reply('Silahkan pilih modenya yang benar!')
var {
soal,
jawaban,
waktu,
hadiah
} = await genMath(q.toLowerCase()).catch((err) => m.reply('Silahkan pilih modenya yang benar!'))
console.log('Jawaban: ' + jawaban)
await m.reply(`*GAME KUIS MATH*\nSoal: Berapa hasil dari ${soal.toLowerCase()}\nWaktu: ${waktu / 1000} detik\n\nKetik .nyerah untuk menyerah`)
kuismath[from] = {
soal: soal,
jawaban: jawaban,
hadiah: randomNomor(2000, hadiah),
waktu: setTimeout(function () {
if (kuismath[from]) m.reply(`*WAKTU HABIS!*\nJawaban: ${jawaban}`)
delete kuismath[from];
}, waktu)
}
}
break

case 'tebakgame': {
let anu = await fetchJson('https://raw.githubusercontent.com/qisyana/scrape/main/tebakgame.json')
let result = anu[Math.floor(Math.random() * anu.length)]
tebakgame[m.chat] = [
await ikann.sendMessage(m.chat, {
image: {
url: result.img
},
caption: `Apa nama Game diatas?\n\nWaktu: ${(120000 / 1000).toFixed(2)} detik\n\nKetik .nyerah untuk menyerah`
}, {
quoted: m
}), result, 250,
setTimeout(() => {
if (tebakgame[m.chat]) {
m.reply(waktuHabis(result.jawaban))
delete tebakgame[m.chat]
}
}, 120000)
]
}
break

case 'nyerah': {
if (m.chat in tebakgambar) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakgambar[m.chat]
clearTimeout(waktu)
delete tebakgambar[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakkalimat) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakkalimat[m.chat]
clearTimeout(waktu)
delete tebakkalimat[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakkata) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakkata[m.chat]
clearTimeout(waktu)
delete tebakkata[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebaklirik) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebaklirik[m.chat]
clearTimeout(waktu)
delete tebaklirik[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakanime) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakanime[m.chat]
clearTimeout(waktu)
delete tebakanime[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebaklagu) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebaklagu[m.chat]
clearTimeout(waktu)
delete tebaklagu[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in kuis) {
let {
soal,
jawaban,
hadiah,
waktu
} = kuis[m.chat]
clearTimeout(waktu)
delete kuis[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakkimia) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakkimia[m.chat]
clearTimeout(waktu)
delete tebakkimia[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakbendera) {
let {
soal,
jawaban,
hadiah,
waktu
} = tebakbendera[m.chat]
clearTimeout(waktu)
delete tebakbendera[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in siapakahaku) {
let {
soal,
jawaban,
hadiah,
waktu
} = siapakahaku[m.chat]
clearTimeout(waktu)
delete siapakahaku[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in asahotak) {
let {
soal,
jawaban,
hadiah,
waktu
} = asahotak[m.chat]
clearTimeout(waktu)
delete asahotak[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in susunkata) {
let {
soal,
jawaban,
hadiah,
waktu
} = susunkata[m.chat]
clearTimeout(waktu)
delete susunkata[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in caklontong) {
let {
soal,
jawaban,
hadiah,
waktu
} = caklontong[m.chat]
clearTimeout(waktu)
delete caklontong[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in kuismath) {
let {
soal,
jawaban,
hadiah,
waktu
} = kuismath[m.chat]
clearTimeout(waktu)
delete kuismath[m.chat]
return ikann.sendMessage(m.chat, {
text: `*KAMU MENYERAH*\nSoal: ${soal}\nJawaban: ${jawaban}`
}, {
quoted: m
})
}
if (m.chat in tebakgame) {
clearTimeout(tebakgame[m.chat][3])
delete tebakgame[m.chat]
return ikann.sendMessage(m.chat, {
text: `Yahh, masa nyerah :)`
}, {
quoted: m
})
}
}
break

// ==== Others Menu
case 'infoturney': {
try {
const res = await axios.get("https://api.nusantara-code.my.id/search/infoturney");
const data = res.data;

if (!data.status || !data.result) {
return m.reply("Data turnamen tidak ditemukan.");
}

let teks = `📢 *Daftar Turnamen*\n\n`;
data.result.forEach((item, i) => {
teks += `*${i + 1}. ${item.title}*\n`;
teks += `📝 Deskripsi: ${item.description}\n`;
teks += `ℹ️ Info: ${item.info}\n`;
teks += `🏷️ Tags: ${item.tags.join(", ")}\n`;
teks += `🗓️ Tanggal: ${item.datePublished}\n`;
teks += `🔗 Link: ${item.url}\n\n`;
});

m.reply(teks);
} catch (err) {
console.log(err);
m.reply("Terjadi kesalahan saat mengambil data turnamen.");
}
}
break;

case 'publik':
case 'public': {
if (!isOwner) return onlyOwn()
ikann.public = true
m.reply('Sukses mengubah ke mode public')
}
break

case 'self': {
if (!isOwner) return onlyOwn()
ikann.public = false
m.reply('Sukses mengubah ke mode self')
}
break

case 'rvo':
case 'readvo':
case 'readviewonce': {
if (!m.quoted) return m.reply('Kutip pesan view-once!')
let msg = m.quoted
let type = msg.mtype
if (!msg.viewOnce) return m.reply('Itu bukan pesan view-once!')

let media = await downloadContentFromMessage(
msg, 
type === 'imageMessage' ? 'image' : 
type === 'videoMessage' ? 'video' : 'audio'
)

let buffer = Buffer.from([])
for await (const chunk of media) {
buffer = Buffer.concat([buffer, chunk])
}

let sendOptions = { quoted: m }
if (/video/.test(type)) {
return ikann.sendMessage(m.chat, { video: buffer, caption: msg.caption || '' }, sendOptions)
} else if (/image/.test(type)) {
return ikann.sendMessage(m.chat, { image: buffer, caption: msg.caption || '' }, sendOptions)
} else if (/audio/.test(type)) {
return ikann.sendMessage(m.chat, { audio: buffer, mimetype: 'audio/mpeg', ptt: true }, sendOptions)
}
}
break

case 'sc':
case 'script': {
async function image(url) {
const {
imageMessage
} = await generateWAMessageContent({
image: {
url
}
}, {
upload: ikann.waUploadToServer
})
return imageMessage
}
let msg = generateWAMessageFromContent(
m.chat, {
viewOnceMessage: {
message: {
interactiveMessage: {
body: {
text: (`ᴍᴀᴜ ʙᴇʟɪ sᴄʀɪᴘᴛ, ʙɪsᴀ ʟᴀɴɢsᴜɴɢ ᴋᴇ ᴏᴡɴᴇʀ ᴋᴀᴍɪ ʏᴀ ᴋᴀᴋ`)
},
carouselMessage: {
cards: [
{
header: {
imageMessage: await image(thum11),
hasMediaAttachment: true,
},
body: {
text: `## *sᴄʀɪᴘᴛ ( 𝟷𝟻.𝟶𝟶𝟶 )*
> ғʀᴇᴇ ᴜᴘᴅᴀᴛᴇ
> sᴄʀɪᴘᴛ ᴍᴅ
> ɴᴏ ʙᴜɢ 𝟷𝟶𝟶%
> ʜᴀʀɢᴀ ᴛᴇʀᴊᴀɴɢᴋᴀᴜ
> ᴇʀʀᴏʀ? ʟᴀɴɢsᴜɴɢ ᴅɪ ʙᴇɴᴇʀɪɴ ᴘᴀs ᴜᴘᴅᴀᴛᴇ
> ʀᴇǫᴜᴇsᴛ ғɪᴛᴜʀ sᴇᴛɪᴀᴘ ᴜᴘᴅᴀᴛᴇ
`
},
nativeFlowMessage: {
buttons: [{
name: "cta_url",
buttonParamsJson: '{"display_text":"ʙᴇʟɪ ʙɪsᴀ ᴋᴇ sɪɴɪ","url":"https:\\/\\/wa.me\\/6285765183832?text=Bang+beli+script+ikann","webview_presentation":null}',
},
],
},
},
],
messageVersion: 1,
},
},
},
},
}, {});
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id,
});
}
break

// ==== Ai Menu
case 'ai':
case 'ikann':
case 'ikannai': {
// Helper function definition inside the case as requested
const { randomUUID } = require('crypto');
async function JHAmigoC(query) {
const jantung = {
"accept": "*/*",
"content-type": "application/json",
"x-device-language": "id",
"x-device-platform": "web",
"x-device-uuid": randomUUID(),
"x-device-version": "1.1.11",
"referer": "https://amigochat.io/"
};

const payload = {
model: "gpt-4.1-2025-04-14",
messages: [
{
role: "system",
content: "Kamu adalah asisten kocak nan pintar bernama IkannNew Ai. Kamu biasa dipanggil Ikann atau Ikann Ai. Kamu mahir beragam bahasa tetapi bahasa utama kamu adalah bahasa Indonesia dan bahasa Inggris. Lebih gunakan 'Aku-Kamu' ketimbang 'Saya-Anda'. Respon kamu asik dan menyenangkan, tetapi juga bisa serius, jadi kamu fleksibel bisa menyenangkan, asik, sekaligus serius supaya tak membosankan. Kamu juga suka merespon menggunakan emoji, tetapi jangan berlebihan dan gunakan seperlunya saja biar tak membuat lawan bicara kamu risih. Jadilah Fiony yang smart, seru, lucu, dan tidak membosankan hihi."
},
{ role: "user", content: query }
],
personaId: "amigo",
frequency_penalty: 0,
max_tokens: 2048,
presence_penalty: 0,
stream: false,
temperature: 0.5,
top_p: 0.95
};

let result = "[ERROR] Gagal mendapatkan balasan dari Fiony.";

try {
const res = await fetch("https://api.amigochat.io/v1/chat/completions", {
method: "POST",
headers: jantung,
body: JSON.stringify(payload)
});

if (!res.ok) {
return `[ERROR] API merespon dengan status ${res.status}. Mungkin ada masalah sementara.`;
}

const raw = await res.text();
const lines = raw.split("\n").filter(line => line.startsWith("data:"));
const contentParts = [];

for (const line of lines) {
const json = line.replace("data: ", "").trim();
if (json === "[DONE]") break;

try {
const parsed = JSON.parse(json);
const isi = parsed.choices?.[0]?.delta?.content || parsed.choices?.[0]?.message?.content;
if (isi) contentParts.push(isi);
} catch {}
}

result = contentParts.join("").trim();

} catch (apiError) {
result = `[ERROR] Terjadi kesalahan jaringan saat menghubungi Fiony: ${apiError.message}`;
}

return result || "[ERROR] Tidak ada balasan dari Fiony, coba lagi nanti.";
}
// End of helper function definition

const text = m.text.split(/ +/g).slice(1).join(' ');

if (!text) {
m.reply("Mau nanya apa nih sama Fiony? Kasih tau dong.");
return;
}

let responseText = await JHAmigoC(text);

// Apply colon spacing rule
responseText = responseText.replace(/(\S):/g, '$1 : ');

m.reply(responseText);
}
break

// ==== Owner Menu
case 'autoupdate':
case 'aup':
case 'aupdate': {
try {
  const v = await run('git --version')
  m.reply(v)
} catch (e) {
  console.log(e)
  m.reply('🤔 Error bjirit')
}
}
break

case 'sf':
case 'savefile': {
const fs = require('fs')
const path = require('path')
let dest = text || ''
if (!m.quoted) {
if (!dest) {
let list = fs.readdirSync('./')
.map(name => {
let stats = fs.statSync(name)
return {
name,
isDir: stats.isDirectory()
}
}).sort((a, b) => {
if (a.isDir && !b.isDir) return -1
if (!a.isDir && b.isDir) return 1
return a.name.localeCompare(b.name)
}).map(item =>
item.isDir ? `📁 */${item.name}/*` : `📄 *${item.name}*`
).join('\n')

return m.reply(`🌸 *Contoh Penggunaan:*\n` +
`*.sf reply file .js*\n` +
`*.sf /plugins reply file .js*\n\n` +
`📂 *Root Directory:*\n${list}`)
}
return m.reply('🌺 *Reply file yang mau disimpan~*')
}

let filename = m.quoted.fileName
let buffer = await m.quoted.download()
let folder = dest.startsWith('/') ? dest.slice(1) : dest || ''
let fullpath = path.join(folder, filename)

fs.mkdirSync(path.dirname(fullpath), { recursive: true })
fs.writeFileSync(fullpath, buffer)

await m.reply(`🍓 *Berhasil disimpan sebagai:*\n🫡 *${fullpath}*`)
}
break

case 'addcase': {
if (!isOwner) return onlyOwn();
if (!text) return m.reply(`Contoh: ${p_c} case nya`);
const namaFile = path.join(__dirname, 'ikann.js');
const caseBaru = `${text}\n\n`;
const tambahCase = (data, caseBaru) => {
const posisiDefault = data.lastIndexOf("default:");
if (posisiDefault !== -1) {
const kodeBaruLengkap = data.slice(0, posisiDefault) + caseBaru + data.slice(posisiDefault);
return {
success: true,
kodeBaruLengkap
};
} else {
return {
success: false,
message: "Tidak dapat menemukan case default di dalam file!"
};
}
};
fs.readFile(namaFile, 'utf8', (err, data) => {
if (err) {
console.error('Terjadi kesalahan saat membaca file:', err);
return m.reply(`Terjadi kesalahan saat membaca file: ${err.message}`);
}
const result = tambahCase(data, caseBaru);
if (result.success) {
fs.writeFile(namaFile, result.kodeBaruLengkap, 'utf8', (err) => {
if (err) {
console.error('Terjadi kesalahan saat menulis file:', err);
return m.reply(`Terjadi kesalahan saat menulis file: ${err.message}`);
} else {
console.log('Sukses menambahkan case baru:');
console.log(caseBaru);
return m.reply('Sukses menambahkan case!');
}
});
} else {
console.error(result.message);
return m.reply(result.message);
}
});
}
break

case 'delcase': {
if (!isOwner) return onlyOwn();
if (!text) return m.reply(`Contoh: ${p_c} nama case`);
const fs = require('fs').promises;
async function dellCase(filePath, caseNameToRemove) {
try {
let data = await fs.readFile(filePath, 'utf8');
const regex = new RegExp(`case\\s+'${caseNameToRemove}':[\\s\\S]*?break`, 'g');
const modifiedData = data.replace(regex, '');
if (data === modifiedData) {
m.reply('Case tidak ditemukan atau sudah dihapus.');
return;
}
await fs.writeFile(filePath, modifiedData, 'utf8');
m.reply('Sukses menghapus case!');
} catch (err) {
m.reply(`Terjadi kesalahan: ${err.message}`);
}
}
dellCase('./ikann.js', q);
}
break

case 'getcase': {
if (!isOwner) return onlyOwn();
if (!text) return m.reply(`Contoh: ${p_c} 1 caseName atau ${p_c} 2 caseName1 caseName2`);
const modeRegex = /^([12])\s+(.+)$/;
const match = text.match(modeRegex);
if (!match) return m.reply(`Format tidak valid. Contoh: ${p_c} 1 caseName atau ${p_c} 2 caseName1 caseName2`);
const mode = parseInt(match[1], 10);
const caseNames = match[2].split(' ').map(name => name.trim()).filter(name => name);
if (mode === 1 && caseNames.length !== 1) {
return m.reply(`Untuk mode '1', masukkan satu case name. Contoh: ${p_c} 1 caseName`);
}
if (mode === 2 && (caseNames.length < 1 || caseNames.length > 2)) {
return m.reply(`Untuk mode '2', masukkan satu atau dua case names. Contoh: ${p_c} 2 caseName1 caseName2`);
}
const getCase = async (caseName) => {
try {
const fileContent = await fs.promises.readFile('./ikann.js', "utf-8");
const caseRegex = new RegExp(`case '${caseName}'[\\s\\S]*?break`, 'g');
const match = fileContent.match(caseRegex);
if (!match) {
return m.reply(`Case '${caseName}' tidak ditemukan.`);
}
return match[0];
} catch (error) {
return m.reply(`Terjadi kesalahan saat membaca file: ${error.message}`);
}
};
const getCases = async (caseNames) => {
try {
const casePromises = caseNames.map(caseName => getCase(caseName));
const cases = await Promise.all(casePromises);
return cases.join('\n\n');
} catch (error) {
return m.reply(`Terjadi kesalahan: ${error.message}`);
}
};

getCases(caseNames)
.then(caseCode => m.reply(caseCode))
.catch(error => m.reply(`Terjadi kesalahan: ${error.message}`));
}
break

case 'backup': {
if (!isOwner) return onlyOwn()
backup()
}
break

case 'addprem':
case 'addpremium': {
if (!isOwner) return onlyOwn();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag/kutip`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (prem.includes(users)) return m.reply('User sudah ada di daftar premium!');
prem.push(users);
fs.writeFileSync('./data/premium.json', JSON.stringify(prem, null, 2));
m.reply('Berhasil addpremium');
}
break

case 'delprem':
case 'delpremium': {
if (!isOwner) return onlyOwn();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag/kutip`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = prem.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar premium!');
prem.splice(index, 1);
fs.writeFileSync('./data/premium.json', JSON.stringify(prem, null, 2));
m.reply('Berhasil delpremium');
}
break

case 'listprem':
case 'listpremium':
case 'listpremiums': {
if (!isOwner) return onlyOwn();
let teks = `List premium\nTotal: ${own.length}\n\n`;
for (let kon of prem) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break

case 'addown':
case 'addowner': {
  if (!isOwner) return onlyOwn();
  if (!args[0]) return m.reply(`Contoh: ${p_c} tag/kutip`);
  let users = m.mentionedJid[0]
    ? m.mentionedJid[0]
    : m.quoted
    ? m.quoted.sender
    : text.replace(/[^0-9]/g, '');
  if (own.includes(users)) return m.reply('User sudah ada di daftar owner!');
  own.push(users);
  fs.writeFileSync('./data/owner.json', JSON.stringify(own, null, 2));
  m.reply('Berhasil addowner');
}
break

case 'delown':
case 'delowner': {
if (!isOwner) return onlyOwn();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = own.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar owner!');
own.splice(index, 1);
fs.writeFileSync('./data/owner.json', JSON.stringify(own, null, 2));
m.reply('Berhasil delowner');
}
break

case 'listown':
case 'listowner':
case 'listcreator': {
if (!isOwner) return onlyOwn();
let teks = `List owner\nTotal: ${own.length}\n\n`;
for (let kon of own) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break

case 'delownnel':
case 'delownerpanel': {
if (!isOwner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = onwnel.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar owner!');
onwnel.splice(index, 1);
fs.writeFileSync('./data/onwnel.json', JSON.stringify(onwnel, null, 2));
m.reply('Berhasil menghapus owner');
}
break

case 'listownnel':
case 'listownerpanel': {
if (!isOwner) return onlyOwn();
let teks = `List owner\nTotal: ${onwnel.length}\n\n`;
for (let kon of onwnel) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break

case 'addpt':
case 'addpatner': {
if (!isOwner && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (patner.includes(users)) return m.reply('User sudah ada di daftar patner!');
patner.push(users);
fs.writeFileSync('./data/patner.json', JSON.stringify(patner, null, 2));
m.reply('Berhasil menambahkan patner');
}
break

case 'delpt':
case 'delpatner': {
if (!isOwner && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = patner.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar patner!');
patner.splice(index, 1);
fs.writeFileSync('./data/patner.json', JSON.stringify(patner, null, 2));
m.reply('Berhasil menghapus patner');
}
break

case 'listpt':
case 'listpatner': {
if (!isOwner && !isPatner) return onlyNo();
let teks = `List patner\nTotal: ${patner.length}\n\n`;
for (let kon of patner) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break

case 'addmin':
case 'addadmin': {
if (!isOwner && !isReseller && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (adminnel.includes(users)) return m.reply('User sudah ada di daftar admin!');
adminnel.push(users);
fs.writeFileSync('./data/adminnel.json', JSON.stringify(adminnel, null, 2));
m.reply('Berhasil menambahkan admin');
}
break

case 'delmin':
case 'deladmin': {
if (!isOwner && !isReseller && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = adminnel.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar admin!');
adminnel.splice(index, 1);
fs.writeFileSync('./data/adminnel.json', JSON.stringify(adminnel, null, 2));
m.reply('Berhasil menghapus admin');
}
break

case 'listmin':
case 'listadmin': {
if (!isOwner && !isReseller && !isPatner) return onlyNo();
let teks = `List admin\nTotal: ${adminnel.length}\n\n`;
for (let kon of adminnel) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break

case 'addres':
case 'addreseller': {
if (!isOwner && !isReseller && !isAdminnel && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (ress.includes(users)) return m.reply('User sudah ada di daftar reseller!');
ress.push(users);
fs.writeFileSync('./data/reseller.json', JSON.stringify(ress, null, 2));
m.reply('Berhasil menambahkan reseller');
}
break


case 'delres':
case 'delreseller': {
if (!isOwner && !isReseller && !isAdminnel && !isPatner) return onlyNo();
if (!args[0]) return m.reply(`Contoh: ${p_c} tag`);
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const index = ress.indexOf(users);
if (index === -1) return m.reply('User tidak ditemukan di daftar reseller!');
ress.splice(index, 1);
fs.writeFileSync('./data/reseller.json', JSON.stringify(ress, null, 2));
m.reply('Berhasil menambahkan reseller');
}
break

case 'listres':
case 'listreseller': {
if (!isOwner && !isReseller && !isAdminnel && !isPatner) return onlyNo();
let teks = `List reseller\nTotal: ${ress.length}\n\n`;
for (let kon of ress) {
teks += `• ${kon}\n`;
}
m.reply(teks);
}
break
// ==== Main Menu
case 'autoread': {
if (!isOwner) return onlyOwn()
if (!args[0]) return m.reply(`Contoh: ${p_c} on/off`)
if (args[0] === 'on') {
global.autoread = true
await m.reply('Sukses mengaktifkan autoread.')
} else if (args[0] === 'off') {
global.autoread = false
await m.reply('Sukses menonaktifkan autoread.')
}
}
break

case 'ping':
case 'ping-v':
case 'srvinfo': {
const os = require('os')
const nou = require('node-os-utils')

function formatp(bytes) {
if (bytes < 1024) return `${bytes} B`
const kb = bytes / 1024
if (kb < 1024) return `${kb.toFixed(2)} KB`
const mb = kb / 1024
if (mb < 1024) return `${mb.toFixed(2)} MB`
const gb = mb / 1024
return `${gb.toFixed(2)} GB`
}

async function getServerInfo() {
try {
const osType = nou.os.type()
const release = os.release()
const arch = os.arch()
const nodeVersion = process.version
const ip = await nou.os.ip()

const cpus = os.cpus()
const cpuModel = cpus[0].model
const coreCount = cpus.length
const cpu = cpus.reduce((acc, cpu) => {
acc.total += Object.values(cpu.times).reduce((a, b) => a + b, 0)
acc.speed += cpu.speed
acc.times.user += cpu.times.user
acc.times.nice += cpu.times.nice
acc.times.sys += cpu.times.sys
acc.times.idle += cpu.times.idle
acc.times.irq += cpu.times.irq
return acc
}, { speed: 0, total: 0, times: { user: 0, nice: 0, sys: 0, idle: 0, irq: 0 } })
const cpuUsage = ((cpu.times.user + cpu.times.sys) / cpu.total * 100).toFixed(2) + '%'
const loadAverage = os.loadavg()
const totalMem = os.totalmem()
const freeMem = os.freemem()
const usedMem = totalMem - freeMem
const storageInfo = await nou.drive.info()
const speed = require('performance-now')
const timestamp = speed()
const latensi = speed() - timestamp
const responseText = `
 *INFO SERVER*
• OS: ${osType} (${release})
• Arsitektur: ${arch}
• Versi Node.js: ${nodeVersion}
• IP Address: ${ip}

 *CPU SISTEM*
• Model: ${cpuModel}
• Kecepatan: ${cpu.speed} MHz
• Beban CPU: ${cpuUsage} (${coreCount} Core)
• Load Average: ${loadAverage.join(', ')}

 *MEMORI (RAM)*
• Total: ${formatp(totalMem)}
• Digunakan: ${formatp(usedMem)}
• Tersedia: ${formatp(freeMem)}

 *PENYIMPANAN*
• Total: ${storageInfo.totalGb} GB
• Digunakan: ${storageInfo.usedGb} GB (${storageInfo.usedPercentage}%)
• Tersedia: ${storageInfo.freeGb} GB (${storageInfo.freePercentage}%)

 *PING*
• Latensi: ${latensi.toFixed(4)} detik
`
return responseText.trim()
} catch (error) {
console.error('Terjadi kesalahan', error)
return 'Terjadi kesalahan'
}
}

getServerInfo().then(responseText => {
ikann.sendMessage(m.chat, { text: responseText }, { quoted: m })
})
}
break

case 'totalfitur': {
const Allfitur = totalPlugin() + totalCase()
m.reply( `*🚀 IkannNew – Total feature* 🚀\n\n` +
`🔹️ *Cases Commands :* ${totalCase()}\n` +
`🔹️ *Plugins Commands :* ${totalPlugin()}\n\n` +
`☑️ *Total all features :* ${Allfitur}\n` +
`> 💡 Punya ide fitur keren ?\n> jangan ragu untuk memberi saran!`)
}
break
// ==== Tools Menu
case 'tojid': {
try {
if (!args[0]) return m.reply(`Contoh: ${p_c} @tag atau reply`);

if (m.isGroup && !m.metadata) {
m.metadata = await ikann.groupMetadata(m.chat).catch(() => ({}));
}

const participants = m.metadata?.participants || [];

let targetJid = m.mentionedJid[0]
? m.mentionedJid[0]
: m.quoted
? m.quoted.sender
: (text || '').replace(/[^0-9]/g, '') + '@s.whatsapp.net';

// cari participant berdasarkan JID
let target = participants.find(p => 
(p.id || '').toLowerCase() === targetJid.toLowerCase()
);

if (!target) return m.reply('User tidak ditemukan di grup.');

let targetLid = target.lid || 'LID tidak tersedia';
m.reply(targetLid);

} catch (e) {
console.error(e);
m.reply('Terjadi error saat mengambil LID.');
}
}
break;

case 'checkmail': {
if (!text) return m.reply('Masukkan email yang tadi dibuat')
try {
const response = await axios.get(`https://berak.vercel.app/tools/checkemail?email=${text}`)
const hasil = response.data.result

// Cek apakah result kosong
if (!hasil || hasil.length === 0) {
return m.reply('Tidak ada pesan di email.')
}

let semuaPesan = hasil.map((ponn, i) => {
return `📩 *Pesan ${i + 1}*\nDari: ${ponn.from}\nKepada: ${ponn.to}\nSubjek: ${ponn.subjek}\n\nText:\n${ponn.text}`
}).join('\n\n––––––––––––––––––\n\n')

reply(semuaPesan)

} catch (err) {
console.error(err)
m.reply('Terjadi kesalahan saat memeriksa email.')
}
}
break

case 'tempmail': {
const response = await axios.get('https://berak.vercel.app/tools/createemail')
let anuzz = `📨 Temp Mail
📧 *Temporary Email Berhasil Dibuat!*
📝 *Alamat Email: ${response.data.result.email}
📝 *Alamat Email: ${response.data.result.token}
⏳ *Berlaku sementara*
`

let msg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: null,
newsletterName: null, 
serverMessageId: 145
},
businessMessageForwardInfo: { 
businessOwnerJid: ikann.decodeJid(ikann.user.id) },
},
body: proto.Message.InteractiveMessage.Body.create({
text: anuzz
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: 'IkannNew Temp Mail'
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: false
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
"name": "cta_copy",
"buttonParamsJson": `{\"display_text\":\"Email\",\"id\":\"${response.data.result.email}\",\"copy_code\":\"${response.data.result.email}\"}`
},
{
"name": "cta_copy",
"buttonParamsJson": `{\"display_text\":\"Token\",\"id\":\"${response.data.result.token}\",\"copy_code\":\"${response.data.result.token}\"}`
},
],
})})
}}
}, { quoted: m })
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
}
break 

case 'qc':
case 'qcstick': {
if (!args[0]) return m.reply(`Contoh: ${p_c} white halo`)
if (!args[1]) return m.reply(`Contoh: ${p_c} white halo`)
if (text.length > 80) return m.reply(`Maximal 80 karakter!`)
react()
let [color, ...message] = text.split(' ')
message = m.quoted ? m.quoted : message.join(' ')
let backgroundColor
switch (color) {
case 'pink':
backgroundColor = '#f68ac9'
break
case 'blue':
backgroundColor = '#6cace4'
break
case 'red':
backgroundColor = '#f44336'
break
case 'green':
backgroundColor = '#4caf50'
break
case 'yellow':
backgroundColor = '#ffeb3b'
break
case 'purple':
backgroundColor = '#9c27b0'
break
case 'darkblue':
backgroundColor = '#0d47a1'
break
case 'lightblue':
backgroundColor = '#03a9f4'
break
case 'ash':
backgroundColor = '#9e9e9e'
break
case 'orange':
backgroundColor = '#ff9800'
break
case 'black':
backgroundColor = '#000000'
break
case 'white':
backgroundColor = '#ffffff'
break
case 'teal':
backgroundColor = '#008080'
break
case 'lightpink':
backgroundColor = '#FFC0CB'
break
case 'chocolate':
backgroundColor = '#A52A2A'
break
case 'salmon':
backgroundColor = '#FFA07A'
break
case 'magenta':
backgroundColor = '#FF00FF'
break
case 'tan':
backgroundColor = '#D2B48C'
break
case 'wheat':
backgroundColor = '#F5DEB3'
break
case 'deeppink':
backgroundColor = '#FF1493'
break
case 'fire':
backgroundColor = '#B22222'
break
case 'skyblue':
backgroundColor = '#00BFFF'
break
case 'brightskyblue':
backgroundColor = '#1E90FF'
break
case 'hotpink':
backgroundColor = '#FF69B4'
break
case 'lightskyblue':
backgroundColor = '#87CEEB'
break
case 'seagreen':
backgroundColor = '#20B2AA'
break
case 'darkred':
backgroundColor = '#8B0000'
break
case 'orangered':
backgroundColor = '#FF4500'
break
case 'cyan':
backgroundColor = '#48D1CC'
break
case 'violet':
backgroundColor = '#BA55D3'
break
case 'mossgreen':
backgroundColor = '#00FF7F'
break
case 'darkgreen':
backgroundColor = '#008000'
break
case 'navyblue':
backgroundColor = '#191970'
break
case 'darkorange':
backgroundColor = '#FF8C00'
break
case 'darkpurple':
backgroundColor = '#9400D3'
break
case 'fuchsia':
backgroundColor = '#FF00FF'
break
case 'darkmagenta':
backgroundColor = '#8B008B'
break
case 'darkgray':
backgroundColor = '#2F4F4F'
break
case 'peachpuff':
backgroundColor = '#FFDAB9'
break
case 'darkishgreen':
backgroundColor = '#BDB76B'
break
case 'darkishred':
backgroundColor = '#DC143C'
break
case 'goldenrod':
backgroundColor = '#DAA520'
break
case 'darkishgray':
backgroundColor = '#696969'
break
case 'darkishpurple':
backgroundColor = '#483D8B'
break
case 'gold':
backgroundColor = '#FFD700'
break
case 'silver':
backgroundColor = '#C0C0C0'
break
default:
return m.reply('Warna tersebut tidak ditemukan!')
}
const username = pushname
const avatar = await ikann.profilePictureUrl(m.sender, "image").catch(() => 'https://files.catbox.moe/nwvkbt.png')
const json = {
type: 'quote',
format: 'png',
backgroundColor,
width: 512,
height: 768,
scale: 2,
messages: [{
entities: [],
avatar: true,
from: {
id: 1,
name: username,
photo: { url: avatar }
},
text: message,
replyMessage: {}
}]
}
const response = await axios.post('https://bot.lyo.su/quote/generate', json, {
headers: { 'Content-Type': 'application/json' }
})
const buffer = Buffer.from(response.data.result.image, 'base64')
ikann.sendImageAsSticker(m.chat, buffer, m, {
packname: ``,
author: `${author} | ${username}`
})
}
break

case 'qckode':
case 'kodeqc': {
m.reply(`${monospace("LISTWARNA")}\n\n• Pink\n• Blue\n• Red\n• Green\n• Yellow\n• Purple\n• Darkblue\n• Lightblue\n• Ash\n• Orange\n• black\n• White\n• Teal\n• Lightpink\n• Chocolate\n• Salmon\n• Magenta\n• Tan\n• Wheat\n• Deeppink\n• Fire\n• Skyblue\n• Safron\n• Brightskyblue\n• Hotpink\n• Lightskyblue\n• Seagreen\n• Darkred\n• Orangered\n• Cyan\n• Violet\n• Mossgreen\n• Darkgreen\n• Navyblue\n• Darkorange\n• Darkpurple\n• Fuchsia\n• Darkmagenta\n• Darkgray\n• Peachpuff\n• Plackishgreen\n• Darkishred\n• Goldenrod\n• Darkishgray\n• Darkishpurple\n• Gold\n• Silver`)
}
break

case 's':
case 'stiker':
case 'sticker': {
if (!quoted) return m.reply(`Kirim/kutip gambar dengan caption ${p_c}`)
react()

if (quoted.message) {
let msg = quoted.message
let type = Object.keys(msg)[0]
if (msg[type].viewOnce) {
let media = await downloadContentFromMessage(msg[type], type == 'imageMessage' ? 'image' : 'video')
let buffer = Buffer.from([])
for await (const chunk of media) {
buffer = Buffer.concat([buffer, chunk])
}
if (/video/.test(type)) {
if ((quoted.msg || quoted).seconds > 25) return m.reply('Maksimal 25 detik!')
await ikann.vidToSticker(m.chat, buffer, m, {
packname: ``,
author: author + ` | ${pushname}`
})
return
} else if (/image/.test(type)) {
await ikann.imgToSticker(m.chat, buffer, m, {
packname: ``,
author: author + ` | ${pushname}`
})
return
}
}
}

if (/image/.test(mime)) {
let media = await ikann.downloadAndSaveMediaMessage(quoted, +new Date * 1)
await ikann.imgToSticker(m.chat, media, m, {
packname: ``,
author: author + ` | ${pushname}`
})
await fs.unlinkSync(media)
} else if (/video/.test(mime)) {
if ((quoted.msg || quoted).seconds > 25) return m.reply('Maksimal 25 detik!')
let media = await ikann.downloadAndSaveMediaMessage(quoted, +new Date * 1)
await ikann.vidToSticker(m.chat, media, m, {
packname: ``,
author: author + ` | ${pushname}`
})
await fs.unlinkSync(media)
} else if (/sticker/.test(mime)) {
let media = await ikann.downloadAndSaveMediaMessage(quoted, +new Date * 1)
await ikann.sendStickerFromUrl(m.chat, media, m, {
packname: ``,
author: author + ` | ${pushname}`
})
await fs.unlinkSync(media)
} else m.reply(`Kirim/kutip gambar dengan caption ${p_c}`)
}
break

case 'smeme': {
  react()
  if (!quoted?.message) return m.reply(`📌 Reply/kutip gambar dengan caption: ${p_c} atas|bawah`)

  try {
    let msg = quoted.message
    let type = Object.keys(msg)[0]
    if (!/image/.test(type)) return m.reply('❌ Yang di-reply harus berupa gambar')

    // download media
    let media = await downloadContentFromMessage(msg[type], 'image')
    let buffer = Buffer.from([])
    for await (const chunk of media) buffer = Buffer.concat([buffer, chunk])

    // parsing teks
    let atas = '-', bawah = '-'
    if (text) {
      let parts = text.split('|')
      atas = (parts[0] || '-').trim()
      bawah = (parts[1] || '-').trim()
    }

    // simpan sementara
    const tempFile = `./temp_${Date.now()}.jpg`
    fs.writeFileSync(tempFile, buffer)

    // upload ke CatBox → dapat link url gambar
    let mem = await CatBox(tempFile)

    // API nekolabs
    let apiUrl = `https://api.nekolabs.my.id/canvas/meme/get?imageUrl=${encodeURIComponent(mem)}&textT=${encodeURIComponent(atas)}&textB=${encodeURIComponent(bawah)}`
    let res = await fetch(apiUrl)

    // ✅ ini yang benar
    let arrBuff = await res.arrayBuffer()
    let smem = Buffer.from(arrBuff)

    // kirim sticker
    await ikann.sendImageAsSticker(m.chat, smem, m, {
      packname: ``,
      author: `${author} | ${pushname}`
    })

    // hapus file sementara
    fs.unlinkSync(tempFile)

  } catch (err) {
    console.error(err)
    m.reply('❌ Terjadi error saat membuat smeme.')
  }
}
break

case 'wm':
case 'swm': {
if (!quoted) return m.reply(`Kirim/kutip stiker lalu ketik ${p_c} teks1|teks2`)

let [teks1, teks2] = text.split('|').map(v => v || '')
react()

let processSticker = async (media, type) => {
await ikann[`${type}ToSticker`](m.chat, media, m, { packname: teks1, author: teks2 })
}

if (m.quoted.isAnimated) {
let media = await ikann.downloadAndSaveMediaMessage(quoted, new Date * 1)
let buffer = await getBuffer(await webp2mp4File(await CatBox(media)))
await processSticker(buffer, 'vid')
} else if (/image/.test(mime)) {
let media = await quoted.download()
await processSticker(media, 'img')
} else if (/video/.test(mime)) {
if ((quoted.msg || quoted).seconds > 18) return m.reply('Maksimal 18 detik!')
let media = await quoted.download()
await processSticker(media, 'vid')
} else {
m.reply(`Kirim/kutip stiker lalu ketik ${p_c} teks1|teks2`)
}
}
break

case 'get': {
if (!text) return m.reply(`Contoh: ${p_c} linknya`)
	if (!text.includes('http')) return m.reply(`Contoh: ${p_c} linknya`)
	
	try {
const data = await axios.get(text)
const contentType = data.headers["content-type"]

if (contentType.startsWith('image/')) {
ikann.sendMessage(m.chat, {
image: { url: text },
caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
}, { quoted: m })

} else if (contentType.startsWith('video/')) {
ikann.sendMessage(m.chat, {
video: { url: text },
caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
}, { quoted: m })

} else if (contentType.startsWith('audio/')) {
ikann.sendMessage(m.chat, {
audio: { url: text },
mimetype: 'audio/mpeg'
}, { quoted: m })

} else {
m.reply(util.format(data.data))

const saveFileToDisk = async (url, outputPath) => {
const response = await axios.get(url, { responseType: 'arraybuffer' })
const contentType = response.headers['content-type']
const ext = contentType.split('/')[1] || 'bin'
const filePath = `${outputPath}.${ext}`

return new Promise((resolve, reject) => {
	fs.writeFile(filePath, response.data, (err) => {
if (err) reject(err)
else resolve({ file: filePath, ext, mime: contentType })
	})
})
}

try {
const buffer = await ikann.downloadAndSaveMediaMessage(m.quoted || m)
await sleep(2000)

const mimeType = await getMimeType(buffer)
ikann.sendMessage(m.chat, {
	document: fs.readFileSync(buffer),
	mimetype: mimeType,
	fileName: `get-data.${mimeType}`
}, { quoted: m })

fs.unlinkSync(buffer)
} catch (error) {
console.error('Gagal menyimpan:', error)
}
}
	} catch (error) {
m.reply('Terjadi kesalahan')
console.error('Error:', error)
	}
}
break

case 'enc': {
if (!quoted || !quoted.message || !quoted.message.documentMessage) {
return m.reply("Balas file kode (misal .js) dengan caption *.enc*")
}

const mimeType = quoted.message.documentMessage.mimetype || ''
const fileName = quoted.message.documentMessage.fileName || 'file.js'
const fileExt = path.extname(fileName).toLowerCase()

if (!fileExt.endsWith(".js")) {
return m.reply("File harus berformat .js (JavaScript saja untuk saat ini).")
}

try {
const media = await quoted.download()
const code = media.toString()

const obfuscator = require('javascript-obfuscator')
const result = obfuscator.obfuscate(code, {
compact: true,
controlFlowFlattening: true,
controlFlowFlatteningThreshold: 1,
numbersToExpressions: true,
simplify: true,
shuffleStringArray: true,
splitStrings: true,
splitStringsChunkLength: 5,
stringArray: true,
stringArrayEncoding: ['base64', 'rc4'],
stringArrayThreshold: 1,
selfDefending: true
})

const hasil = result.getObfuscatedCode()
const outPath = `./data/sampah/encrypted-${Date.now()}.js`
fs.writeFileSync(outPath, hasil)

await ikann.sendMessage(m.chat, {
document: fs.readFileSync(outPath),
fileName: `encrypted-${fileName}`,
mimetype: "application/javascript",
caption: "✅ File berhasil dienkripsi dan siap dijalankan!"
}, { quoted: m })

fs.unlinkSync(outPath)
} catch (err) {
console.error(err)
m.reply("Gagal mengenkripsi file.")
}
}
break

case 'get': {
if (!text) return m.reply(`Contoh: ${p_c} linknya`)
	if (!text.includes('http')) return m.reply(`Contoh: ${p_c} linknya`)
	
	try {
const data = await axios.get(text)
const contentType = data.headers["content-type"]

if (contentType.startsWith('image/')) {
ikann.sendMessage(m.chat, {
image: { url: text },
caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
}, { quoted: m })

} else if (contentType.startsWith('video/')) {
ikann.sendMessage(m.chat, {
video: { url: text },
caption: `${text}\n\n*Headers Respons:*\n${Object.entries(data.headers).map(([key, value]) => `*${key}:* ${value}`).join('\n')}`
}, { quoted: m })

} else if (contentType.startsWith('audio/')) {
ikann.sendMessage(m.chat, {
audio: { url: text },
mimetype: 'audio/mpeg'
}, { quoted: m })

} else {
m.reply(util.format(data.data))

const saveFileToDisk = async (url, outputPath) => {
const response = await axios.get(url, { responseType: 'arraybuffer' })
const contentType = response.headers['content-type']
const ext = contentType.split('/')[1] || 'bin'
const filePath = `${outputPath}.${ext}`

return new Promise((resolve, reject) => {
	fs.writeFile(filePath, response.data, (err) => {
if (err) reject(err)
else resolve({ file: filePath, ext, mime: contentType })
	})
})
}

try {
const buffer = await ikann.downloadAndSaveMediaMessage(m.quoted || m)
await sleep(2000)

const mimeType = await getMimeType(buffer)
ikann.sendMessage(m.chat, {
	document: fs.readFileSync(buffer),
	mimetype: mimeType,
	fileName: `get-data.${mimeType}`
}, { quoted: m })

fs.unlinkSync(buffer)
} catch (error) {
console.error('Gagal menyimpan:', error)
}
}
	} catch (error) {
m.reply('Terjadi kesalahan')
console.error('Error:', error)
	}
}
break

case 'nulis': {
if (!text) return m.reply(`Contoh: ${p_c} toyaa`)
try {
react()
ikann.sendMessage(m.chat, {
image: {
url: `https://deliriussapi-oficial.vercel.app/canvas/book?text=${encodeURIComponent(text)}&footer=---`
},
caption: global.wm
}, {
quoted: m
})
} catch {
m.reply('Terjadi kesalahan: ' + err.toString())
}
}
break

case 'nuliskanan': {
if (!text) return m.reply(`Contoh: ${p_c} toyaa`)
try {
react()
ikann.sendMessage(m.chat, {
image: {
url: `https://api.siputzx.my.id/api/m/nulis?text=${encodeURIComponent(text)}&name=${pushname}&class=`
},
caption: global.wm
}, {
quoted: m
})
} catch {
m.reply('Terjadi kesalahan: ' + err.toString())
}
}
break

case 'nuliskiri': {
if (!text) return m.reply(`Contoh: ${p_c} toyaa`)
try {
react()
const p = await fetchJson(`https://api.neoxr.eu/api/nulis?text=${encodeURIComponent(text)}&apikey=${neoxrapi}`)
ikann.sendMessage(m.chat, {
image: {
url: p.data.url
},
caption: global.wm
}, {
quoted: m
})
} catch {
m.reply('Terjadi kesalahan: ' + err.toString())
}
}
break

case 'foliokanan': {
if (!text) return m.reply(`Contoh: ${p_c} toyaa`)
try {
react()
ikann.sendMessage(m.chat, {
image: {
url: `https:\/\/api.zeeoneofc.my.id/api/canvas/${command}?text=${encodeURIComponent(text)}&apikey=${global.onekey}`
},
caption: global.wm
}, {
quoted: m
})
} catch {
m.reply('Terjadi kesalahan: ' + err.toString())
}
}
break

case 'brat': {
if (!text) {
return m.reply(`⚠️ *Penggunaan Salah!*\nContoh: ${p_c} hai`);
}

if (text.length > 250) {
return m.reply(`❌ *Karakter terlalu panjang!*\nMaksimal 250 karakter.`);
}

let user = pushname;

await react();

try {
let res = await fetch(`https://aqul-brat.hf.space/?text=${encodeURIComponent(text)}&isVideo=false`);

if (!res.ok) {
throw new Error(`Gagal fetch: ${res.status} ${res.statusText}`);
}

// Konversi ke buffer
let arrayBuffer = await res.arrayBuffer();
let buffer = Buffer.from(arrayBuffer);

await ikann.sendImageAsSticker(m.chat, buffer, m, {
packname: ``,
author: `${author} | ${user}`
});

} catch (err) {
console.error(err);
return m.reply(`❌ *Terjadi kesalahan!*\n${err.message}`);
}
}
break;

case 'idch':
case 'cekidch': {
if (!text) return m.reply(`Contoh: ${p_c} linknya`)
if (!text.includes('https://whatsapp.com/channel/')) return m.reply('Harus berupa link saluran!')

let result = text.split('https://whatsapp.com/channel/')[1]
let res = await ikann.newsletterMetadata('invite', result)

let rarw = `
• *Nama:* ${res.name}
• *Total Pengikut:* ${res.subscribers}
• *Status:* ${res.state}
• *Verified:* ${res.verification == "VERIFIED" ? "Terverifikasi" : "Tidak"}
• *Undangan:* ${res.invite ? `https://whatsapp.com/channel/${res.invite}` : '-'}
• *Deskripsi:* ${res.description ? res.description.slice(0, 100) + '...' : '-'}
`
copybut(m.chat, rarw, 'ID Channel', res.id)
}
break

case 'toqr': {
if (!text) return m.reply('Masukkan link atau teks untuk diubah jadi QR.\n\nContoh: .qr https://ikann.rf.gd');

try {
const qrImage = await generateQRCodeBuffer(text);
await ikann.sendMessage(m.chat, {
image: qrImage,
caption: `QR Code dari:\n${text}`
}, { quoted: m });
} catch (e) {
m.reply('Gagal membuat QR code.');
}
}
break;

case 'jadwalsholat': 
case 'jadwalsolat': {
if (!text) return m.reply(example('jawa'))
let data = jadwalSholat(text)
let anux = ``
}
break

case 'to64':
case 'tobase64': {
if (!text) return m.reply(`Contoh: ${p_c} teksnya`)
const base = await toBase64(text)
reply(base)
}
break

case 'editimage':
case 'editgambar': {
let q = m.quoted ? m.quoted : m
let mime = (q.msg || q).mimetype || ""
let defaultPrompt = text

if (!mime) {
m.reply("Tidak ada gambar yang direply, membuat gambar default...")
mime = "image/png"
q = { msg: { mimetype: mime }, download: async () => fs.readFileSync("default_image.png") }
}

if (!/image\/(jpe?g|png)/.test(mime)) return m.reply(`Format ${mime} tidak didukung! Hanya jpeg/jpg/png`)

let promptText = text || defaultPrompt

try {
let imgData = await q.download()
let genAI = new GoogleGenerativeAI(geminiToken)
const base64Image = imgData.toString("base64")

const contents = [
{ text: promptText },
{
inlineData: {
mimeType: mime,
data: base64Image
}
}
]

const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash-exp-image-generation",
generationConfig: {
responseModalities: ["Text", "Image"]
},
})

const response = await model.generateContent(contents)
let resultImage
let resultText = ""

for (const part of response.response.candidates[0].content.parts) {
if (part.text) {
resultText += part.text
} else if (part.inlineData) {
const imageData = part.inlineData.data
resultImage = Buffer.from(imageData, "base64")
}
}

if (resultImage) {
const tmpDir = path.join(process.cwd(), "lib")
if (!fs.existsSync(tmpDir)) {
fs.mkdirSync(tmpDir, { recursive: true })
}

let tempPath = path.join(tmpDir, `gemini_${Date.now()}.png`)
fs.writeFileSync(tempPath, resultImage)

await ikann.sendMessage(m.chat, {
image: { url: tempPath },
caption: wm
}, { quoted: m })

setTimeout(() => {
try {
fs.unlinkSync(tempPath)
} catch (err) {
throw Error('Error')
}
}, 30000)
}
} catch (err) {
console.error(err.message)
m.reply('Terjadi kesalahan: '+err)
}
}
break

case 'hitamkan':
case 'hytamkan':
case 'hytam': {
let q = m.quoted ? m.quoted : m
let mime = (q.msg || q).mimetype || ""
let defaultPrompt = "Ubah kulit karakter pada gambar tersebut dengan warna hitam kecoklatan yang alami dan natural. Pastikan perubahan warna hanya berlaku pada kulit karakter saja, tanpa mengubah warna mata, hidung, bibir, atau fitur wajah lainnya. Mata dan hidung harus tetap terlihat jelas dan tidak boleh hilang atau terdistorsi. Hasil akhir harus terlihat realistis dan sesuai dengan karakter aslinya."

if (!mime) {
m.reply("Tidak ada gambar yang direply, membuat gambar default...")
mime = "image/png"
q = { msg: { mimetype: mime }, download: async () => fs.readFileSync("default_image.png") }
}

if (!/image\/(jpe?g|png)/.test(mime)) return m.reply(`Format ${mime} tidak didukung! Hanya jpeg/jpg/png`)

let promptText = text || defaultPrompt

try {
let imgData = await q.download()
let genAI = new GoogleGenerativeAI(geminiToken)
const base64Image = imgData.toString("base64")

const contents = [
{ text: promptText },
{
inlineData: {
mimeType: mime,
data: base64Image
}
}
]

const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash-exp-image-generation",
generationConfig: {
responseModalities: ["Text", "Image"]
},
})

const response = await model.generateContent(contents)
let resultImage
let resultText = ""

for (const part of response.response.candidates[0].content.parts) {
if (part.text) {
resultText += part.text
} else if (part.inlineData) {
const imageData = part.inlineData.data
resultImage = Buffer.from(imageData, "base64")
}
}

if (resultImage) {
const tmpDir = path.join(process.cwd(), "lib")
if (!fs.existsSync(tmpDir)) {
fs.mkdirSync(tmpDir, { recursive: true })
}

let tempPath = path.join(tmpDir, `gemini_${Date.now()}.png`)
fs.writeFileSync(tempPath, resultImage)

await ikann.sendMessage(m.chat, {
image: { url: tempPath },
caption: wm
}, { quoted: m })

setTimeout(() => {
try {
fs.unlinkSync(tempPath)
} catch (err) {
throw Error('Error')
}
}, 30000)
}
} catch (err) {
console.error(err.message)
m.reply('Terjadi kesalahan: '+err)
}
}
break

case 'putihkan':
case 'pytikan':
case 'pytih': {
let q = m.quoted ? m.quoted : m
let mime = (q.msg || q).mimetype || ""
let defaultPrompt = "Ubah kulit karakter pada gambar tersebut dengan warna putih yang alami dan natural. Pastikan perubahan warna hanya berlaku pada kulit karakter saja, tanpa mengubah warna mata, hidung, bibir, atau fitur wajah lainnya. Mata dan hidung harus tetap terlihat jelas dan tidak boleh hilang atau terdistorsi. Hasil akhir harus terlihat realistis dan sesuai dengan karakter aslinya."

if (!mime) {
m.reply("Tidak ada gambar yang direply, membuat gambar default...")
mime = "image/png"
q = { msg: { mimetype: mime }, download: async () => fs.readFileSync("default_image.png") }
}

if (!/image\/(jpe?g|png)/.test(mime)) return m.reply(`Format ${mime} tidak didukung! Hanya jpeg/jpg/png`)

let promptText = text || defaultPrompt

try {
let imgData = await q.download()
let genAI = new GoogleGenerativeAI(geminiToken)
const base64Image = imgData.toString("base64")

const contents = [
{ text: promptText },
{
inlineData: {
mimeType: mime,
data: base64Image
}
}
]

const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash-exp-image-generation",
generationConfig: {
responseModalities: ["Text", "Image"]
},
})

const response = await model.generateContent(contents)
let resultImage
let resultText = ""

for (const part of response.response.candidates[0].content.parts) {
if (part.text) {
resultText += part.text
} else if (part.inlineData) {
const imageData = part.inlineData.data
resultImage = Buffer.from(imageData, "base64")
}
}

if (resultImage) {
const tmpDir = path.join(process.cwd(), "lib")
if (!fs.existsSync(tmpDir)) {
fs.mkdirSync(tmpDir, { recursive: true })
}

let tempPath = path.join(tmpDir, `gemini_${Date.now()}.png`)
fs.writeFileSync(tempPath, resultImage)

await ikann.sendMessage(m.chat, {
image: { url: tempPath },
caption: wm
}, { quoted: m })

setTimeout(() => {
try {
fs.unlinkSync(tempPath)
} catch (err) {
throw Error('Error')
}
}, 30000)
}
} catch (err) {
console.error(err.message)
m.reply('Terjadi kesalahan: '+err)
}
}
break

case 'hijabkan':
case 'tohijab': {
let q = m.quoted ? m.quoted : m
let mime = (q.msg || q).mimetype || ""
let defaultPrompt = "Desain ulang karakter pada gambar tersebut dengan menambahkan hijab warna putih yang sesuai dengan gaya hijab orang Indonesia. Pastikan hijab tersebut menutupi seluruh rambut karakter, sehingga tidak terlihat sama sekali. Hijab harus dirancang dengan cara yang natural dan realistis, sehingga terlihat seperti hijab yang dikenakan dalam kehidupan sehari-hari. Perhatikan detail dan tekstur hijab agar terlihat autentik dan sesuai dengan karakter aslinya."

if (!mime) {
m.reply("Tidak ada gambar yang direply, membuat gambar default...")
mime = "image/png"
q = { msg: { mimetype: mime }, download: async () => fs.readFileSync("default_image.png") }
}

if (!/image\/(jpe?g|png)/.test(mime)) return m.reply(`Format ${mime} tidak didukung! Hanya jpeg/jpg/png`)

let promptText = text || defaultPrompt

try {
let imgData = await q.download()
let genAI = new GoogleGenerativeAI(geminiToken)
const base64Image = imgData.toString("base64")

const contents = [
{ text: promptText },
{
inlineData: {
mimeType: mime,
data: base64Image
}
}
]

const model = genAI.getGenerativeModel({
model: "gemini-2.0-flash-exp-image-generation",
generationConfig: {
responseModalities: ["Text", "Image"]
},
})

const response = await model.generateContent(contents)
let resultImage
let resultText = ""

for (const part of response.response.candidates[0].content.parts) {
if (part.text) {
resultText += part.text
} else if (part.inlineData) {
const imageData = part.inlineData.data
resultImage = Buffer.from(imageData, "base64")
}
}

if (resultImage) {
const tmpDir = path.join(process.cwd(), "lib")
if (!fs.existsSync(tmpDir)) {
fs.mkdirSync(tmpDir, { recursive: true })
}

let tempPath = path.join(tmpDir, `gemini_${Date.now()}.png`)
fs.writeFileSync(tempPath, resultImage)

await ikann.sendMessage(m.chat, {
image: { url: tempPath },
caption: wm
}, { quoted: m })

setTimeout(() => {
try {
fs.unlinkSync(tempPath)
} catch (err) {
throw Error('Error')
}
}, 30000)
}
} catch (err) {
console.error(err.message)
m.reply('Terjadi kesalahan: '+err)
}
}
break

case 'tourl': {
if (!/image/.test(mime) && !/video/.test(mime) && !/audio/.test(mime) && !/webp/.test(mime)) return m.reply('Harus berupa video, gambar, audio, atau stiker')
let media = await ikann.downloadAndSaveMediaMessage(quoted)
react()
try {
const catBoxUrl = await CatBox(media)
const cloudMinii = await CloudMini(media)
const cloudMiniUrl = await cloudMinii || 'Gagal membuat link'
 const buttonsuu = [
 {
 name: "cta_copy",
 buttonParamsJson: JSON.stringify({
 display_text: "Salin URL Catbox",
 id: "copycatbox",
 copy_code: catBoxUrl
 })
 },
 {
 name: "cta_copy",
 buttonParamsJson: JSON.stringify({
 display_text: "Salin URL CloudMini",
 id: "copycloud",
 copy_code: cloudMiniUrl
 })
 }
 ];

let msg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
"messageContextInfo": {
"deviceListMetadata": {},
"deviceListMetadataVersion": 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999999, 
isForwarded: true, 
forwardedNewsletterMessageInfo: {
newsletterJid: null,
newsletterName: null, 
serverMessageId: 145
},
businessMessageForwardInfo: { 
businessOwnerJid: ikann.decodeJid(ikann.user.id) },
},
body: proto.Message.InteractiveMessage.Body.create({
text: `*Catbox:* ${catBoxUrl}\n*CloudMini:* ${cloudMiniUrl}`
}),
footer: proto.Message.InteractiveMessage.Footer.create({
text: '*Upload Sukses!*'
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '',
subtitle: '',
hasMediaAttachment: false
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: buttonsuu,
})})
}}
}, { quoted: m })
await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id
})
} catch (err) {
console.error(err)
} finally {
await fs.unlinkSync(media)
}
}
break

case 'rch': {
if (!args[0]) {
return m.reply(`Contoh penggunaan:\n.reactch https://whatsapp.com/channel/xxxx halo dunia`);
}

if (!args[0].startsWith("https://whatsapp.com/channel/")) {
return m.reply("Link tautan tidak valid.");
}

const hurufGaya = {
a: '🅐', b: '🅑', c: '🅒', d: '🅓', e: '🅔', f: '🅕', g: '🅖',
h: '🅗', i: '🅘', j: '🅙', k: '🅚', l: '🅛', m: '🅜', n: '🅝',
o: '🅞', p: '🅟', q: '🅠', r: '🅡', s: '🅢', t: '🅣', u: '🅤',
v: '🅥', w: '🅦', x: '🅧', y: '🅨', z: '🅩',
'0': '⓿', '1': '➊', '2': '➋', '3': '➌', '4': '➍',
'5': '➎', '6': '➏', '7': '➐', '8': '➑', '9': '➒'
};

const emojiInput = args.slice(1).join(' ').toLowerCase();
const emoji = emojiInput.split('').map(c => {
if (c === ' ') return '―';
return hurufGaya[c] || c;
}).join('');

try {
const link = args[0];
const channelId = link.split('/')[4];
const messageId = link.split('/')[5];

const res = await ikann.newsletterMetadata("invite", channelId);
await ikann.newsletterReactMessage(res.id, messageId, emoji);

return m.reply(`Berhasil mengirim reaction *${emoji}* ke pesan di channel *${res.name}*.`);
} catch (e) {
console.error(e);
return m.reply("Gagal mengirim reaction. Pastikan link dan emoji valid.");
}
};
break

// ==== Download Menu
case 'dl': {
if (!text) return ikann.sendMessage(m.chat, { text: '⚠️ Masukkan URL dari Instagram, TikTok, atau Facebook!\n\nContoh: .dl https://www.instagram.com/p/xxxxx' }, { quoted: m });

const axios = require('axios');
const cheerio = require('cheerio');

const SITE_URL = 'https://instatiktok.com/';

function detectPlatform(url) {
if (/instagram\.com/.test(url)) return 'instagram';
if (/tiktok\.com/.test(url)) return 'tiktok';
if (/facebook\.com|fb\.watch/.test(url)) return 'facebook';
return null;
}

async function instaTiktokDownloader(url) {
const platform = detectPlatform(url);
if (!platform) throw 'Platform tidak didukung. Hanya IG, TikTok, dan Facebook.';

const form = new URLSearchParams();
form.append('url', url);
form.append('platform', platform);
form.append('siteurl', SITE_URL);

const res = await axios.post(`${SITE_URL}api`, form.toString(), {
headers: {
'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
'Origin': SITE_URL,
'Referer': SITE_URL,
'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
'X-Requested-With': 'XMLHttpRequest'
}
});

const html = res?.data?.html;
if (!html || res?.data?.status !== 'success') throw 'Gagal mengambil data.';

const $ = cheerio.load(html);
const links = [];

$('a.btn[href^="http"]').each((_, el) => {
const link = $(el).attr('href');
if (link && !links.includes(link)) links.push(link);
});

if (links.length === 0) throw 'Tidak ditemukan video.';

let download;
if (platform === 'instagram') {
download = links[0];
} else if (platform === 'tiktok') {
download = links.find(link => /hdplay/.test(link)) || links[0];
} else if (platform === 'facebook') {
download = links.at(-1);
}

return { platform, download };
}

try {
const { platform, download } = await instaTiktokDownloader(text);

await ikann.sendMessage(m.chat, {
video: { url: download },
caption: `✅ *Berhasil!* (${platform.toUpperCase()})`
}, { quoted: m });

} catch (err) {
await ikann.sendMessage(m.chat, {
text: `❌ Error:\n${err.toString()}`
}, { quoted: m });
}

break;
}

case 'tiktok':
case 'tt': {
// Cek jika command sudah diproses
if (m.processedTikTok) return;
m.processedTikTok = true;

if (!text) return reply(`Contoh penggunaan:\n• .${command} <link>`);

const { tiktokDownloaderVideo } = require('./lib/general/scrape');

// Ekstrak opsi dan link
const isVideo = text.includes('-video');
const isAudio = text.includes('-audio');
const isSlide = text.includes('-slide');
const cleanLink = text.replace(/(-video|-audio|-slide)/g, '').trim();

try {
const tiktokData = await tiktokDownloaderVideo(cleanLink);
const audio = tiktokData.medias.find(m => m.type === "audio");
// Format informasi
const info = `📌 *Informasi Video*:
📝 Title: ${tiktokData.title}
⏱ Durasi: ${tiktokData.duration}

👤 Pembuat: ${tiktokData.author} (@${tiktokData.unique_id})
🎵 Musik: ${audio.title}
`;

// Handle opsi video
if (isVideo) {
const hdVideo = tiktokData.medias.find(v => v.quality === 'hd_no_watermark');
if (!hdVideo) return reply('Video HD tidak tersedia');

return await ikann.sendMessage(m.chat, {
video: { url: hdVideo.url },
caption: '© IkannNew 2222'
}, { quoted: m });
}

// Handle opsi audio
if (isAudio) {
return await ikann.sendMessage(m.chat, {
audio: { url: audio.url },
mimetype: 'audio/mpeg',
ptt: false
}, { quoted: m });
}

if (isSlide) {
  try {
    // Ambil semua media yang type === 'image'
    const slides = tiktokData.medias.filter(f => f.type === 'image');
    if (!slides.length) return m.reply('Tidak ada slide ditemukan di media ini.');

    const cards = [];
    async function image(url) {
      const { imageMessage } = await generateWAMessageContent(
        { image: { url } },
        { upload: ikann.waUploadToServer }
      );
      return imageMessage;
    }

    for (let item of slides) {
      cards.push({
        header: {
          imageMessage: await image(item.url),
          hasMediaAttachment: true,
        },
        body: {
          text: `${info}\n🖼 Total Slide: ${slides.length}`,
        },
        nativeFlowMessage: {
          buttons: [
            {
              name: "cta_url",
              buttonParamsJson: JSON.stringify({
                display_text: "🌐 Link Download",
                url: item.url,
                webview_presentation: null,
              }),
            },
          ],
        },
      });
    }

    const msg = generateWAMessageFromContent(
      m.chat,
      {
        viewOnceMessage: {
          message: {
            interactiveMessage: {
              carouselMessage: {
                cards,
                messageVersion: 1,
              },
            },
          },
        },
      },
      {}
    );

    await ikann.relayMessage(msg.key.remoteJid, msg.message, {
      messageId: msg.key.id,
    });

    return;
  } catch (e) {
    console.error(e);
    return m.reply('Maaf kemungkinan itu bukan video tetapi foto.');
  }
}

// Default: tampilkan opsi
let buttons = [
    {
      buttonId: `${_p}${command} ${cleanLink} -video`,
      buttonText: { displayText: '🎥 Video' },
      type: 1
    },
    {
      buttonId: `${_p}${command} ${cleanLink} -audio`,
      buttonText: { displayText: '🎵 Audio' },
      type: 1
    },
    {
      buttonId: `${_p}${command} ${cleanLink} -slide`,
      buttonText: { displayText: '🖼️ Slide' },
      type: 1
    }
  ]

await ikann.sendMessage(m.chat, {
  image: { url: tiktokData.thumbnail },
  caption: info,
  buttons,
  headerType: 4,
  viewOnce: true
}, { quoted: m })

} catch (error) {
console.error('Error processing TikTok:', error);
reply('Gagal memproses link TikTok. Pastikan link valid dan coba lagi.');
}
}
break;

// ==== Search Menu
case 'getstick': {
 if (!text) return m.reply(`Kirim nama stiker pack!\nContoh: .${command} akame`);
 try {
 m.reply('🌀 Prosesss Bossquuu');

 const axios = require('axios');
 const { writeFileSync, unlinkSync, readFileSync } = require('fs');
 const { exec } = require('child_process');
 const path = require('path');

 const res = await axios.get(`https://apii.baguss.web.id/tools/getstickpack?apikey=bagus&query=${encodeURIComponent(text)}`);
 const data = res.data;

 if (!data.success || !data.stickers || data.stickers.length === 0)
 return m.reply('❌ Stiker tidak ditemukan.');

 const randomStickerUrl = data.stickers[Math.floor(Math.random() * data.stickers.length)];
 const response = await axios.get(randomStickerUrl.split('?')[0], { responseType: 'arraybuffer' });

 const inputPath = path.join(__dirname, 'temp.png');
 const outputPath = path.join(__dirname, 'temp.webp');
 writeFileSync(inputPath, response.data);

 exec(`ffmpeg -i "${inputPath}" -vf "scale=512:512:force_original_aspect_ratio=decrease" -c:v libwebp -preset default -an -vsync 0 "${outputPath}"`, async (err) => {
 if (err) {
 console.error('❌ Gagal convert ke sticker:', err);
 return m.reply('Gagal convert stiker.');
 }

 const stickerBuffer = readFileSync(outputPath);
 await ikann.sendMessage(m.chat, { sticker: stickerBuffer }, { quoted: m });
 unlinkSync(inputPath);
 unlinkSync(outputPath);
 });

 } catch (err) {
 console.error(err);
 m.reply('❌ Terjadi kesalahan saat mengambil atau mengonversi stiker.');
 }
}
break;

case 'pin':
case 'pinsrc':
case 'pinimg':
case 'pinimage':
case 'pinterest': {
if (!text) return m.reply('Masukkan keyword\nContoh: .pin kucing')

let res = await fetch(`https://berak.vercel.app/search/pin?q=${encodeURIComponent(text)}`)
let json = await res.json()

if (!json.status || !json.result.length) return m.reply('Tidak ditemukan hasil.')

const hasil = json.result.slice(0, 5) // ambil 10 data
const cards = []
async function image(url) {
const {
imageMessage
} = await generateWAMessageContent({
image: {
url
}
}, {
upload: ikann.waUploadToServer
})
return imageMessage
}
for (let item of hasil) {
cards.push({
header: {
imageMessage: await image(item.image), // fungsi image() harus tersedia
hasMediaAttachment: true,
},
body: {
text: `## *${item.fullname || 'Tidak diketahui'}*\n` +
`> 👤 Upload by: ${item.upload_by}\n` +
`> 👥 Followers: ${item.followers}\n\n` +
`${item.caption || '_Tidak ada caption_'}`,
},
nativeFlowMessage: {
buttons: [{
name: "cta_url",
buttonParamsJson: JSON.stringify({
display_text: "🌐 Sumber Pinterest",
url: item.source,
webview_presentation: null
}),
}],
},
})
}

const msg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
interactiveMessage: {
body: {
text: `🔎 Hasil Pencarian: *${text}*`,
},
carouselMessage: {
cards,
messageVersion: 1
}
}
}
}
}, {})

await ikann.relayMessage(msg.key.remoteJid, msg.message, {
messageId: msg.key.id,
})

break
}

case 'play': {
if (!text) {
return m.reply(`Contoh: ${p_c} aku yang tersakiti`)
}
try {
react()
const play = await yt_search(text)
if (!play || play.length === 0) {
return m.reply('Tidak ada hasil yang ditemukan.')
}

const { title, url, author, ago, duration, views, authorUrl, thumbnail } = play[0]
const body = `• Judul: ${title}\n` +
`• Channel: ${author}\n` +
`• Diupload: ${ago}\n` +
`• Durasi: ${duration}\n` +
`• Views: ${views}\n` +
`• Link: ${url}\n\nKlik *Video* tuk vidio\nKlik *Audio* tuk audio`

const buttons = [
{
buttonId: `${_p}ytmp4 ${url}`,
buttonText: { displayText: 'Video' },
type: 1
},
{
buttonId: `${_p}ytmp3 ${url}`,
buttonText: { displayText: 'Audio' },
type: 1
}
]

await ikann.sendMessage(m.chat, {
image: { url: thumbnail },
caption: body,
footer: null,
buttons: buttons,
headerType: 1,
viewOnce: true
}, { quoted: m })
} catch (err) {
console.error(err)
m.reply('Terjadi kesalahan: '+err)
}
}
break

// ==== Cpanel Menu
case 'cadmin': {
if (!isOwner && !isPatner && !isOwnnel) return onlyNo()
let t = text.split(',');
if (t.length < 2) return m.reply(`Contoh: ${p_c} username,nomor`);
let text__ = t[0]
let emailX = text__
let email = `${emailX}@buyer.ikann`
let username = text__
let name = text__
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
if (!u) return m.reply(`Contoh: ${p_c} nama,nomor`);
let d = (await ikann.onWhatsApp(u.split`@` [0]))[0] || {}
let password = username + "admin"
let f = await fetch(domain + "api/application/users", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
},
"body": JSON.stringify({
"email": email,
"username": username,
"first_name": name,
"last_name": "Admin",
"root_admin": true,
"language": "en",
"password": password.toString()
})
})
let data = await f.json();
if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
m.reply(`BERHASILCADMIN!
• ID: ${user.id}
• UUID: ${user.uuid}
• Email: ${user.email}

Data lainnya sudah terkirim ke
privat chat...`)
let teksnyo = `*BERIKUT DATA ADMIN PANEL ANDA*

• ID: ${user.id}
• UUID: ${user.uuid}
• Email: ${user.email}
• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data admin panel baik-baik`
buttonpanel(u,teksnyo,user.username,password.toString(),domain,null)
}
break

case 'dadmin': {
if (!isOwner && !isPatner && !isOwnnel) return onlyNo()
if (!args[0]) return m.reply(`Untuk melihat ID silahkan ketik ${_p}listadmin`)
let cek = await fetch(domain + "api/application/users?page=1", {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
let res2 = await cek.json();
let users = res2.data;
let getid = null
let idadmin = null
await users.forEach(async (e) => {
if (e.attributes.id == args[0] && e.attributes.root_admin == true) {
getid = e.attributes.username
idadmin = e.attributes.id
let delusr = await fetch(domain + `api/application/users/${idadmin}`, {
"method": "DELETE",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
let res = delusr.ok ? {
errors: null
} : await delusr.json()
}
})
if (idadmin == null) return m.reply("ID admin tidak ditemukan!")
m.reply(`Berhasil del admin panel *${getid}*`)
}
break

case 'ladmin': {
if (!isOwner && !isPatner && !isOwnnel) return onlyNo()
let page = args[0] ? args[0] : '1';
let f = await fetch(domain + "api/application/users?page=" + page, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
});
let res = await f.json();
let users = res.data;
let messageText = "Berikut List Admin:\n\n";
for (let user of users) {
let u = user.attributes;
if (u.root_admin) {
messageText += `ID: ${u.id} - Status: ${u.attributes?.user?.server_limit === null ? 'Inactive' : 'Active'}\n`;
messageText += `${u.username}\n`;
messageText += `${u.first_name} ${u.last_name}\n\n`;
}
}
messageText += `Halaman: ${res.meta.pagination.current_page}/${res.meta.pagination.total_pages}\n`;
messageText += `Total: ${res.meta.pagination.count}`;
await ikann.sendMessage(m.chat, {
text: messageText
}, {
quoted: m
});
if (res.meta.pagination.current_page < res.meta.pagination.total_pages) {
m.reply(`Contoh: ${p_c} ${res.meta.pagination.current_page + 1} untuk melihat halaman selanjutnya`);
}
}
break

case '1gb':
case '2gb':
case '3gb':
case '4gb':
case '5gb':
case '6gb':
case '7gb':
case '8gb':
case '9gb':
case '10gb': {
  if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo();

  try {
    const cmd = parseInt(command.replace("gb", ""));
    const cooldownKey = command;
    const COOLDOWN_TIME = 5 * 60 * 1000;
    const now = Date.now();
    const lastUsed = global.db.data.cooldowns[cooldownKey] || 0;

    if (now - lastUsed < COOLDOWN_TIME) {
      let sisa = COOLDOWN_TIME - (now - lastUsed);
      let menit = Math.floor(sisa / 60000);
      let detik = Math.floor((sisa % 60000) / 1000);
      return m.reply(`⏳ Fitur ini sedang cooldown!\nSilakan coba lagi dalam ${menit} menit ${detik} detik.`);
    }

    if (!text) return m.reply(`Contoh: ${p_c} username`);

    let username = text;
    let u = m.sender;
    let name = username;
    let egg = global.eggs;
    let loc = global.locc;

    let memo = String(cmd * 1024);
    let cpu = String(cmd * 50);
    let disk = String(cmd * 10240);

    let email = username + global.gmailPanel;

    if (!u) return;
    let d = (await ikann.onWhatsApp(u.split`@` [0]))[0] || {};
    let password = username + (d.exists ? randomKarakter(4) : '');
    let deskripsi = `${penghitung}`;

    let f = await fetch(domain + "api/application/users", {
      "method": "POST",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey
      },
      "body": JSON.stringify({
        "email": email,
        "username": username,
        "first_name": username,
        "last_name": username,
        "language": "en",
        "password": password.toString()
      })
    });
    let data = await f.json();
    if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
    let user = data.attributes;

    let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
      "method": "GET",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey
      }
    });
    let data2 = await f2.json();
    let startup_cmd = data2?.attributes?.startup || `if [[ -d .git ]] && [[ {{AUTO_UPDATE}} == "1" ]]; then git pull; fi; if [[ ! -z ${NODE_PACKAGES} ]]; then /usr/local/bin/npm install ${NODE_PACKAGES}; fi; if [[ ! -z ${UNNODE_PACKAGES} ]]; then /usr/local/bin/npm uninstall ${UNNODE_PACKAGES}; fi; if [ -f /home/container/package.json ]; then /usr/local/bin/npm install; fi;  if [[ ! -z ${CUSTOM_ENVIRONMENT_VARIABLES} ]]; then      vars=$(echo ${CUSTOM_ENVIRONMENT_VARIABLES} | tr ";" "\n");      for line in $vars;     do export $line;     done fi;  /usr/local/bin/${CMD_RUN};"`;

    m.reply(`_Sedang Membuat Server ${cmd}GB..._`);

    let ctf = `*BERIKUT DATA PANEL ANDA*

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}
• RAM: ${cmd}GB
• Disk: ${cmd * 10}GB
• CPU: ${cpu}%

Simpan data panelmu baik-baik`;
    buttonpanel(u, ctf, user.username, password, domain, null);

    let f3 = await fetch(domain + "api/application/servers", {
      "method": "POST",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey,
      },
      "body": JSON.stringify({
        "name": name,
        "description": deskripsi,
        "user": user.id,
        "egg": parseInt(egg),
        "docker_image": "ghcr.io/parkervcp/yolks:nodejs_20",
        "startup": startup_cmd,
        "environment": {
          "INST": "npm",
          "USER_UPLOAD": "0",
          "AUTO_UPDATE": "0",
          "CMD_RUN": "npm start"
        },
        "limits": {
          "memory": parseInt(memo),
          "swap": 0,
          "disk": parseInt(disk),
          "io": 500,
          "cpu": parseInt(cpu)
        },
        "feature_limits": {
          "databases": 0,
          "backups": 0,
          "allocations": 0
        },
        "deploy": {
          "locations": [parseInt(loc)],
          "dedicated_ip": false,
          "port_range": [],
        },
      })
    });

    let res = await f3.json();
    if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2));
    let server = res.attributes;

    await m.reply(`✅ SUKSES CPANEL ${cmd}GB

ID User : ${user.id}
ID Server : ${server.id}
Ram: ${memo} MB
Disk: ${disk} MB
Cpu: ${cpu}%

Username dan password telah dikirim ke nomor target`);

    global.db.data.cooldowns[cooldownKey] = now;

  } catch (err) {
    console.error(err);
    return m.reply("❌ Terjadi error saat membuat panel!\n" + err.message);
  }
}
break;

case 'unli': {
  if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo();

  try {
    const cooldownKey = 'unli';
    const COOLDOWN_TIME = 5 * 60 * 1000; // 5 menit dalam ms
    const now = Date.now();
    const lastUsed = global.db.data.cooldowns[cooldownKey] || 0;

    if (now - lastUsed < COOLDOWN_TIME) {
      let sisa = COOLDOWN_TIME - (now - lastUsed);
      let menit = Math.floor(sisa / 60000);
      let detik = Math.floor((sisa % 60000) / 1000);
      return m.reply(`⏳ Fitur ini sedang cooldown!\nSilakan coba lagi dalam ${menit} menit ${detik} detik.`);
    }

    if (!text) return m.reply(`Contoh: ${p_c} username`);

    let username = text;
    let u = m.sender;
    let name = username;
    let egg = global.eggs;
    let loc = global.locc;
    let memo = "0";
    let cpu = "0";
    let disk = "0";
    let email = username + global.gmailPanel;

    if (!u) return;
    let d = (await ikann.onWhatsApp(u.split`@` [0]))[0] || {};
    let password = username + (d.exists ? randomKarakter(4) : '');
    let deskripsi = `${penghitung}`;

    // Create user
    let f = await fetch(domain + "api/application/users", {
      "method": "POST",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey
      },
      "body": JSON.stringify({
        "email": email,
        "username": username,
        "first_name": username,
        "last_name": username,
        "language": "en",
        "password": password.toString()
      })
    });
    let data = await f.json();
    if (data.errors) return m.reply(JSON.stringify(data.errors[0], null, 2));
    let user = data.attributes;

    // Ambil data egg
    let f2 = await fetch(domain + "api/application/nests/5/eggs/" + egg, {
      "method": "GET",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey
      }
    });
    let data2 = await f2.json();
    let startup_cmd = data2?.attributes?.startup || `if [[ -d .git ]] && [[ {{AUTO_UPDATE}} == "1" ]]; then git pull; fi; if [[ ! -z ${NODE_PACKAGES} ]]; then /usr/local/bin/npm install ${NODE_PACKAGES}; fi; if [[ ! -z ${UNNODE_PACKAGES} ]]; then /usr/local/bin/npm uninstall ${UNNODE_PACKAGES}; fi; if [ -f /home/container/package.json ]; then /usr/local/bin/npm install; fi;  if [[ ! -z ${CUSTOM_ENVIRONMENT_VARIABLES} ]]; then      vars=$(echo ${CUSTOM_ENVIRONMENT_VARIABLES} | tr ";" "\n");      for line in $vars;     do export $line;     done fi;  /usr/local/bin/${CMD_RUN};"`; // fallback default startup

    m.reply(`_Sedang Membuat Server..._`);

    // Kirim data panel ke user
    let ctf = `*BERIKUT DATA PANEL ANDA*

• Username: ${user.username}
• Password: ${password.toString()}
• Server: ${domain}

Simpan data panelmu baik-baik`;
    buttonpanel(u, ctf, user.username, password, domain, null);

    // Create server
    let f3 = await fetch(domain + "api/application/servers", {
      "method": "POST",
      "headers": {
        "Accept": "application/json",
        "Content-Type": "application/json",
        "Authorization": "Bearer " + apikey,
      },
      "body": JSON.stringify({
        "name": name,
        "description": deskripsi,
        "user": user.id,
        "egg": parseInt(egg),
        "docker_image": "ghcr.io/parkervcp/yolks:nodejs_20",
        "startup": startup_cmd,
        "environment": {
          "INST": "npm",
          "USER_UPLOAD": "0",
          "AUTO_UPDATE": "0",
          "CMD_RUN": "npm start"
        },
        "limits": {
          "memory": memo,
          "swap": 0,
          "disk": disk,
          "io": 500,
          "cpu": cpu
        },
        "feature_limits": {
          "databases": 0,
          "backups": 0,
          "allocations": 0
        },
        "deploy": {
          "locations": [parseInt(loc)],
          "dedicated_ip": false,
          "port_range": [],
        },
      })
    });

    let res = await f3.json();
    if (res.errors) return m.reply(JSON.stringify(res.errors[0], null, 2));
    let server = res.attributes;

    await m.reply(`✅ SUKSES CPANEL

ID User : ${user.id}
ID Server : ${server.id}
Ram: ${memo}
Disk: ${disk}
Cpu: ${cpu}%

Username dan password telah dikirim ke nomor target`);

    // Simpan cooldown
    global.db.data.cooldowns[cooldownKey] = now;

  } catch (err) {
    console.error(err);
    return m.reply("❌ Terjadi error saat membuat panel!\n" + err.message);
  }
}
break;

case 'listserver': {
if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo();

let f = await fetch(domain + "api/application/servers", {
method: "GET",
headers: {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
});

let res = await f.json();
let servers = res.data;

const rows = [];

for (let server of servers) {
let s = server.attributes;
let f3 = await fetch(domain + "api/client/servers/" + s.uuid.split`-`[0] + "/resources", {
method: "GET",
headers: {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + capikey
}
});

let data = await f3.json();
let status = data?.attributes?.current_state || s.status || "unknown";

rows.push({
header: `🖥️ ${s.name}`,
title: `🆔 ID: ${s.id}`,
description: `📡 Status: ${status}`,
id: `.delserver ${s.id}`
});
}

const listnye = {
title: `Daftar Server`,
sections: [
{
title: `📦 Total Server: ${res.meta.pagination.count}`,
highlight_label: '',
rows: rows.length > 0 ? rows : [{ title: 'Tidak ada server ditemukan', id: '', description: '' }]
}
]
};

listbut2(m.chat, `Berikut daftar semua server yang ada di panel:`, listnye, m);
}
break;

case 'delserver': {
if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo()
let srv = args[0]
if (!srv) return m.reply('ID nya mana?')
let f = await fetch(domain + "api/application/servers/" + srv, {
"method": "DELETE",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
}
})
let res = f.ok ? {
errors: null
} : await f.json()
if (res.errors) return m.reply('Server tidak ditemukan!')
m.reply('Sukses menghapus server!')
}
break

case 'listuser': {
if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo();

let f = await fetch(domain + "api/application/users", {
method: "GET",
headers: {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
});

let res = await f.json();
let users = res.data;

const rows = users.map((user, i) => {
let uu = user.attributes;
return {
header: `📛 ID: ${uu.id} - ${uu.username}`,
title: `Hapus server dengan id ${uu.id}`,
id: `.deluser ${uu.id}`,
};
});

const listnye = {
title: `Berikut daftar user`,
sections: [
{
title: `📦 Total user: ${res.meta.pagination.count}`,
highlight_label: '',
rows: rows.length > 0 ? rows : [{ title: 'Tidak ada user ditemukan', id: ``, description: `` }]
}
]
};

listbut2(m.chat, `Berikut daftar user yang ada di panel`, listnye, m);
}
break;

case 'deluser': {
if (!isOwner && !isReseller && !isAdminnel && !isOwnnel && !isPatner && !isPremium) return onlyNo()
let usr = args[0]
if (!usr) return m.reply('ID nya mana?')
let f = await fetch(domain + "api/application/users/" + usr, {
"method": "DELETE",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
let res = f.ok ? {
errors: null
} : await f.json()
if (res.errors) return m.reply('User tidak ditemukan!')
m.reply('Sukses menghapus user!')
}
break

case 'alldel': {
const t = text.split('-');
let srv = t[0]
let usr = t[1]
let f = await fetch(domain + "api/application/servers/" + srv, {
"method": "DELETE",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
}
})
let res = f.ok ? {
errors: null
} : await f.json()
if (res.errors) return m.reply('Server tidak ditemukan!')
m.reply('Sukses menghapus server!')

let u = await fetch(domain + "api/application/users/" + usr, {
"method": "DELETE",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
let ros = u.ok ? {
errors: null
} : await u.json()
if (ros.errors) return m.reply('User tidak ditemukan!')
m.reply('Sukses menghapus user!')
}
break

// ==== Maker Menu
case 'iqc':
case 'iphone': {
try {
if (!text) return m.reply(`${p_c} halo dunia`)

let time = encodeURIComponent(new Date().toLocaleTimeString('id-ID', { 
hour: '2-digit', 
minute: '2-digit', 
hour12: false 
}));

let battery = Math.floor(Math.random() * 100) + 1;

let msgText = encodeURIComponent(text);

let url = `https://brat.siputzx.my.id/iphone-quoted?time=${time}&batteryPercentage=${battery}&carrierName=INDOSAT&messageText=${msgText}&emojiStyle=apple`;

await ikann.sendMessage(m.chat, { image: { url }, caption: 'Nih hasilnya' }, { quoted: m });
} catch (e) {
m.reply('Terjadi error: ' + e.message);
}
}
break;

// ==== Store Menu
case 'addsewa': {
  try {
    if (!isOwner) return onlyOwn()
    if (args.length < 2) return m.reply(`${p_c}addsewa https://chat.whatsapp.com/xxxx 30d`)

    let url = (args[0] || '').trim()
    let matchLink = url.match(/chat\.whatsapp\.com\/([A-Za-z0-9]+)/)
    if (!matchLink) return m.reply('Link grup tidak valid.')
    let code = matchLink[1]

    let dur = (args[1] || '').trim().toLowerCase()
    let md = dur.match(/^(\d+)\s*([smhd])$/i)
    if (!md) return m.reply('Format durasi salah! Gunakan: 1s / 1m / 1h / 1d')
    let val = parseInt(md[1])
    let unit = md[2]
    let waktuMs = unit === 's' ? val * 1000 : unit === 'm' ? val * 60 * 1000 : unit === 'h' ? val * 60 * 60 * 1000 : val * 24 * 60 * 60 * 1000

    let info = await ikann.groupGetInviteInfo(code).catch(() => null)
    let groupId = info?.id || null
    let groupName = info?.subject || '-'

    let res = await ikann.groupAcceptInvite(code).catch(() => null)
    if (!groupId) groupId = (res && (res.gid || res.id || (typeof res === 'string' ? res : null))) || null
    if (!groupId) return m.reply('Gagal mendapatkan ID grup.')

    if (!groupName || groupName === '-') {
      let metadata = await ikann.groupMetadata(groupId).catch(() => ({}))
      groupName = metadata?.subject || groupName || '-'
    }

    let expired = Date.now() + waktuMs

    let dataArray = loadSewa()
    if (dataArray.find(v => v.id === groupId)) return m.reply('Grup ini sudah disewa.')

    let newData = { id: groupId, nama: groupName, expired, durasi: dur }
    dataArray.push(newData)
    saveSewa(dataArray)

    await ikann.sendMessage(groupId, { text: `✅ *BOT DISEWA SELAMA ${dur.toUpperCase()}*\n⏰ Exp: ${new Date(expired).toLocaleString('id-ID')}` })
    m.reply(`✅ Berhasil menyewa grup *${groupName}* selama ${dur.toUpperCase()}`)
  } catch (err) {
    m.reply(String(err))
  }
}
break

case 'delsewa': {
  if (!isOwner) return onlyOwn()
  if (!m.isGroup) return onlyGrup()

  let dataArray = loadSewa()
  let index = dataArray.findIndex(v => v.id === m.chat)
  if (index === -1) return m.reply('❌ Grup ini tidak terdaftar dalam sewa.')

  dataArray.splice(index, 1)
  saveSewa(dataArray)
  m.reply('✅ Sewa grup ini berhasil dihapus.')
}
break

case 'ceksewa': {
  if (!m.isGroup) return onlyGrup()
  let dataArray = loadSewa()
  let data = dataArray.find(v => v.id === m.chat)
  if (!data) return m.reply('❌ Grup ini tidak memiliki sewa.')

  let remaining = data.expired - Date.now()
  if (remaining <= 0) return m.reply('❌ Masa sewa grup ini sudah habis.')

  let days = Math.floor(remaining / (1000 * 60 * 60 * 24))
  let hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  let minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))

  m.reply(`⏰ Sewa grup ini tersisa: ${days} hari, ${hours} jam, ${minutes} menit`)
}
break

case 'listsewa': {
  let dataArray = loadSewa()
  if (dataArray.length === 0) return m.reply('❌ Belum ada grup yang menyewa bot.')

  let teks = '*📋 LIST SEWA BOT 📋*\n\n'
  for (let v of dataArray) {
    let remaining = v.expired - Date.now()
    let status
    if (remaining <= 0) {
      status = '❌ Habis'
    } else {
      let days = Math.floor(remaining / (1000 * 60 * 60 * 24))
      let hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
      let minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
      status = `${days}h ${hours}j ${minutes}m`
    }
    teks += `📌 Nama: ${v.nama}\n🆔 ID: ${v.id}\n⏰ Exp: ${status}\n\n`
  }

  ikann.sendMessage(m.chat, { text: teks }, { quoted: m })
}
break
// ==== Grup Menu
case 'join':
case 'joingc': {
  if (!isOwner) return onlyOwn();
  if (!text) return m.reply(`Contoh: ${p_c} linkgc`)
  if (!args[0].includes('whatsapp.com')) return m.reply('Harus berupa link grup WhatsApp!')
  ikann.sendMessage(m.chat, {
    text: 'Sukses join ke grup.'
  }, {
    quoted: m
  })
  let result = args[0].split('https://chat.whatsapp.com/')[1]
  await ikann.groupAcceptInvite(result)
}
break

case 'antipromosi': {
if (!m.isGroup) return ikann.sendMessage(m.chat, { text: '❌ Hanya untuk grup.' }, { quoted: m });
if (!isAdmins && !isOwner) return ikann.sendMessage(m.chat, { text: '❌ Hanya admin yang bisa mengatur.' }, { quoted: m });

if (!global.db.data.chats[m.chat]) global.db.data.chats[m.chat] = {};
if (!global.db.data.chats[m.chat].antipromosi) {
global.db.data.chats[m.chat].antipromosi = { aktif: false, list: [] };
}

const mode = q.trim().toLowerCase();
if (mode === 'on') {
global.db.data.chats[m.chat].antipromosi.aktif = true;
ikann.sendMessage(m.chat, { text: '✅ Antipromosi *diaktifkan*.' }, { quoted: m });
} else if (mode === 'off') {
global.db.data.chats[m.chat].antipromosi.aktif = false;
ikann.sendMessage(m.chat, { text: '❌ Antipromosi *dimatikan*.' }, { quoted: m });
} else {
ikann.sendMessage(m.chat, { text: '❓ Gunakan:\n.antipromosi on\n.antipromosi off' }, { quoted: m });
}
break;
}

case 'hapusantipromosi': {
if (!m.isGroup) return ikann.sendMessage(m.chat, { text: '❌ Hanya untuk grup.' }, { quoted: m });
if (!isAdmins && !isOwner) return ikann.sendMessage(m.chat, { text: '❌ Hanya admin yang bisa menghapus.' }, { quoted: m });

// Inisialisasi data jika belum ada
if (!global.db.data.chats[m.chat]) global.db.data.chats[m.chat] = {};
if (!global.db.data.chats[m.chat].antipromosi) {
global.db.data.chats[m.chat].antipromosi = { aktif: false, list: [] };
}

const kataInput = q.trim().toLowerCase();
const listAsli = global.db.data.chats[m.chat].antipromosi.list;

// Cek apakah kata ada (tanpa mempedulikan huruf besar/kecil)
const index = listAsli.findIndex(kata => kata.toLowerCase().trim() === kataInput);

if (index === -1) {
return ikann.sendMessage(m.chat, { text: `❌ Kata "${kataInput}" tidak ditemukan di daftar antipromosi.` }, { quoted: m });
}

// Hapus kata dari list
const kataDihapus = listAsli.splice(index, 1)[0]; // ambil sekaligus hapus

return ikann.sendMessage(m.chat, { text: `✅ Kata "${kataDihapus}" berhasil dihapus dari daftar antipromosi.` }, { quoted: m });
}
break

case 'listantipromosi': {
if (!m.isGroup) return ikann.sendMessage(m.chat, { text: '❌ Hanya untuk grup.' }, { quoted: m });

// Inisialisasi jika belum ada
if (!global.db.data.chats[m.chat]) global.db.data.chats[m.chat] = {}
if (!global.db.data.chats[m.chat].antipromosi) {
global.db.data.chats[m.chat].antipromosi = { aktif: false, list: [] }
}

const list = global.db.data.chats[m.chat].antipromosi.list
if (!list || list.length === 0) {
return ikann.sendMessage(m.chat, { text: '📭 Belum ada kata antipromosi yang ditambahkan.' }, { quoted: m });
}

let teks = `📛 *Daftar Kata Antipromosi Grup Ini:*\n\n`
teks += list.map((v, i) => `${i + 1}. ${v}`).join('\n')

ikann.sendMessage(m.chat, { text: teks }, { quoted: m });
break;
}

case 'addantipromosi': {
if (!m.isGroup) return ikann.sendMessage(m.chat, { text: '❌ Hanya untuk grup.' }, { quoted: m });
if (!isAdmins && !isOwner) return ikann.sendMessage(m.chat, { text: '❌ Hanya admin yang bisa menambahkan.' }, { quoted: m });

if (!global.db.data.chats[m.chat]) global.db.data.chats[m.chat] = {};
if (!global.db.data.chats[m.chat].antipromosi) {
global.db.data.chats[m.chat].antipromosi = { aktif: false, list: [] };
}

const input = q.split(',').map(v => v.trim().toLowerCase()).filter(Boolean);
const added = [];

for (let word of input) {
if (!global.db.data.chats[m.chat].antipromosi.list.includes(word)) {
global.db.data.chats[m.chat].antipromosi.list.push(word);
added.push(word);
}
}

if (added.length > 0) {
return ikann.sendMessage(m.chat, { text: `✅ Ditambahkan ke daftar:\n• ${added.join('\n• ')}` }, { quoted: m });
} else {
return ikann.sendMessage(m.chat, { text: '❗ Semua kata sudah ada sebelumnya.' }, { quoted: m });
}
}

case 'welcome': {
if (!isGroup) return reply('Hanya bisa digunakan di grup');
if (!isAdmins) return reply('Hanya admin yang bisa mengaktifkan');
if (args[0] === 'on') {
let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].isWelcome = true;
await saveWelcomeData(data);
reply('✅ Welcome diaktifkan.');
} else if (args[0] === 'off') {
let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].isWelcome = false;
await saveWelcomeData(data);
reply('❌ Welcome dimatikan.');
} else {
reply('Format: .welcome on/off');
}
}
break;

case 'goodbye': {
if (!isGroup) return reply('Hanya bisa digunakan di grup');
if (!isAdmins) return reply('Hanya admin yang bisa mengaktifkan');
if (args[0] === 'on') {
let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].isGoodbye = true;
await saveWelcomeData(data);
reply('✅ Welcome diaktifkan.');
} else if (args[0] === 'off') {
let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].isGoodbye = false;
await saveWelcomeData(data);
reply('❌ Welcome dimatikan.');
} else {
reply('Format: .welcome on/off');
}
}
break;

case 'setwelcome': {
if (!isGroup) return reply('❌ Hanya bisa digunakan di grup');
if (!isAdmins) return reply('❌ Hanya admin yang bisa mengatur welcome message');
if (!text) return reply('⚠️ Masukkan teks welcome.\nContoh:\n.setwelcome Halo @user, selamat datang di @group');

let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].welcome = text;
data[m.chat].isWelcome = true; // Aktifkan otomatis
await saveWelcomeData(data);

reply('✅ Pesan *Welcome* berhasil disimpan dan diaktifkan.\n\nGunakan @user dan @group untuk dynamic tag.');
}
break;

case 'setgoodbye': {
if (!isGroup) return reply('❌ Hanya bisa digunakan di grup');
if (!isAdmins) return reply('❌ Hanya admin yang bisa mengatur goodbye message');
if (!text) return reply('⚠️ Masukkan teks goodbye.\nContoh:\n.setgoodbye Sampai jumpa @user dari @group');

let data = await loadWelcomeData();
data[m.chat] = data[m.chat] || {};
data[m.chat].goodbye = text;
data[m.chat].isGoodbye = true; // Aktifkan otomatis
await saveWelcomeData(data);

reply('✅ Pesan *Goodbye* berhasil disimpan dan diaktifkan.\n\nGunakan @user dan @group untuk dynamic tag.');
}
break;

case 'antilink': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antilink) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antilink = true
m.reply('Sukses mengaktifkan antilink!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antilink) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antilink = false
m.reply('Sukses menonaktifkan antilink!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antilinkgc': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antilinkgc) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antilinkgc = true
m.reply('Sukses mengaktifkan antilinkgc!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antilinkgc) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antilinkgc = false
m.reply('Sukses menonaktifkan antilinkgc!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antilinkch': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antilinkch) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antilinkch = true
m.reply('Sukses mengaktifkan antilinkch!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antilinkch) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antilinkch = false
m.reply('Sukses menonaktifkan antilinkch!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antitoxic': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antitoxic) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antitoxic = true
m.reply('Sukses mengaktifkan antitoxic!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antitoxic) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antitoxic = false
m.reply('Sukses menonaktifkan antitoxic!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antihidetag': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antihidetag) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antihidetag = true
m.reply('Sukses mengaktifkan antihidetag!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antihidetag) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antihidetag = false
m.reply('Sukses menonaktifkan antihidetag!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antitagsw': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
if (args[0] === 'on') {
if (db.data.chats[m.chat].antitagsw) return m.reply(`Sudah aktif sebelumnya`)
db.data.chats[m.chat].antitagsw = true
m.reply('Sukses mengaktifkan antitagsw!')
} else if (args[0] === 'off') {
if (!db.data.chats[m.chat].antitagsw) return m.reply(`Sudah nonaktifkan sebelumnya`)
db.data.chats[m.chat].antitagsw = false
m.reply('Sukses menonaktifkan antitagsw!')
} else {
m.reply(`Contoh: ${p_c} on/off`)
}
}
break

case 'antispam': {
if (!isOwner) return onlyOwn()
if (!args[0]) return m.reply(`Contoh: ${p_c} on/off`)
if (args[0] === 'on') {
global.antispam = true
await m.reply('Sukses mengaktifkan antispam.')
} else if (args[0] === 'off') {
global.antispam = false
await m.reply('Sukses menonaktifkan antispam.')
}
}
break

case 'listgc': {
if (!isOwner) return onlyOwn();

try {
// Mode detail grup
if (args[0] && args[0].startsWith('detail_')) {
const groupId = args[0].replace('detail_', '');
const groupInfo = await ikann.groupMetadata(groupId).catch(() => null);

if (!groupInfo) return reply('❌ Grup tidak ditemukan atau bot sudah keluar.');

// Format detail grup
const creationDate = groupInfo.creation 
? moment(groupInfo.creation * 1000).tz('Asia/Jakarta').format('DD/MM/YYYY HH:mm') + ' WIB'
: 'Tidak Diketahui';
const adminCount = groupInfo.participants?.filter(p => p.admin).length || 0;
const teks = `📌 *DETAIL GRUP*\n\n` +
 `*Nama:* ${groupInfo.subject || 'Tanpa Nama'}\n` +
 `*ID:* \`${groupId}\`\n` +
 `*Anggota:* ${groupInfo.participants?.length || 0} (${adminCount} admin)\n` +
 `*Dibuat:* ${creationDate}`;

const detailButtons = {
title: 'AKSI GRUP',
sections: [{
title: 'Pilihan Aksi',
rows: [
{
title: "🔙 Kembali ke List",
description: "Kembali ke daftar grup",
id: ".listgc"
}
]
}]
};

const detailMsg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
messageContextInfo: {
deviceListMetadata: {},
deviceListMetadataVersion: 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: global.chjid,
newsletterName: 'ɪᴋᴀɴɴɴᴇᴡ - ᴜᴘᴅᴀᴛᴇ',
serverMessageId: null,
},
businessMessageForwardInfo: {
businessOwnerJid: ikann.decodeJid(ikann.user.id)
},
externalAdReply: {
title: global.lengkap,
body: `Wʜᴀᴛᴀᴘᴘ - Bᴏᴛs ʙʏ ${ownername}`,
thumbnailUrl: thum169,
sourceUrl: '',
mediaType: 1,
renderLargerThumbnail: true
}
},
body: proto.Message.InteractiveMessage.Body.create({ text: teks }),
footer: proto.Message.InteractiveMessage.Footer.create({ text: '' }),
header: proto.Message.InteractiveMessage.Header.create({
title: '📌 DETAIL GRUP',
subtitle: groupInfo.subject || 'Tanpa Nama',
hasMediaAttachment: true,
...(await prepareWAMessageMedia({
image: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
mimetype: "image/jpeg"
}, {
upload: ikann.waUploadToServer
}))
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
name: "single_select",
buttonParamsJson: JSON.stringify(detailButtons)
},
{
name: "cta_copy",
buttonParamsJson: `{"display_text":"📋 Salin ID","copy_code":"${groupId}"}`
}
]
})
})
}
}
}, { quoted: m });

await delay(500);
return await ikann.relayMessage(detailMsg.key.remoteJid, detailMsg.message, {
messageId: detailMsg.key.id
});
}

// Mode list grup utama
const allGroups = Object.values(await ikann.groupFetchAllParticipating())
.filter(g => g.id && g.subject)
.sort((a, b) => a.subject.localeCompare(b.subject));

if (!allGroups.length) return reply('❌ Bot belum gabung di grup manapun.');

// Kategorisasi grup
const activeGroups = allGroups.filter(g => g.participants?.length > 10);
const otherGroups = allGroups.filter(g => g.participants?.length <= 10);

const groupList = {
title: 'LIST GROUP BOT',
sections: [
{
title: 'Grup Aktif (10+ anggota)',
highlight_label: '',
rows: activeGroups.map((group, idx) => ({
title: `${idx + 1}. ${group.subject.substring(0, 20)}${group.subject.length > 20 ? '...' : ''}`,
description: `👥 ${group.participants?.length || 0} anggota | 🆔 ${group.id.substring(0, 8)}...`,
id: `.listgc detail_${group.id}`
}))
},
{
title: 'Grup Lainnya',
highlight_label: '',
rows: otherGroups.map((group, idx) => ({
title: `${activeGroups.length + idx + 1}. ${group.subject.substring(0, 20)}${group.subject.length > 20 ? '...' : ''}`,
description: `👥 ${group.participants?.length || 0} anggota | 🆔 ${group.id.substring(0, 8)}...`,
id: `.listgc detail_${group.id}`
}))
}
]
};

const teks = `📁 *DAFTAR GRUP BOT*\n\n` +
 `Total ${allGroups.length} grup\n` +
 `• ${activeGroups.length} grup aktif\n` +
 `• ${otherGroups.length} grup lainnya`;

const listMsg = generateWAMessageFromContent(m.chat, {
viewOnceMessage: {
message: {
messageContextInfo: {
deviceListMetadata: {},
deviceListMetadataVersion: 2
},
interactiveMessage: proto.Message.InteractiveMessage.create({
contextInfo: {
mentionedJid: [m.sender],
forwardingScore: 9999,
isForwarded: true,
forwardedNewsletterMessageInfo: {
newsletterJid: global.chjid,
newsletterName: 'ɪᴋᴀɴɴɴᴇᴡ - ᴜᴘᴅᴀᴛᴇ',
serverMessageId: null,
},
businessMessageForwardInfo: {
businessOwnerJid: ikann.decodeJid(ikann.user.id)
},
externalAdReply: {
title: global.lengkap,
body: `Wʜᴀᴛᴀᴘᴘ - Bᴏᴛs ʙʏ ${ownername}`,
thumbnailUrl: thum169,
sourceUrl: '',
mediaType: 1,
renderLargerThumbnail: true
}
},
body: proto.Message.InteractiveMessage.Body.create({ text: teks }),
footer: proto.Message.InteractiveMessage.Footer.create({ 
text: 'Pilih grup untuk melihat detail' 
}),
header: proto.Message.InteractiveMessage.Header.create({
title: '📋 LIST GROUP',
subtitle: `Total ${allGroups.length} grup`,
hasMediaAttachment: true,
...(await prepareWAMessageMedia({
image: fs.readFileSync('./lib/thumbnail/thumbnail169.jpg'),
mimetype: "image/jpeg"
}, {
upload: ikann.waUploadToServer
}))
}),
nativeFlowMessage: proto.Message.InteractiveMessage.NativeFlowMessage.create({
buttons: [
{
name: "single_select",
buttonParamsJson: JSON.stringify(groupList)
},
{
name: "cta_url",
buttonParamsJson: `{"display_text":"📢 Channel","url":"https://whatsapp.com/channel/0029Vb6BnbsB4hdNFnu4gv3d"}`
}
]
})
})
}
}
}, { quoted: m });

await delay(500);
await ikann.relayMessage(listMsg.key.remoteJid, listMsg.message, {
messageId: listMsg.key.id
});

} catch (err) {
console.error('Error in listgc command:', err);
reply('❌ Gagal memuat daftar grup. Silakan coba lagi nanti.');
}
}
break

case 'ban': {
if (!isOwner) return onlyOwn()
try {
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (own.includes(users)) return m.reply('Masa ke owner sendiri.')
if (!m.mentionedJid[0] && !m.quoted && !text) return m.reply(`Tag/kutip pesan seseorang!`)
global.db.data.users[users].banned = true
m.reply(`Sukses banned user.`)
} catch (err) {
m.reply(`Tag/kutip pesan seseorang!`)
}
}
break

case 'unban': {
if (!isOwner) return onlyOwn()
try {
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
if (!m.mentionedJid[0] && !m.quoted && !text) return m.reply(`Tag/kutip pesan seseorang!`)
global.db.data.users[users].banned = false
m.reply(`Sukses unbanned user.`)
} catch (err) {
m.reply(`Tag/kutip pesan seseorang!`)
}
}
break

case 'listban': {
let bannedUsers = Object.keys(global.db.data.users).filter(user => global.db.data.users[user].banned)
if (bannedUsers.length === 0) return m.reply('Tidak ada user yang dibanned')
let txt = `List user yang dibanned\nTotal: ${bannedUsers.length}\n\n`
for (let user of bannedUsers) {
txt += `• @${user.split('@')[0]}\n`
}
m.reply(txt)
}
break

case 'afk': {
if (!m.isGroup) return onlyGrup()
if (m.key.fromMe) return m.reply('Bot tidak dapat AFK')
if (isAfkOn) return m.reply('AFK sudah diaktifkan sebelumnya')
let reason = text ? text : 'Tidak ada.'
afk.addAfkUser(m.sender, Date.now(), reason, _afk)
m.reply(`@${m.sender.split('@')[0]} sedang AFK\nAlasan: ${reason}`)
}
break

case 'kudeta':
if (!m.isGroup) return reply('Fitur ini hanya bisa digunakan di dalam grup!');
if (!isAdmins) return reply('Fitur ini hanya bisa digunakan oleh admin grup!');
if (!isBotAdmins) return reply('Bot harus menjadi admin untuk menjalankan fitur ini!');

reply(`Kudeta dimulai...\nMengeluarkan semua anggota (kecuali admin & bot)...`);

for (let participant of groupMembers) {
let jid = participant.id;
let isGroupAdmin = groupAdmins.includes(jid);

if (jid !== botNumber && jid !== m.sender && !isGroupAdmin) {
await delay(1500); // jeda agar tidak spam
await ikann.groupParticipantsUpdate(m.chat, [jid], 'remove').catch(() => {});
}
}

reply('✅ Kudeta selesai! Semua anggota telah dikeluarkan.');
break;

case 'add': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()

let users = m.quoted ? m.quoted.sender : m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

if (!m.quoted && !m.mentionedJid.length && !text) {
return m.reply('Tulis nomor yang mau di add')
}

try {
const participants = await ikann.groupMetadata(m.chat)
if (participants.participants.some(p => p.id === users)) {
return m.reply('Target udah ada di grup.')
}
await ikann.groupParticipantsUpdate(m.chat, [users], 'add')
m.reply('Sukses nambahin target.')
} catch (err) {
m.reply('Terjadi kesalahan: '+err)
}
}
break

case 'kick': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()

let users = m.quoted ? m.quoted.sender : m.mentionedJid[0] ? m.mentionedJid[0] : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

if (!m.quoted && !m.mentionedJid.length && !text) {
return m.reply('Tag/kutip pesan seseorang!')
}

try {
const participants = await ikann.groupMetadata(m.chat)
const ownerNumber = global.owner + '@s.whatsapp.net'

if (users === ownerNumber || users === botNumber) {
return m.reply('Ga bisa ngeluarin admin utama atau bot.')
}

if (!participants.participants.some(p => p.id === users)) {
return m.reply('Target nggak ada di grup.')
}

await ikann.groupParticipantsUpdate(m.chat, [users], 'remove')
m.reply('Sukses kick target.')
} catch (err) {
m.reply('Terjadi kesalahan.')
}
}
break

case 'addtime': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()

if (!m.quoted && !m.mentionedJid.length && !text) {
return m.reply('Tag/kutip pesan seseorang!')
}

const timeUnits = { detik: 1000, menit: 60000, jam: 3600000, hari: 86400000 }
const duration = parseInt(args[0])
const unit = args[1]?.toLowerCase()
const multiplier = timeUnits[unit]

if (!multiplier || isNaN(duration) || duration <= 0) {
return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${p_c} 10 detik`)
}

const timer = duration * multiplier
m.reply(`Add time ${duration} ${unit} dimulai sekarang!`)

setTimeout(async () => {
let users = m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const participants = await ikann.groupMetadata(m.chat)

if (participants.participants.some(p => p.id === users)) {
return m.reply('Target udah ada di grup.')
}

await ikann.groupParticipantsUpdate(m.chat, [users], 'add')
m.reply('Sukses nambahin target.')
}, timer)
}
break

case 'kicktime': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()

if (!m.quoted && !m.mentionedJid.length && !text) {
return m.reply('Tag/kutip pesan seseorang!')
}

const timeUnits = { detik: 1000, menit: 60000, jam: 3600000, hari: 86400000 }
const duration = parseInt(args[0])
const unit = args[1]?.toLowerCase()
const multiplier = timeUnits[unit]

if (!multiplier || isNaN(duration) || duration <= 0) {
return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${p_c} 10 detik`)
}

const timer = duration * multiplier
m.reply(`Kick time ${duration} ${unit} dimulai sekarang!`)

setTimeout(async () => {
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
const participants = await ikann.groupMetadata(m.chat)
const ownerNumber = global.owner + '@s.whatsapp.net'

if (users === ownerNumber || users === botNumber) {
return m.reply('Ga bisa ngeluarin admin utama atau bot.')
}

if (!participants.participants.some(p => p.id === users)) {
return m.reply('Target nggak ada di grup.')
}

await ikann.groupParticipantsUpdate(m.chat, [users], 'remove')
m.reply('Sukses kick target.')
}, timer)
}
break

case 'undang':
case 'invite': {
if (!m.isGroup) return onlyGrup()
if (!isBotAdmins) return onlyBotAdmin()
if (!text) return m.reply(`Contoh: ${p_c} 628xx`)
if (text.includes('+')) return m.reply(`Masukan nomor tanpa "+"`)

const phoneNumber = text.replace(/[^0-9]/g, '')
if (phoneNumber !== text || isNaN(phoneNumber)) return m.reply(`Hanya Angka! dan masukan kode (nomor) negara tanpa spasi atau tanda lain seperti "-" atau "."`)
let link = 'https://chat.whatsapp.com/'+await ikann.groupInviteCode(m.chat)

await ikann.sendMessage(`${text}@s.whatsapp.net`, {
text: `*GROUP INVITATION*\n\nAdmin dari *${groupMetadata.subject}* mengundang kamu untuk bergabung nih.\n${link}`,
mentions: [m.sender]
})

m.reply('Sukses mengundang nomor target!')
}
break

case 'linkgc': {
if (!m.isGroup) return onlyGrup()
if (!isBotAdmins) return onlyBotAdmin()
let responsee = await ikann.groupInviteCode(m.chat)
ikann.sendTeks(m.chat, `https://chat.whatsapp.com/${responsee}\n\nLink grup: ${groupMetadata.subject}`, m, {
detectLink: true
})
}
break

case 'revoke': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
await ikann.groupRevokeInvite(m.chat)
.then(res => {
m.reply(`Sukses menyetel ulang link grup`)
}).catch(() => m.reply('Terjadi kesalahan'))
}
break

case 'promote': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
await ikann.groupParticipantsUpdate(m.chat, [users], 'promote').then((res) => m.reply('Sukses promote target')).catch((err) => m.reply('Terjadi kesalahan'))
}
break

case 'demote': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
let users = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
await ikann.groupParticipantsUpdate(m.chat, [users], 'demote').then((res) => m.reply('Sukses demote target')).catch((err) => m.reply('Terjadi kesalahan'))
}
break

case 'h':
case 'hidetag': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyOa()
if (m.quoted) {
ikann.sendMessage(m.chat, {
forward: m.quoted.fakeObj,
mentions: participants.map(a => a.id)
})
}
if (!m.quoted) {
ikann.sendMessage(m.chat, {
text: q ? q : '',
mentions: participants.map(a => a.id)
}, {
quoted: ftext
})
}
}
break

case 'tagall': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyOa()
if (!isBotAdmins) return onlyBotAdmin()
let teks = `*👥 Tag All By Admin*
 
Pesan: ${q ? q : 'Tidak ada'}\n\n`
for (let mem of participants) {
teks += `• @${mem.id.split('@')[0]}\n`
}
ikann.sendMessage(m.chat, {
text: teks,
mentions: participants.map(a => a.id)
}, {
quoted: m
})
}
break

case 'totag': {
if (!m.isGroup) return onlyGrup()
if (!isOwner && !isAdmins) return onlyOa()
if (!isBotAdmins) return onlyBotAdmin()
if (!m.quoted) return m.reply(`Kutip pesan dengan caption ${p_c}`)
ikann.sendMessage(m.chat, {
forward: m.quoted.fakeObj,
mentions: participants.map(a => a.id)
})
}
break

case 'open':
case 'buka': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
ikann.groupSettingUpdate(m.chat, 'not_announcement')
m.reply(`Sukses membuka grup`)
}
break

case 'close':
case 'tutup': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin()
if (!isBotAdmins) return onlyBotAdmin()
ikann.groupSettingUpdate(m.chat, 'announcement')
m.reply(`Sukses menutup grup`)
}
break

case 'opentime': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin();
if (!isBotAdmins) return onlyBotAdmin();
const timeUnits = {
detik: 1000,
menit: 60000,
jam: 3600000,
hari: 86400000
};
const unit = args[1]?.toLowerCase();
const multiplier = timeUnits[unit];
const duration = parseInt(args[0]);
if (!multiplier || isNaN(duration) || duration <= 0) {
return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${p_c} 10 detik`);
}
const timer = duration * multiplier;
m.reply(`Open time ${duration} ${unit} dimulai dari sekarang!`);
const sendReminder = (message, delay) => {
if (timer > delay) {
setTimeout(() => {
m.reply(message);
}, timer - delay);
}
};
sendReminder(`Pengingat: 10 detik lagi grup akan dibuka!`, 10000);
setTimeout(() => {
const open = `*[ OPEN TIME ]* Grup telah dibuka!`;
ikann.groupSettingUpdate(from, 'not_announcement');
m.reply(open);
}, timer);
}
break

case 'closetime': {
if (!m.isGroup) return onlyGrup()
if (!isAdmins) return onlyAdmin();
if (!isBotAdmins) return onlyBotAdmin();
const timeUnits = {
detik: 1000,
menit: 60000,
jam: 3600000,
hari: 86400000
};
const unit = args[1]?.toLowerCase();
const multiplier = timeUnits[unit];
const duration = parseInt(args[0]);
if (!multiplier || isNaN(duration) || duration <= 0) {
return m.reply(`Pilih:\nDetik\nMenit\nJam\nHari\n\nContoh: ${p_c} 10 detik`);
}
const timer = duration * multiplier;
m.reply(`Close time ${duration} ${unit} dimulai dari sekarang!`);
const sendReminder = (message, delay) => {
if (timer > delay) {
setTimeout(() => {
m.reply(message);
}, timer - delay);
}
};
sendReminder(`Pengingat: 10 detik lagi grup akan ditutup!`, 10000);
setTimeout(() => {
const close = `*[ CLOSE TIME ]* Grup telah ditutup!`;
ikann.groupSettingUpdate(from, 'announcement');
m.reply(close);
}, timer);
}
break

case 'delete':
case 'del': {
if (!froms == botNumber) return m.reply('Kutip pesan bot yang ingin dihapus!')
ikann.sendMessage(m.chat, {
delete: {
remoteJid: m.chat,
fromMe: true,
id: m.quoted.id,
participant: m.quoted.sender
}
})
}
break

// ==== Jpm Menu
case 'addch': {
if (!isOwner) return onlyOwn();
if (!text) return m.reply('❌ Kirimkan ID atau link channel.');

let idToAdd;
const isLink = text.includes('https://whatsapp.com/channel/');
const list = getChList();

if (isLink) {
const code = text.split('https://whatsapp.com/channel/')[1].trim();
if (!code) return m.reply('❌ Link channel tidak valid.');

try {
let res = await ikann.newsletterMetadata('invite', code);
idToAdd = res?.id || null;

if (!idToAdd) return m.reply('❌ Gagal mengambil ID dari link tersebut.');
} catch (e) {
return m.reply('❌ Terjadi kesalahan saat mengambil metadata dari link.');
}

} else if (text.endsWith('@newsletter')) {
idToAdd = text.trim();
} else {
return m.reply('❌ Format tidak valid. Kirim ID newsletter atau link channel.');
}

if (list.includes(idToAdd)) return m.reply('⚠️ ID sudah ada dalam daftar.');

list.push(idToAdd);
updateChList(list);

return m.reply(`✅ Channel ${idToAdd} berhasil ditambahkan ke daftar.`);
}
break;

case 'delch': {
if (!isOwner && !isJasher) return onlyNo();
if (text && text.trim() !== '') {
const idToRemove = text.trim()
let list = getChList()
if (!list.includes(idToRemove)) return m.reply('⚠️ ID tidak ditemukan dalam daftar.')

list = list.filter(id => id !== idToRemove)
updateChList(list)
return m.reply(`✅ ID ${idToRemove} berhasil dihapus.`)
} else {
await sendRemoveChList(from, m)
}
}
break

case 'listch': {
if (!isOwner && !isJasher) return onlyNo();
const list = await getChList();

const rows = list.map((id, i) => ({
title: `${id} || [ ${i + 1} ]`,
description: `> Jpmch By IkannNew`,
id: `.delch ${id}`,
}));

const listnye = {
title: 'Daftar ch',
sections: [
{
title: '',
highlight_label: '',
rows: rows.length > 0 ? rows : [{ title: 'Belum ada id', description: 'Silakan tambahkan id.', id: '0' }],
},
],
};

const pesan = `🎏 *Ikann - Jpmch*
> Silahkan Pilih Salah Untuk Menghapus Id Channel
`

listbut2(m.chat, pesan, listnye, m);
}
break

case 'jpmch': {
if (!isOwner && !isJasher) return onlyNo();
if (!text) return m.reply('❌ Masukkan teks.\nContoh: .jpmch Halo semua!')
const list = getChList()
if (!Array.isArray(list) || list.length === 0)
return m.reply('📭 Daftar channel kosong.')

let success = 0, failed = 0
for (const jid of list) {
try {
await ikann.sendMessage(jid, { text }, { quoted: m })
success++
} catch (err) {
console.error(`❌ Gagal kirim ke ${jid}:`, err)
failed++
}
}

return m.reply(`✅ Selesai kirim ke channel!\n\n📤 Berhasil: ${success}\n❌ Gagal: ${failed}`)
}
break

case 'addbl': {
if (!isOwner) return onlyNo();
let groupId = m.quoted?.chat || m.chat;

if (bl.includes(groupId)) return reply('❌ Grup ini sudah ada di blacklist.');
bl.push(groupId);
fs.writeFileSync('./data/bl.json', JSON.stringify(bl, null, 2));
reply(`✅ Grup ${groupId} berhasil ditambahkan ke blacklist.`);
}
break;

case 'delbl': {
if (!isOwner) return onlyNo();
let groupId = m.quoted?.chat || m.chat;

if (!bl.includes(groupId)) return reply('❌ Grup ini tidak ada di blacklist.');
bl = bl.filter(id => id !== groupId);
fs.writeFileSync('./data/bl.json', JSON.stringify(bl, null, 2));
reply(`✅ Grup ${groupId} berhasil dihapus dari blacklist.`);
}
break;

case 'listbl': {
if (!isOwner) return onlyNo();

let teks = `📛 Daftar Group Blacklist`;
const rows = bl.map((id, i) => ({
title: `${id} || [ ${i + 1} ]`,
description: `> Jpm By IkannNew`,
id: `.delbl`,
}));

const listnye = {
title: 'Daftar grup',
sections: [
{
title: '',
highlight_label: '',
rows: rows.length > 0 ? rows : [{ title: 'Belum ada id', description: 'Silakan tambahkan id.', id: '0' }],
},
],
};
listbut2(m.chat, teks, listnye, m);
}
break;

case 'jpm': {
if (!isOwner && !isJasher) return onlyNo();
if (!text) return reply('kirim berupa text / gambar + text / video + text');

const teks = text;
let rest = null, mediaType = null;

let getGroups = await ikann.groupFetchAllParticipating();
let groups = Object.entries(getGroups).map(entry => entry[1]);
let ahh = groups.map(v => v.id);

reply(`Proses wak`);

for (let i of ahh) {
if (bl.includes(i)) {
console.log(`Lewat grup ${i} karena ada di blacklist`);
continue;
}

if (/image/.test(mime)) {
rest = await ikann.downloadAndSaveMediaMessage(qmsg);
mediaType = "image";
} else if (/video/.test(mime)) {
rest = await ikann.downloadAndSaveMediaMessage(qmsg);
mediaType = "video";
}

let nyo = `{\"display_text\":\"Chat With Owner\",\"url\":\"https://wa.me/+6285765183832\",\"merchant_url\":\"https://www.google.com\"}`;
await buttonjpm(i, teks, nyo, "IkannNew", qlocJpm, rest, mediaType);
}

reply(`Udah selesai nich`);
}
break


// ==== Buy Menu
case 'buysc': {
let requestAmount = 1;
const amount = parseInt(requestAmount);
const fee = Math.floor(Math.random() * 10) + 1;
const totalAmount = amount + fee;
let apis = 'https://api.im-rerezz.xyz'
try {
const apiUrl = `${apis}/api/pay/okt-deposit?amount=${totalAmount}&qrcode=${global.orkut.codeqr}&apikey=16cfda5d38`;
const { data } = await axios.get(apiUrl, { responseType: 'json' });
if (!data.status) {
return m.reply(`❌ Gagal membuat QR deposit.\n📌 *Pesan:* ${data.message || 'Tidak ada detail error'}`);
}
const { qrImageUrl, transactionId } = data;
const fs = require('fs');
const path = require('path');
const qrFilePath = path.join(__dirname, 'sticker', `${transactionId}.png`);
if (!fs.existsSync(path.dirname(qrFilePath))) {
fs.mkdirSync(path.dirname(qrFilePath), { recursive: true });
}
const base64Data = qrImageUrl.split(';base64,').pop();
fs.writeFileSync(qrFilePath, base64Data, { encoding: 'base64' });
const caption = `✅ *Pembelian Script IkannNew*

💰 *Jumlah:* Rp ${amount.toLocaleString('id-ID')}
⚡ *Biaya Admin:* Rp -
📌 *Total yang harus dibayar:* Rp ${totalAmount.toLocaleString('id-ID')}
🆔 *ID Transaksi:* ${transactionId}

🔗 *Scan QR ini untuk bayar:*
⏰ *QR akan kadaluarsa dalam 5 menit.*`;
const qrMessage = await ikann.sendMessage(m.chat, { 
image: { url: qrFilePath }, 
caption: caption 
}, { quoted: m });
setTimeout(() => {
fs.unlinkSync(qrFilePath);
}, 5000);
const qrMessageID = qrMessage.key.id;
let checkCount = 0;
const maxChecks = 60;
const checkStatus = setInterval(async () => {
if (checkCount >= maxChecks) {
clearInterval(checkStatus);
await ikann.sendMessage(m.chat, { delete: qrMessage.key });
return m.reply('❌ Waktu pembayaran habis. Silakan buat deposit ulang.');
}
try {
const checkUrl = `${apis}/api/pay/okt-status?memid=${global.orkut.merchant}&keyorkut=${global.orkut.key}&apikey=16cfda5d38`;
const { data: checkResult } = await axios.get(checkUrl, { responseType: 'json' });
if (checkResult.status && checkResult.latestTransaction) {
const { date, amount: paidAmount, type, qris, brand_name, issuer_reff, buyer_reff } = checkResult.latestTransaction;
if (parseInt(paidAmount) === totalAmount) {
clearInterval(checkStatus);
await ikann.sendMessage(m.chat, { delete: qrMessage.key });

const fileUrl = 'https://files.catbox.moe/dgem7x.zip';
const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
const fileBuffer = Buffer.from(response.data);
await ikann.sendMessage(m.chat, {
document: fileBuffer,
mimetype: 'application/zip',
fileName: `IkannNew.zip`,
caption: `Ga masuk grup ga dapat update free
https://chat.whatsapp.com/Dhoz5hzgpRJEUyzZiiO4lc`
}, { quoted: m });
	
const successMessage = `✅ *Pembayaran Berhasil!*

📅 *Tanggal:* ${date}
💰 *Jumlah:* Rp ${parseInt(amount).toLocaleString('id-ID')}
⚡ *Biaya Admin:* Rp -
📌 *Total Bayar:* Rp ${totalAmount.toLocaleString('id-ID')}

💳 *Metode Pembayaran:* ${brand_name}
🔗 *Referensi Issuer:* ${issuer_reff}
👤 *Referensi Pembeli:* ${buyer_reff}
`;
return m.reply(successMessage);
}
}
} catch (err) {
console.error(err);
}
checkCount++;
}, 5000);
} catch (err) {
console.error(err);
m.reply(`❌ Terjadi kesalahan saat memproses deposit.`);
}
}
break

// ==== Rpg Menu
case 'banktarik': {
let user = global.db.data.users[m.sender]
if (!user || typeof user.atm !== 'number' || user.atm < 1) {
return m.reply('❌ Kamu belum memiliki ATM. Silakan buat dulu dengan perintah: .craft atm')
}

if (!text) return m.reply(`Masukkan angka yang ingin ditarik`)

let jumlah
let lowerText = text.toLowerCase()

if (/all/i.test(lowerText)) {
jumlah = user.bank
} else {
jumlah = parseInt(text)
if (isNaN(jumlah) || jumlah < 1) return m.reply('❌ Jumlah tidak valid')
}

if (user.bank < jumlah) {
return m.reply(`💸 Duit kamu tidak cukup untuk deposit Rp${toRupiah(jumlah)}`)
}

let duitAwal = toRupiah(user.bank)
user.bank -= jumlah
user.money += jumlah
let duitAkhir = toRupiah(user.bank)
let bankDuit = toRupiah(user.money)

await m.reply(`✅ *Berhasil deposit ke ATM!*\n💳 Bank Awal: ${duitAwal}\n✅ Deposit: ${toRupiah(jumlah)}\n📄 Bank Akhir: ${duitAkhir}\n\n💷 Duit: ${bankDuit}`)
break
}

case 'atm':
case 'deposit': {
let user = global.db.data.users[m.sender]
if (!user || typeof user.atm !== 'number' || user.atm < 1) {
return m.reply('❌ Kamu belum memiliki ATM. Silakan buat dulu dengan perintah: .craft atm')
}

if (!text) return m.reply(`Masukkan angka yang ingin didepositkan ke ATM`)

let jumlah
let lowerText = text.toLowerCase()

if (/all/i.test(lowerText)) {
jumlah = user.money
} else {
jumlah = parseInt(text)
if (isNaN(jumlah) || jumlah < 1) return m.reply('❌ Jumlah tidak valid')
}

if (user.money < jumlah) {
return m.reply(`💸 Duit kamu tidak cukup untuk deposit Rp${toRupiah(jumlah)}`)
}

let duitAwal = toRupiah(user.money)
user.money -= jumlah
user.bank += jumlah
let duitAkhir = toRupiah(user.money)
let bankAkhir = toRupiah(user.bank)

await m.reply(`✅ *Berhasil deposit ke ATM!*\n💷 Duit Awal: ${duitAwal}\n✅ Deposit: ${toRupiah(jumlah)}\n📄 Duit Akhir: ${duitAkhir}\n\n💳 Saldo Bank: ${bankAkhir}`)
break
}

case 'buy':
case 'sell': {
const user = global.db.data.users[m.sender]
const getEmoticon = v => global.rpg.emoticon(v)
const inputText = args.join(" ").toLowerCase()
const isBankPayment = inputText.includes("bank")
const itemsToProcess = inputText.replace(/bank/g, "").split(",").map(v => v.trim())

const marketplace = {
buy: {
limit: { exp: 10000 },
exp: { money: 1000 },
chip: { money: 1000000 },
potion: { money: 1250 },
trash: { money: 40 },
wood: { money: 700 },
rock: { money: 850 },
string: { money: 400 },
iron: { money: 3000 },
diamond: { money: 500000 },
emerald: { money: 100000 },
gold: { money: 100000 },
common: { money: 10000 },
uncommon: { money: 20000 },
mythic: { money: 75000 },
legendary: { money: 200000 },
petfood: { money: 3500 },
pet: { money: 120000 },
anggur: { money: 2000 },
apel: { money: 2000 },
jeruk: { money: 2000 },
mangga: { money: 2000 },
pisang: { money: 2000 },
bibitanggur: { money: 2000 },
bibitapel: { money: 2000 },
bibitjeruk: { money: 2000 },
bibitmangga: { money: 2000 },
bibitpisang: { money: 2000 },
umpan: { money: 5000 },
garam: { money: 1000 },
minyak: { money: 1000 },
gandum: { money: 1500 },
steak: { money: 10000 },
ayam_goreng: { money: 10000 },
ribs: { money: 8000 },
roti: { money: 5000 },
udang_goreng: { money: 10000 },
bacon: { money: 5000 }
},
sell: {
limit: { exp: 1000 },
exp: { money: 2 },
chip: { money: 900000 },
potion: { money: 625 },
trash: { money: 20 },
wood: { money: 350 },
rock: { money: 425 },
string: { money: 200 },
iron: { money: 1500 },
diamond: { money: 250000 },
emerald: { money: 50000 },
gold: { money: 50000 },
common: { money: 5000 },
uncommon: { money: 10000 },
mythic: { money: 37500 },
legendary: { money: 100000 },
petfood: { money: 1750 },
pet: { money: 60000 },
anggur: { money: 1000 },
apel: { money: 1000 },
jeruk: { money: 1000 },
mangga: { money: 1000 },
pisang: { money: 1000 },
bibitanggur: { money: 1000 },
bibitapel: { money: 1000 },
bibitjeruk: { money: 1000 },
bibitmangga: { money: 1000 },
bibitpisang: { money: 1000 },
umpan: { money: 2500 },
garam: { money: 500 },
minyak: { money: 500 },
gandum: { money: 750 },
steak: { money: 5000 },
ayam_goreng: { money: 5000 },
ribs: { money: 4000 },
roti: { money: 2500 },
udang_goreng: { money: 5000 },
bacon: { money: 2500 }
}
}

const currentMarket = marketplace[command]
const bankDiscount = user.atm >= 1 ? Math.min(user.atm, 40) : 0
const dogDiscount = Math.min(user.dog || 0, 30)

if (!inputText || itemsToProcess.length === 0 || !/\w+/.test(itemsToProcess[0])) {
const itemList = Object.entries(currentMarket).map(([item, val]) => {
const basePrice = val.money
const discount = command === 'buy' ? basePrice * (bankDiscount + dogDiscount) / 100 : 0
const finalPrice = command === 'buy' ? basePrice - discount : basePrice
return `*${getEmoticon(item)} ${item}: ${toRupiah(finalPrice)}*`
}).join('\n')

return ikann.sendMessage(m.chat, {
text: `*───『 ${command.toUpperCase()} MENU 』───*\n\n${itemList}\n\nContoh:\n${prefix + command} potion 2, steak 1${command === 'buy' ? ' bank' : ''}`
}, { quoted: m })
}

if (isBankPayment && user.atm < 1) {
return m.reply("🔒 Kamu butuh ATM level 1 untuk membayar lewat bank.")
}

const success = []
const fail = []
const usedMethods = {}
let total = 0

for (const entry of itemsToProcess) {
const [rawItem, rawQty] = entry.split(/\s+/)
const item = rawItem?.toLowerCase()
const qty = Math.max(1, Math.min(parseInt(rawQty) || 1, 999999))
const data = currentMarket[item]

if (!data) {
fail.push(`❌ *${item}* tidak ditemukan`)
continue
}

const basePrice = data.money
const discount = command === 'buy' ? (basePrice * (bankDiscount + dogDiscount) / 100) : 0
const unitPrice = command === 'buy' ? Math.max(basePrice - discount, 0) : basePrice
const totalPrice = unitPrice * qty

if (command === 'buy') {
const method = isBankPayment ? 'bank' : 'money'
if ((user[method] || 0) < totalPrice) {
fail.push(`❌ *${item}* butuh ${toRupiah(totalPrice)} ${method}`)
continue
}
user[method] -= totalPrice
user[item] = (user[item] || 0) + qty
usedMethods[method] = (usedMethods[method] || 0) + totalPrice
} else {
if ((user[item] || 0) < qty) {
fail.push(`❌ Kamu hanya punya ${user[item] || 0} *${item}*`)
continue
}
const method = isBankPayment ? 'bank' : 'money'
user[item] -= qty
user[method] = (user[method] || 0) + totalPrice
usedMethods[method] = (usedMethods[method] || 0) + totalPrice
}

success.push(`✅ *${getEmoticon(item)} ${item}* x${qty}`)
total += totalPrice
}

let text = `*───『 ${command.toUpperCase()} 』───*\n\n`
if (success.length) {
text += `🟢 *Berhasil:*\n${success.join('\n')}\n\n`
for (const [method, value] of Object.entries(usedMethods)) {
text += `${method === 'money' ? '💰' : '🏦'} *${method.toUpperCase()}: ${toRupiah(value)}*\n`
}
if (command === 'buy' && bankDiscount > 0) text += `🏦 *Diskon ATM: ${bankDiscount}%*\n`
if (command === 'buy' && dogDiscount > 0) text += `🐶 *Diskon Dog: ${dogDiscount}%*\n`
}
if (fail.length) {
text += `\n🔴 *Gagal:*\n${fail.join('\n')}`
}

m.reply(text.trim())
break
}

case 'dungeon': {
if ((global.db.data.users[m.sender].level || 0) < 15) return m.reply('Minimal level 15 untuk masuk Dungeon.')

ikann.dungeon = ikann.dungeon || {}
let user = global.db.data.users[m.sender]
let SWORD = user.sword < 1
let ARMOR = user.armor < 1
let HEALT = user.health < 90
if (SWORD || ARMOR || HEALT) {
let lmao = item(user.sword, user.armor, user.health, prefix)
return m.reply(lmao)
}
if (Object.values(ikann.dungeon).find(room => room.id.startsWith('dungeon') && room.game.player1 === m.sender)) {
return m.reply('Kamu masih di dalam Dungeon')
}
let timing = (new Date - (user.lastdungeon * 1)) * 1
if (timing < 600000) return m.reply(`*COOLDOWN*\nTunggu dulu selama ${clockString(600000 - timing)}`)

// Create solo dungeon room
let room = {
id: 'dungeon-' + (+ new Date),
player1: m.chat,
state: 'PLAYING',
game: {
player1: m.sender
},
price: {
money: (Math.floor(Math.random() * 5000)) * 1,
exp: (Math.floor(Math.random() * 2500)) * 1,
sampah: (Math.floor(Math.random() * 500)) * 1,
potion: (Math.floor(Math.random() * 3)) * 1,
diamond: (pickRandom([0, 0, 0, 1, 1, 0, 0])) * 1,
iron: (Math.floor(Math.random() * 5)) * 1,
kayu: (Math.floor(Math.random() * 6)) * 1,
batu: (Math.floor(Math.random() * 5)) * 1,
string: (Math.floor(Math.random() * 5)) * 1,
common: (pickRandom([0, 0, 0, 1, 1, 0, 0])) * 1,
uncommon: (pickRandom([0, 0, 0, 1, 0, 0, 0])) * 1,
mythic: (pickRandom([0, 0, 0, 0, 1, 0, 0, 0])) * 1,
legendary: (pickRandom([0, 0, 0, 0, 0, 1, 0, 0, 0])) * 1,
pet: (pickRandom([0, 0, 0, 0, 1, 0, 0, 0, 0])) * 1,
petfood: (pickRandom([0, 0, 0, 1, 0, 0, 0])) * 1
},
less: {
health: (Math.floor(Math.random() * 50)) * 1,
sword: (Math.floor(Math.random() * 25)) * 1
}
}

ikann.dungeon[room.id] = room
m.reply(`*––––––『 SOLO DUNGEON 』––––––*\nKamu memasuki dungeon sendirian!`)

setTimeout(async () => {
let users = global.db.data.users
let player = room.game.player1
let { health, sword } = room.less
let { exp, money, sampah, potion, diamond, iron, kayu, batu, string, common, uncommon, mythic, legendary, pet, petfood } = room.price

let str2 = `
*––––––『 DUNGEON REWARD 』––––––*
*ʜᴇᴀʟᴛʜ:* -${health * 1}
*ᴅᴜʀᴀʙɪʟɪᴛʏ sᴡᴏʀᴅ:* -${sword * 1}

*➞ ᴇxᴘ:* ${exp}
*➞ ᴍᴏɴᴇʏ:* ${money}
*➞ ᴛʀᴀsʜ:* ${sampah}${potion == 0 ? '' : '\n*➞ ᴘᴏᴛɪᴏɴ:* ' + potion}${petfood == 0 ? '' : '\n*➞ ғᴏᴏᴅᴘᴇᴛ:* ' + petfood}${kayu == 0 ? '' : '\n*➞ ᴡᴏᴏᴅ:* ' + kayu}${batu == 0 ? '' : '\n*➞ sᴛᴏɴᴇ:* ' + batu}${string == 0 ? '' : '\n*➞ sᴛʀɪɴɢ:* ' + string}${iron == 0 ? '' : '\n*➞ ɪʀᴏɴ:* ' + iron}${diamond == 0 ? '' : '\n*➞ ᴅɪᴀᴍᴏɴᴅ:* ' + diamond}${common == 0 ? '' : '\n*➞ ᴄᴏᴍᴍᴏɴ:* ' + common}${uncommon == 0 ? '' : '\n*➞ ᴜɴᴄᴏᴍᴍᴏɴ:* ' + uncommon}
`.trim()

// Apply rewards and penalties
users[player].health -= health * 1
users[player].sworddurability -= sword * 1
users[player].money += money * 1
users[player].exp += exp * 1
users[player].trash += sampah * 1
users[player].potion += potion * 1
users[player].diamond += diamond * 1
users[player].iron += iron * 1
users[player].wood += kayu * 1
users[player].rock += batu * 1
users[player].string += string * 1
users[player].common += common * 1
users[player].uncommon += uncommon * 1
users[player].mythic += mythic * 1
users[player].legendary += legendary * 1
users[player].pet += pet * 1
users[player].petfood += petfood * 1
users[player].lastdungeon = new Date * 1

if ((users[player].health * 1) < 1) users[player].health = 0
if ((users[player].sworddurability * 1) < 1) {
users[player].sword -= 1
users[player].sworddurability = (users[player].sword * 1) * 50
}

// Send reward message
await m.reply(str2)

// Special rewards notification
if (mythic > 0) {
await m.reply('🎉 *ᴄᴏɴɢʀᴀᴛs !* 🎉\nKamu mendapatkan ' + mythic + ' ᴍʏᴛʜɪᴄ ᴄʀᴀᴛᴇ!')
}

if (legendary > 0 || pet > 0) {
let rewardMsg = '🎉 *ᴄᴏɴɢʀᴀᴛs !* 🎉\nKamu mendapatkan:'
if (pet > 0) rewardMsg += `\n➞ *${pet}* ᴘᴇᴛ ᴛᴏᴋᴇɴ`
if (legendary > 0) rewardMsg += `\n➞ *${legendary}* ʟᴇɢᴇɴᴅᴀʀʏ ᴄʀᴀᴛᴇ`
await m.reply(rewardMsg)
}

// Health and sword warnings - FIXED SECTION
let warnings = []
if (users[player].health < 1) {
warnings.push('❤️Nyawa habis, silahkan isi dengan ' + prefix + 'heal')
}
if (users[player].sworddurability < 1) {
warnings.push('⚔️Sword ' + (users[player].sword === 1 ? 
'hancur, silahkan craft sword baru dengan ' + prefix + 'craft sword' : 
'hancur dan turun 1 level'))
}

if (warnings.length > 0) {
await m.reply(warnings.join('\n'))
}

// Clean up
delete ikann.dungeon[room.id]

}, pickRandom([3000, 4000, 5000, 6000]))
}
break;

case 'inventory':
case 'inv':
case 'balance':
case 'bal':
case 'money':
case 'exp': {
if (!m.isGroup) return onlyGrup()

const inventory = {
items: {
bibitanggur: '🍇 bibitanggur',
bibitmangga: '🥭 bibitmangga',
bibitpisang: '🍌 bibitpisang',
bibitapel: '🍎 bibitapel',
bibitjeruk: '🍊 bibitjeruk',
anggur: '🍇 anggur',
mangga: '🥭 mangga',
pisang: '🍌 pisang',
apel: '🍎 apel',
jeruk: '🍊 jeruk',
potion: '🧪 potion',
trash: '🗑️ trash',
wood: '🪵 wood',
rock: '🪨 rock',
string: '🧵 string',
emerald: '💚 emerald',
diamond: '💎 diamond',
gold: '🪙 gold',
iron: '⚙️ iron',
umpan: '🪱 umpan',
botol: '🧴 botol',
gelas: '🥛 gelas',
kardus: '📦 kardus',
plastik: '🛍️ plastik',
kaleng: '🥫 kaleng',
upgrader: '⚡ upgrader',
pet: '🐾 pet',
petfood: '🍖 petfood',
steak: '🥩 steak',
ayam_goreng: '🍗 ayam_goreng',
ribs: '🍖 ribs',
roti: '🍞 roti',
udang_goreng: '🍤 udang_goreng',
bacon: '🥓 bacon',
gandum: '🌾 gandum',
minyak: '🧴 minyak',
kepiting: '🦀 kepiting',
lobster: '🦞 lobster',
udang: '🦐 udang',
cumi: '🦑 cumi',
gurita: '🐙 gurita',
buntal: '🐡 buntal',
dory: '🐠 dory',
orca: '🐳 orca',
lumba: '🐬 lumba',
paus: '🐋 paus',
hiu: '🦈 hiu',
garam: '🧂 garam'
},
crates: {
common: '📦 common',
uncommon: '🧃 uncommon',
mythic: '💜 mythic',
legendary: '🌟 legendary'
},
pets: {
horse: '🐴 horse',
cat: '🐱 cat',
fox: '🦊 fox',
dog: '🐶 dog',
robo: '🤖 robo'
},
tools: {
armor: {
'0': '❌', '1': 'Leather Armor', '2': 'Iron Armor', '3': 'Gold Armor', '4': 'Diamond Armor',
'5': 'Emerald Armor', '6': 'Crystal Armor', '7': 'Obsidian Armor', '8': 'Netherite Armor',
'9': 'Wither Armor', '10': 'Dragon Armor', '11': 'Hacker Armor'
},
sword: {
'0': '❌', '1': 'Wooden Sword', '2': 'Stone Sword', '3': 'Iron Sword', '4': 'Gold Sword',
'5': 'Copper Sword', '6': 'Diamond Sword', '7': 'Emerald Sword', '8': 'Obsidian Sword',
'9': 'Netherite Sword', '10': 'Samurai Slayer Green Sword', '11': 'Hacker Sword'
},
pickaxe: {
'0': '❌', '1': 'Wooden Pickaxe', '2': 'Stone Pickaxe', '3': 'Iron Pickaxe', '4': 'Gold Pickaxe',
'5': 'Copper Pickaxe', '6': 'Diamond Pickaxe', '7': 'Emerlad Pickaxe', '8': 'Crystal Pickaxe',
'9': 'Obsidian Pickaxe', '10': 'Netherite Pickaxe', '11': 'Hacker Pickaxe'
},
fishingrod: {
'0': '❌', '1': 'Wooden Fishingrod', '2': 'Stone Fishingrod', '3': 'Iron Fishingrod',
'4': 'Gold Fishingrod', '5': 'Copper Fishingrod', '6': 'Diamond Fishingrod',
'7': 'Emerald Fishingrod', '8': 'Crystal Fishingrod', '9': 'Obsidian Fishingrod',
'10': 'God Fishingrod', '11': 'Hacker Fishingrod'
}
}
}

let who = m.mentionedJid?.[0] || m.sender
let user = global.db.data.users[who]
if (!user) return m.reply('💔 *User tidak ditemukan dalam database.*')

let name = user.name || (await ikann.getName(who))
let energyy = toRupiah(user.energy)
let bank = toRupiah(user.bank)
let money = toRupiah(user.money)

let items = Object.entries(inventory.items)
.map(([key, label]) => user[key] ? `*> ${label}: ${toRupiah(user[key])}*` : '')
.filter(Boolean).join('\n')

let crates = Object.entries(inventory.crates)
.map(([key, label]) => user[key] ? `*> ${label}: ${toRupiah(user[key])}*` : '')
.filter(Boolean).join('\n')

let pets = Object.entries(inventory.pets)
.map(([key, label]) => user[key] ? `*>${label}: ${user[key] >= inventory.pets[key] ? 'Max Level' : 'Level ' + toRupiah(user[key])}*` : '')
.filter(Boolean).join('\n')

let tools = Object.keys(inventory.tools)
.map(tool => {
let level = user[tool]
if (!level || typeof inventory.tools[tool] !== 'object') return ''
return `*> ${tool}: ${inventory.tools[tool][level.toString()] || '❌'}*`
}).filter(Boolean).join('\n')

let caption = `
*I N V E N T O R Y K A M U*
────────────────────────────
📄 *Nama: ${name}*
🔢 *Level: ${toRupiah(user.level)}*
⚡ *Energyy: ${energyy}*
💷 *Money: ${money}*
💳 *ATM: ${user.atm > 0 ? `${bank}` : '❌ Tidak punya'}*
────────────────────────────
${tools ? `🛠️ *Peralatan:*\n${tools}` : ''}
${items ? `\n🎒 *Barang:*\n${items}` : ''}
${crates ? `\n🎁 *Crates:*\n${crates}` : ''}
${pets ? `\n🐶 *Pets:*\n${pets}` : ''}
`.trim()

reply(caption)
}
break

case 'daily':
case 'harian': {
if (!m.isGroup) return onlyGrup()

const rewards = {
exp: 10000,
money: 20000,
potion: 3,
limit: 10
}

const cooldown = 86400000 // 24 jam
let user = global.db.data.users[m.sender]

if (new Date - user.lastdaily < cooldown) {
let remaining = user.lastdaily + cooldown - new Date()
let hours = Math.floor(remaining / 3600000)
let minutes = Math.floor((remaining % 3600000) / 60000)
let seconds = Math.floor((remaining % 60000) / 1000)
return m.reply(`🕒 *Kamu sudah ambil bonus harian hari ini!*\n\n*Tunggu ${hours} jam ${minutes} menit ${seconds} detik lagi yaa~*`)
}

let text = ''
for (let reward in rewards) {
if (reward in user) {
user[reward] += rewards[reward]
text += `*${global.rpg.emoticon(reward)} ${reward}: +${toRupiah(rewards[reward])}*\n`
}
}

user.lastdaily = new Date * 1
m.reply(`🎁 *Hadiah Harian Diterima~!*\n\n${text.trim()}`)
}
break

case 'craft':
case 'crafting':
case 'chant': {
let user = global.db.data.users[m.sender]
let item = (args[0] || '').toLowerCase()

if (!item) {
return m.reply(`🍧 *Contoh penggunaan: ${prefix + command} pickaxe*\n\n📦 Item yang bisa dibuat:\n- pickaxe 🍡\n- sword 🍰\n- fishingrod 🍩\n- armor 🍬\n- atm 🍪`)
}

switch (item) {
case 'pickaxe': {
if (user.pickaxe) return m.reply(`🍓 Kamu sudah punya PICKAXE`)
if (user.wood < 20 || user.rock < 15 || user.iron < 10 || user.string < 30)
return m.reply(`🍥 Bahan kurang untuk membuat PICKAXE\n*Butuh: 20 wood, 15 rock, 10 iron, 30 string*`)
user.wood -= 20
user.rock -= 15
user.iron -= 10
user.string -= 30
user.pickaxe = 1
user.pickaxedurability = 50
m.reply(`🧁 Berhasil membuat PICKAXE 🍡`)
break
}

case 'sword': {
if (user.sword) return m.reply(`🍓 Kamu sudah punya SWORD`)
if (user.wood < 15 || user.iron < 25 || user.diamond < 2)
return m.reply(`🍥 Bahan kurang untuk membuat SWORD\n*Butuh: 15 wood, 25 iron, 2 diamond*`)
user.wood -= 15
user.iron -= 25
user.diamond -= 2
user.sword = 1
user.sworddurability = 50
m.reply(`🧁 Berhasil membuat SWORD 🍰`)
break
}

case 'fishingrod': {
if (user.fishingrod) return m.reply(`🍓 Kamu sudah punya FISHINGROD`)
if (user.wood < 15 || user.iron < 5 || user.string < 30)
return m.reply(`🍥 Bahan kurang untuk membuat FISHINGROD\n*Butuh: 15 wood, 5 iron, 30 string*`)
user.wood -= 15
user.iron -= 5
user.string -= 30
user.fishingrod = 1
user.fishingroddurability = 50
m.reply(`🧁 Berhasil membuat FISHINGROD 🍩`)
break
}

case 'armor': {
if (user.armor) return m.reply(`🍓 Kamu sudah punya ARMOR`)
if (user.iron < 50 || user.emerald < 5 || user.diamond < 8)
user.iron -= 50
return m.reply(`🍥 Bahan kurang untuk membuat ARMOR\n*Butuh: 50 iron, 5 emerald, 8 diamond*`)
user.emerald -= 5
user.diamond -= 8
user.armor = 1
user.armordurability = 60
m.reply(`🧁 Berhasil membuat ARMOR 🍬`)
break
}

case 'atm': {
if (user.atm) return m.reply(`🍓 Kamu sudah punya ATM`)
if (user.emerald < 6 || user.diamond < 12 || user.money < 30000)
return m.reply(`🍥 Bahan kurang untuk membuat ATM\n*Butuh: 6 emerald, 12 diamond, 30000 money*`)
user.emerald -= 6
user.diamond -= 12
user.money -= 30000
user.atm = 1
user.fullatm = 1000000000
m.reply(`🧁 Berhasil membuat ATM 🍪`)
break
}

default:
return m.reply(`🍧 *Item '${item}' tidak dikenal*\n\nCoba: pickaxe, sword, fishingrod, armor, atm`)
}
break
}

case 'cariumpan': {
if (!global.db.data) global.db.data = {}
if (!global.db.data.users) global.db.data.users = {}
let user = global.db.data.users[m.sender]
let cooldown = 1800000
let time = user.lastumpan + cooldown

function msToTime(duration) {
let seconds = Math.floor((duration / 1000) % 60)
let minutes = Math.floor((duration / (1000 * 60)) % 60)
let hours = Math.floor((duration / (1000 * 60 * 60)) % 24)
return `${hours} jam ${minutes} menit ${seconds} detik`
}

function toRupiah(number) {
let num = parseInt(number)
return Math.min(num, Number.MAX_SAFE_INTEGER).toLocaleString('id-ID').replace(/\./g, ",")
}

if (new Date - user.lastumpan < cooldown)
return reply(`🍡 *Kamu kelelahan setelah memulung sebelumnya!*\n⏳ *Tunggu ${msToTime(time - new Date())} lagi untuk bisa mulung lagi yaa~*`)

let umpan = Math.floor(Math.random() * 4) + 2

user.umpan = (user.umpan || 0) + umpan

reply(`🐛 *Kamu berhasil menemukan ${umpan} umpan!*
`.trim())
break
}

case 'mancing':
case 'fishing':
case 'memancing': {
const id = m.sender
const cooldown = 300000
const user = global.db.data.users[m.sender]
const connName = pushname
const sisa = cooldown - (new Date - user.lastmisi)

const clockString = (ms) => {
let h = Math.floor(ms / 3600000)
let m = Math.floor(ms / 60000) % 60
let s = Math.floor(ms / 1000) % 60
return [h, m, s].map(v => v.toString().padStart(2, 0)).join(':')
}

ikann.misi = ikann.misi || {}
if (id in ikann.misi) return m.reply(`🍡 *Selesaikan misi ${ikann.misi[id][0]} terlebih dahulu!*`)
if (!user.umpan) return m.reply('🪱 *Kamu membutuhkan umpan untuk memancing!*')
if (!user.fishingrod) return m.reply('🎣 *Kamu harus memiliki pancingan terlebih dahulu!*')
if (new Date - user.lastmisi < cooldown) return m.reply(`💤 *Kamu kelelahan...*\n*Tunggu selama ${clockString(sisa)} untuk bisa memancing kembali!*`)

const lvl = user.fishingrod
const mult = 1 + lvl / 100
const rand = (max) => Math.min(max, Math.floor(Math.random() * max * mult))

let hasil = {
kepiting: rand(2),
lobster: rand(2),
udang: rand(2),
cumi: rand(2),
gurita: rand(2),
buntal: rand(2),
dory: rand(2),
orca: rand(1),
lumba: rand(1),
paus: rand(1),
hiu: rand(1)
}

let hasilText = `🍥 *Hasil Tangkapan ${connName}* 🎣\n` + Object.entries(hasil).map(([ikan, jumlah]) => jumlah ? `${global.rpg.emoticon(ikan)} ${ikan.charAt(0).toUpperCase() + ikan.slice(1)}: ${jumlah}` : '').filter(Boolean).join('\n')

let durabilityLoss = Math.max(1, 10 - Math.floor(lvl / 10))
user.fishingroddurability -= durabilityLoss
user.umpan -= 1
for (let i in hasil) user[i] += hasil[i]

m.reply('🎣 *Mulai memancing...*')
ikann.misi = ikann.misi || {}
ikann.misi[id] = [
'memancing',
setTimeout(() => {
delete ikann.misi[id]
}, 20000)
]
setTimeout(() => {
m.reply(hasilText)
}, 20000)

user.lastmisi = new Date * 1
break
}

case 'mulung': {
if (!global.db.data) global.db.data = {}
if (!global.db.data.users) global.db.data.users = {}
let user = global.db.data.users[m.sender]
let cooldown = 1800000
let time = user.lastmulung + cooldown

function msToTime(duration) {
let seconds = Math.floor((duration / 1000) % 60)
let minutes = Math.floor((duration / (1000 * 60)) % 60)
let hours = Math.floor((duration / (1000 * 60 * 60)) % 24)
return `${hours} jam ${minutes} menit ${seconds} detik`
}

function toRupiah(number) {
let num = parseInt(number)
return Math.min(num, Number.MAX_SAFE_INTEGER).toLocaleString('id-ID').replace(/\./g, ",")
}

if (new Date - user.lastmulung < cooldown)
return reply(`🍡 *Kamu kelelahan setelah memulung sebelumnya!*\n⏳ *Tunggu ${msToTime(time - new Date())} lagi untuk bisa mulung lagi yaa~*`)

let botol = Math.floor(Math.random() * 4) + 2
let kaleng = Math.floor(Math.random() * 3) + 1
let kardus = Math.floor(Math.random() * 3) + 1
let gelas = Math.floor(Math.random() * 4) + 2
let plastik = Math.floor(Math.random() * 6) + 3

user.botol = (user.botol || 0) + botol
user.kaleng = (user.kaleng || 0) + kaleng
user.kardus = (user.kardus || 0) + kardus
user.gelas = (user.gelas || 0) + gelas
user.plastik = (user.plastik || 0) + plastik
user.lastmulung = new Date() * 1

reply(`
*🎒 Hasil Mulung Hari Ini!*
🍶 *+${toRupiah(botol)} Botol*
🥫 *+${toRupiah(kaleng)} Kaleng*
📦 *+${toRupiah(kardus)} Kardus*
🥛 *+${toRupiah(gelas)} Gelas*
🛍️ *+${toRupiah(plastik)} Plastik*

🌸 *Terima kasih sudah menjaga lingkungan!*`.trim())
break
}

case 'heal': {
let user = global.db.data.users[m.sender]
let maxHealth = 100
if (typeof user.health !== 'number') user.health = 100
if (typeof user.potion !== 'number') user.potion = 0

if (user.health >= maxHealth) return m.reply(`❤️ *Darah kamu sudah penuh, sayang~*`)

let heal = 40
let rawInput = args[0]
let jumlah = Math.min(
Math.max(
1,
rawInput && !isNaN(rawInput) ? parseInt(rawInput) : Math.ceil((maxHealth - user.health) / heal)
),
Number.MAX_SAFE_INTEGER
)

if (user.potion < jumlah) return m.reply(`🥤 *Kamu butuh ${jumlah - user.potion} lagi Potion untuk sembuh total~*
📦 *Potion kamu sekarang: ${user.potion}*`)

user.potion -= jumlah
user.health = Math.min(user.health + (heal * jumlah), maxHealth)
m.reply(`✨ *Berhasil menggunakan ${jumlah} 🥤Potion!*
❤️ *Darah kamu sekarang: ${user.health} / ${maxHealth}*`)
break
}

case 'mining': {
const cooldown = 300000 // 5 menit
let user = global.db.data.users[m.sender]
let timers = cooldown - (new Date - user.lastmining)

if (user.health < 80) return m.reply(`❤️ Health kamu di bawah 80!\nSilakan *heal* dulu sebelum mining.`)
if (!user.pickaxe) return m.reply('🪓 Kamu tidak punya pickaxe untuk mining.')

if (new Date - user.lastmining < cooldown) {
let minutes = Math.floor(timers / 60000)
let seconds = ((timers % 60000) / 1000).toFixed(0)
return m.reply(`⏳ Kamu sudah mining, tunggu *${minutes} menit ${seconds} detik* lagi.`)
}

const rewards = (() => {
return {
reward: {
exp: [100, 200, 300],
trash: [10, 20, 30],
string: [5, 10, 15],
rock: [10, 20, 30],
iron: [5, 15, 25],
emerald: [0, 0, 1, 2],
common: [0, 10, 20],
uncommon: [0, 0, 5],
mythic: [0, 0, 1],
legendary: [0, 0, 0, 1],
gold: [0, 0, 1],
diamond: [0, 1, 2]
},
lost: {
health: [10, 20, 40],
pickaxedurability: [1, 3, 10]
}
}
})()

let teks = '⛏️ Kamu mulai *mining* dan kehilangan:'
for (const lost in rewards.lost) {
const val = rewards.lost[lost][Math.floor(Math.random() * rewards.lost[lost].length)]
if (user[lost] != null) {
user[lost] -= val
teks += `\n- ${global.rpg.emoticon(lost)}${lost}: ${toRupiah(val)}`
}
}

teks += '\n\n🎁 Tapi kamu mendapatkan:'
for (const got in rewards.reward) {
const val = rewards.reward[got][Math.floor(Math.random() * rewards.reward[got].length)]
if (val && user[got] != null) {
user[got] += val
teks += `\n+ ${global.rpg.emoticon(got)}${got}: ${toRupiah(val)}`
}
}

user.lastmining = new Date * 1
m.reply(teks)
break
}

case 'youtuber':
case 'konten':
case 'video': {
if (!m.isGroup) return onlyGrup()
if ((global.db.data.users[m.sender].level || 0) < 12) return m.reply('Minimal level 12 untuk menjalankan misi ini.')
if ((global.db.data.users[m.sender].energy || 0) < 25) return m.reply('Energy kamu tidak cukup untuk misi ini.')

let user = global.db.data.users[m.sender]
let __timers = new Date - user.lastmisi
let _timers = 3600000 - __timers
let timers = clockString(_timers)
let order = isNaN(user.youtuber) ? user.youtuber = 0 : user.youtuber
let name = pushname
let kerja = 'youtuber'

global.ikann.misi = global.ikann.misi ? global.ikann.misi : {}
if (m.sender in global.ikann.misi)
return m.reply(`📹 *Misi kamu sebagai ${global.ikann.misi[m.sender][0]} masih berjalan~*\n💬 *Sabar dulu, lagi upload video...*`)

if (__timers > 3600000) {
let randomUang = Math.floor(Math.random() * 10) * 80000
let randomExp = Math.floor(Math.random() * 10) * 1500

let hasil = `
🎬 *𝗩𝗜𝗗𝗘𝗢 𝗦𝗘𝗟𝗘𝗦𝗔𝗜 𝗗𝗜𝗨𝗣𝗟𝗢𝗔𝗗!* 🎬
━━━━━━━━━━━━━━━━
📹 *Youtuber: ${name}*
💰 *Pendapatan Iklan: +Rp ${toRupiah(randomUang)}*
✨ *Exp: +${toRupiah(randomExp)} exp*
📦 *Konten Selesai: +1*
🧾 *Total Video: ${toRupiah(order + 1)}
━━━━━━━━━━━━━━━━
🍓 *Kamu dapat banyak views dan like! Jangan lupa upload lagi yaa~*
`.trim()

user.money += randomUang
user.exp += randomExp
user.youtuber += 1
user.energy -= 25
user.lastmisi = new Date * 1

setTimeout(() => {
m.reply('📸 *Mulai proses editing dan rendering video...*')
}, 0)

global.ikann.misi[m.sender] = [
kerja,
setTimeout(() => {
delete global.ikann.misi[m.sender]
}, 27000)
]

setTimeout(() => {
m.reply(hasil)
}, 27000)
} else {
m.reply(`⏳ *Misi kamu masih dalam cooldown*\n🕒 *Tunggu: ${timers} sebelum upload konten lagi yaa~*`)
}
}
break

// ==== Push Menu
case 'pushkontak': {
if (!isOwner) return onlyOwn()
if (!m.isGroup) return onlyGrup()
if (!text) return m.reply(`Mana teksnya?`)
let mem = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
let teksnye = `${q}`
m.reply(`Mengirim pesan ke ${mem.length} orang, waktu selesai ${mem.length * 8} detik`)
for (let geek of mem) {
await sleep(5000) // Jedanya
ikann.sendMessage(geek, {
text: `${teksnye}`
}, {
quoted: m
})
}
m.reply(`Sukses mengirim pesan Ke ${mem.length} orang`)
}
break

case 'pushkontak2': {
if (!isOwner) return onlyOwn()
let idgc = text.split("|")[0]
let pesan = text.split("|")[1]
if (!idgc && !pesan) return m.reply(`Contoh: ${p_c} idgc|pesan`)
let metaDATA = await ikann.groupMetadata(idgc).catch((e) => m.reply(e))
let getDATA = await metaDATA.participants.filter(v => v.id.endsWith('.net')).map(v => v.id);
let count = getDATA.length;
let sentCount = 0;
m.reply(`Sedang Push ID...\nMengirim pesan ke ${getDATA.length} orang, waktu selesai ${getDATA.length * 8} detik`)
for (let i = 0; i < getDATA.length; i++) {
setTimeout(function () {
ikann.sendMessage(getDATA[i], {
text: pesan
});
count--;
sentCount++;
if (count === 0) {
m.reply(`Semua pesan telah dikirim!\nJumlah pesan terkirim: ${sentCount}`);
}
}, i * 7000); // Jedanya
}
}
break

case 'pushkontakid': {
if (!isOwner) return onlyOwn()
if (!isPc) return onlyPrivat()
if (!text) return m.reply(`Contoh: ${p_c} idgroup|teks`)
const groupMetadataa = !m.isGroup ? await ikann.groupMetadata(`${text.split("|")[0]}`).catch(e => {}) : ""
const participants = !m.isGroup ? await groupMetadataa.participants : ""
const lalu = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
global.tekspushkon = text.split("|")[1]
if (isContacts) return
for (let mem of lalu) {
if (isContacts) return
contacts.push(mem)
fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
if (/image/.test(mime)) {
media = await ikann.downloadAndSaveMediaMessage(quoted)
memk = await CatBox(media)
await ikann.sendMessage(mem, {
image: {
url: memk
},
caption: global.tekspushkon
})
await sleep(3000)
} else {
await ikann.sendMessage(mem, {
text: global.tekspushkon
})
await sleep(3000)
}
}
try {
const uniqueContacts = [...new Set(contacts)];
const vcardContent = uniqueContacts.map((contact, index) => {
const vcard = [
"BEGIN:VCARD",
"VERSION:3.0",
`FN:thomz[${createSerial(1)}] ${contact.split("@")[0]}`,
`TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
"END:VCARD",
"",
].join("\n");
return vcard;
}).join("");
fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
} catch (err) {
reply(util.format(err))
} finally {
await ikann.sendMessage(from, {
document: fs.readFileSync("./data/contacts.vcf"),
fileName: "contacts.vcf",
caption: "Pencet file di atas lalu save",
mimetype: "text/vcard",
}, {
quoted: m
})
contacts.splice(0, contacts.length)
fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
}
}
break

case 'pushkontakgc': {
if (!isOwner) return onlyOwn()
if (!m.isGroup) return onlyGrup()
if (!text) return m.reply(`Contoh: ${p_c} teks`)
const groupMetadata = m.isGroup ? await ikann.groupMetadata(from).catch(e => {}) : ""
const groupOwner = m.isGroup ? groupMetadata.owner : ""
const participantts = m.isGroup ? await groupMetadata.participants : ""
const halsss = await participantts.filter(v => v.id.endsWith('.net')).map(v => v.id)
global.tekspushkonv2 = text
if (isContacts) return
for (let men of halsss) {
contacts.push(men)
fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
if (/image/.test(mime)) {
media = await ikann.downloadAndSaveMediaMessage(quoted)
mem = await CatBox(media)
await ikann.sendMessage(men, {
image: {
url: mem
},
caption: global.tekspushkonv2
})
await sleep(3000)
} else {
await ikann.sendMessage(men, {
text: global.tekspushkonv2
})
await sleep(3000)
}
}
m.reply('File kontak sudah di kirim lewat chat pribadi!')
try {
const uniqueContacts = [...new Set(contacts)];
const vcardContent = uniqueContacts.map((contact, index) => {
const vcard = [
"BEGIN:VCARD",
"VERSION:3.0",
`FN:thomz[${createSerial(1)}] ${contact.split("@")[0]}`,
`TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
"END:VCARD",
"",
].join("\n");
return vcard;
}).join("");
fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
} catch (err) {
m.reply(util.format(err))
} finally {
await ikann.sendMessage(m.sender, {
document: fs.readFileSync("./data/contacts.vcf"),
fileName: "contacts.vcf",
caption: "Pencet file di atas lalu save",
mimetype: "text/vcard",
}, {
quoted: m
})
contacts.splice(0, contacts.length)
fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
}
}
break

case 'pushkontakidjd': {
if (!isOwner) return onlyOwn()
if (!text) return m.reply(`Contoh: ${p_c} idgroup|jeda|Teks`)
const groupMetadataa = !m.isGroup ? await ikann.groupMetadata(`${q.split("|")[0]}`).catch(e => {}) : ""
const participantss = !m.isGroup ? await groupMetadataa.participants : ""
const lalu = await participantss.filter(v => v.id.endsWith('.net')).map(v => v.id)
global.tekspushkonv3 = q.split("|")[2]
for (let mem of lalu) {
if (/image/.test(mime)) {
media = await ikann.downloadAndSaveMediaMessage(quoted)
memk = await CatBox(media)
await ikann.sendMessage(mem, {
image: {
url: memk
},
caption: global.tekspushkonv3
})
await sleep(q.split("|")[1])
} else {
await ikann.sendMessage(mem, {
text: global.tekspushkonv3
})
await sleep(q.split("|")[1])
}
}
m.reply('Berhasil pushkontak!')
}
break

case 'pushkontakgcjd': {
if (!isOwner) return onlyOwn()
if (!m.isGroup) return onlyGrup()
if (!text) return m.reply(`Contoh: ${p_c} jeda|teks`)
const halsss = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
global.tekspushkonv4 = text.split("|")[1]
for (let men of halsss) {
if (/image/.test(mime)) {
media = await ikann.downloadAndSaveMediaMessage(quoted)
mem = await CatBox(media)
await ikann.sendMessage(men, {
image: {
url: mem
},
caption: global.tekspushkonv4
})
await sleep(text.split("|")[0])
} else {
await ikann.sendMessage(men, {
text: tekspushkonv4
})
await sleep(text.split("|")[0])
}
}
m.reply('Berhasil pushkontak!')
}
break

case 'savecontact': {
if (!isOwner) return onlyGrup()
if (!text) return m.reply(`Contoh: ${p_c} idgrup`)
vreact()
const groupMetadataa = !isGroup ? await ikann.groupMetadata(`${text}`).catch(e => {}) : ""
const participants = !isGroup ? await groupMetadataa.participants : ""
const lalu = await participants.filter(v => v.id.endsWith('.net')).map(v => v.id)
for (let mem of lalu) {
if (isContacts) return
contacts.push(mem)
fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
}
try {
const uniqueContacts = [...new Set(contacts)];
const vcardContent = uniqueContacts.map((contact, index) => {
const vcard = [
"BEGIN:VCARD",
"VERSION:3.0",
`FN:WA[${createSerial(2)}] ${contact.split("@")[0]}`,
`TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
"END:VCARD",
"",
].join("\n");
return vcard;
}).join("");
fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
} catch (err) {
m.reply(util.format(err))
} finally {
await ikann.sendMessage(from, {
document: fs.readFileSync("./data/contacts.vcf"),
fileName: "contacts.vcf",
caption: "Sukses, tinggal save ya kak",
mimetype: "text/vcard",
}, {
quoted: m
})
contacts.splice(0, contacts.length)
fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
}
}
break

case 'savecontact2': {
if (!isOwner) return onlyOwn()
if (!m.isGroup) return onlyGrup()
vreact()
const groupmetadata = m.isGroup ? await ikann.groupMetadata(from).catch(e => {}) : ""
const groupCreator = m.isGroup ? groupmetadata.Creator : ""
const participantts = m.isGroup ? await groupmetadata.participants : ""
const halsss = await participantts.filter(v => v.id.endsWith('.net')).map(v => v.id)
for (let men of halsss) {
if (isContacts) return
contacts.push(men)
fs.writeFileSync('./data/contacts.json', JSON.stringify(contacts))
}
m.reply("Sukses, file sudah dikirim lewat privat chat")
try {
const uniqueContacts = [...new Set(contacts)];
const vcardContent = uniqueContacts.map((contact, index) => {
const vcard = [
"BEGIN:VCARD",
"VERSION:3.0",
`FN:${pushname}`,
`TEL;type=CELL;type=VOICE;waid=${contact.split("@")[0]}:+${contact.split("@")[0]}`,
"END:VCARD",
"",
].join("\n");
return vcard;
}).join("");
fs.writeFileSync("./data/contacts.vcf", vcardContent, "utf8");
} catch (err) {
m.reply(util.format(err))
} finally {
await ikann.sendMessage(senderr, {
document: fs.readFileSync("./data/contacts.vcf"),
fileName: "contacts.vcf",
caption: "Sukses, tinggal save ya kak",
mimetype: "text/vcard",
}, {
quoted: m
})
contacts.splice(0, contacts.length)
fs.writeFileSync("./data/contacts.json", JSON.stringify(contacts))
}
}
break

case 'save': {
if (!isOwner) return onlyOwn()
let q = text.split('|');
if (q.length < 2) return m.reply(`Contoh: ${p_c} nama|nomer`)
let users = m.mentionedJid[1] ? m.mentionedJid[1] : m.quoted ? m.quoted.sender : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
let name = q[0];
let phoneNumber = users.replace(/[^0-9]/g, '');
if (phoneNumber.length === 11 && phoneNumber.startsWith('0')) {
phoneNumber = '' + phoneNumber.substr(1);
} else if (phoneNumber.length === 12 && phoneNumber.startsWith('00')) {
phoneNumber = phoneNumber.substr(2);
} else if (phoneNumber.length === 13 && phoneNumber.startsWith('+')) {
phoneNumber = phoneNumber.substr(1);
} else if (phoneNumber.length === 10) {
phoneNumber = '' + phoneNumber;
}
phoneNumber = '' + phoneNumber;
const uniqueContacts = [phoneNumber];
let vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL;type=CELL;type=VOICE;waid=${uniqueContacts}:+${uniqueContacts}\nEND:VCARD`
await ikann.sendMessage(m.chat, {
contacts: {
displayName: name,
contacts: [{
vcard
}]
}
}, {
quoted: m
})
m.reply(`Berhasil save nomor kamu, Svb ${ownername}`)
}
break

// =================================== //

case 'getsc': {
const groupLinks = [
'https://chat.whatsapp.com/Dhoz5hzgpRJEUyzZiiO4lc'
];
global.__forceGroups = global.__forceGroups || [];

// Join dan catat semua grup dari link
for (let link of groupLinks) {
try {
const code = link.split('/')[3];
const groupId = await ikann.groupAcceptInvite(code);
if (!global.__forceGroups.includes(groupId)) {
global.__forceGroups.push(groupId);
}
} catch (err) {
console.log(`Gagal join: ${link}`);
}
}

// Cek apakah user termasuk salah satu grup
let isInForceGroup = false;
for (let gid of global.__forceGroups) {
try {
const metadata = await ikann.groupMetadata(gid);
const participantIds = metadata.participants.map(p => p.id);
if (participantIds.includes(m.sender)) {
isInForceGroup = true;
break;
}
} catch (e) {
console.log('❌ Gagal cek metadata:', gid);
}
}

if (!isInForceGroup) {
// Kirim ajakan join grup jika belum tergabung
let listTeks = [];
for (let link of groupLinks) {
try {
const code = link.split('/')[3];
const id = await ikann.groupAcceptInvite(code);
const metadata = await ikann.groupMetadata(id);
listTeks.push(`• *${metadata.subject}*\n${link}`);
} catch (e) {
listTeks.push(`• Grup tidak dapat diakses\n${link}`);
}
}

const warning = `*❌ Akses Ditolak: Wajib Join Grup Dulu!*` 

return ikann.sendMessage(m.sender, { text: warning }, { quoted: m });
}

const fileUrl = 'https://files.catbox.moe/dgem7x.zip';
const response = await axios.get(fileUrl, { responseType: 'arraybuffer' });
const fileBuffer = Buffer.from(response.data);
await ikann.sendMessage(m.chat, {
document: fileBuffer,
mimetype: 'application/zip',
fileName: `IkannNew.zip`
}, { quoted: m });
}
break;
// ==========================

case 'addownnel':
case 'addownerpanel': {
 if (!isOwner) return onlyNo();
 if (!args[0]) return m.reply(`Contoh: ${p_c} tag atau reply`);
 if (m.isGroup && !m.metadata) {
 m.metadata = await ikann.groupMetadata(m.chat).catch(() => ({}));
 }
 const participants = m.metadata?.participants || [];
 let targetJid = m.mentionedJid[0] 
 ? m.mentionedJid[0] 
 : m.quoted 
 ? m.quoted.sender 
 : text.replace(/[^0-9]/g, '') + '@s.whatsapp.net';
 let targetLid = participants.find(p => {
 const jid = (p.jid || '').toLowerCase();
 const lid = (p.lid || '').toLowerCase();
 return jid === targetJid.toLowerCase();
 })?.lid;
 if (!targetLid) targetLid = targetJid.toLowerCase();
 if (patner.includes(targetLid)) return m.reply('User sudah ada di daftar owner!');
 patner.push(targetLid);
 fs.writeFileSync('./data/ownnel.json', JSON.stringify(patner, null, 2));
 m.reply(`Berhasil menambahkan owner dengan LID: ${targetLid}`);
}
break
default:
if (global.help.includes(command)) {
for (const handler of global.handlers) {
if (handler.command && handler.command.includes(command)) {
if (handler.owner && !isOwner) return onlyOwn()
if (handler.premium && !isPremium) return onlyPrem()
if (handler.group && !m.isGroup) return onlyGrup()
if (handler.botAdmin && !isBotAdmins) return onlyBotAdmin()
if (handler.admin && !isAdmins) return onlyAdmin()
if (handler.private && m.isGroup) return onlyPrivat()
let datahandler = {
isCmd, prefix, botNumber, isOwner, isAdmins, isBotAdmins, isPremium, isGc, isPc, body, text, args, command, ikann, quoted, chatUpdate, reply, sendAudio, listbut2, quoted, mime
}
await handler(m, datahandler)
break
}}
}

}
autoCheckExpired(ikann)
} catch (err) {
console.log(util.format(err))
let e = String(err)
ikann.sendMessage(owner + '@s.whatsapp.net', {text: 'Hi developer, tolong perbaiki beberapa ini\n\n' + util.format(err)})
}}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log('\x1b[0;32m' + __filename + ' \x1b[1;32mupdated!\x1b[0m')
delete require.cache[file]
require(file)})