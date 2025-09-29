const { proto, getContentType } = require('@whiskeysockets/baileys')
const { exec } = require('child_process')
const axios = require('axios')
const cheerio = require('cheerio')
const fs = require('fs')
const moment = require('moment-timezone')
const path = require('path')

exports.getBuffer = async (url, options) => {
	try {
	options ? options : {}
	const res = await axios({
	method: "get",
	url,
	headers: {
'DNT': 1,
'Upgrade-Insecure-Request': 1
},
...options,
	responseType: 'arraybuffer'
})
	return res.data
} catch (err) {
	return err
}
}

exports.sleep = async (ms) => {
return new Promise(resolve => setTimeout(resolve, ms));
}

function getTypeMessage(message) {
const type = Object.keys(message)
var restype =(!['senderKeyDistributionMessage', 'messageContextInfo'].includes(type[0]) && type[0]) ||
(type.length >= 3 && type[1] !== 'messageContextInfo' && type[1]) ||
type[type.length - 1] || Object.keys(message)[0]
return restype
}

exports.smsg = (ikann, m, store) => {
if (!m) return m
let M = proto.WebMessageInfo
var m = M.fromObject(m)
if (m.key) {
m.id = m.key.id
m.isBaileys = (m.id.endsWith("WBSF")) || 
(m.id.startsWith('AKIRA')) || 
(m.id.startsWith("VRDN")) || 
(m.id.startsWith('B1EY') && m.id.length === 20) || 
(m.id.startsWith('BAE5') && m.id.length === 16) || 
(m.id.startsWith('3EB0') && (m.id.length === 22 || m.id.length === 40)) || 
(m.id.startsWith('C4DF') && m.id.length === 18) || 
(m.id.startsWith('B4T5') && m.id.length === 21) || 
(m.id.startsWith('R3X0') && m.id.length === 19) || 
(m.id.startsWith('S2NY') && m.id.length === 20) || 
(m.id.startsWith('T0R5') && m.id.length === 22) || 
(m.id.startsWith('Z9Q8') && m.id.length === 23) || 
(m.id.startsWith('X5E2') && m.id.length === 19) || 
(m.id.startsWith('J7D3') && m.id.length === 20) || 
(m.id.startsWith('Y4W9') && m.id.length === 21) || 
(m.id.startsWith('L0V8') && m.id.length === 18) || 
(m.id.startsWith('M8R2') && m.id.length === 22) || 
(m.id.startsWith('V0S1') && m.id.length === 20) || 
(m.id.startsWith('N5G9') && m.id.length === 24)
m.chat = m.key.remoteJid
m.fromMe = m.key.fromMe
m.isGroup = m.chat.endsWith('@g.us')
m.sender = ikann.decodeJid(m.fromMe && ikann.user.id || m.participant || m.key.participant || m.chat || '')
if (m.isGroup) m.participant = ikann.decodeJid(m.key.participant) || ''
}
if (m.message) {
m.mtype = getTypeMessage(m.message)
m.msg = (m.mtype == 'viewOnceMessage' ? m.message[m.mtype].message[getTypeMessage(m.message[m.mtype].message)] : m.message[m.mtype])
m.body = (m.mtype === 'interactiveResponseMessage') 
? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson)?.id 
: m.message?.conversation || 
m.message?.imageMessage?.caption || 
m.message?.videoMessage?.caption || 
m.message?.extendedTextMessage?.text || 
m.message?.buttonsResponseMessage?.selectedButtonId || 
m.message?.listResponseMessage?.singleSelectReply?.selectedRowId || 
m.message?.templateButtonReplyMessage?.selectedId || 
m.message?.messageContextInfo?.buttonsResponseMessage?.selectedButtonId || 
m.message?.messageContextInfo?.listResponseMessage?.singleSelectReply?.selectedRowId || 
(m.mtype === 'viewOnceMessageV2' && (m.msg.message?.imageMessage?.caption || m.msg.message?.videoMessage?.caption)) || ''
m.text = m.quoted ? m.quoted.text || m.quoted.caption || m.quoted.conversation || m.quoted.contentText || m.quoted.selectedDisplayText || m.quoted.title || m.quoted.name || m.quoted.body?.text || m.quoted.message?.imageMessage?.caption || m.quoted.message?.videoMessage?.caption : m.body
m.fileName = (m.mtype === 'documentMessage' && m.msg.fileName) || (m.mtype === 'audioMessage' && m.msg.fileName) || null
m.mentionedJid = m.msg.contextInfo ? m.msg.contextInfo.mentionedJid : []
if (m.mtype == "viewOnceMessageV2" || m.msg.url) m.download = () => ikann.downloadMediaMessage(m)
m.copy = () => exports.smsg(ikann, M.fromObject(M.toObject(m)))
m.copyNForward = (jid = m.chat, forceForward = false, options = {}) => ikann.copyNForward(jid, m, forceForward, options)
m.reply = (text, chatId = m.chat, options = {}) => Buffer.isBuffer(text) ? ikann.sendMedia(chatId, text, 'file', '', m, { ...options }) : ikann.sendText(chatId, text, m, { ...options })

let quoted = m.quoted = m.msg.contextInfo ? m.msg.contextInfo.quotedMessage : null
if (m.quoted) {
let type = Object.keys(quoted)[0]
m.quoted = m.quoted[type]
if (['productMessage'].includes(type)) {
type = getContentType(m.quoted)
m.quoted = m.quoted[type]
}
if (typeof m.quoted === 'string') m.quoted = { text: m.quoted }
m.quoted.mtype = type
m.quoted.id = m.msg.contextInfo.stanzaId
m.quoted.chat = m.msg.contextInfo.remoteJid || m.chat
m.quoted.isBaileys = m.quoted.id ? 
(m.quoted.id.endsWith("WBSF")) || 
(m.quoted.id.startsWith('AKIRA')) || 
(m.quoted.id.startsWith("VRDN")) || 
(m.quoted.id.startsWith('B1EY') && m.quoted.id.length === 20) || 
(m.quoted.id.startsWith('BAE5') && m.quoted.id.length === 16) || 
(m.quoted.id.startsWith('3EB0') && (m.quoted.id.length === 22 || m.quoted.id.length === 40)) || 
(m.quoted.id.startsWith('C4DF') && m.quoted.id.length === 18) || 
(m.quoted.id.startsWith('B4T5') && m.quoted.id.length === 21) || 
(m.quoted.id.startsWith('R3X0') && m.quoted.id.length === 19) || 
(m.quoted.id.startsWith('S2NY') && m.quoted.id.length === 20) || 
(m.quoted.id.startsWith('T0R5') && m.quoted.id.length === 22) || 
(m.quoted.id.startsWith('Z9Q8') && m.quoted.id.length === 23) || 
(m.quoted.id.startsWith('X5E2') && m.quoted.id.length === 19) || 
(m.quoted.id.startsWith('J7D3') && m.quoted.id.length === 20) || 
(m.quoted.id.startsWith('Y4W9') && m.quoted.id.length === 21) || 
(m.quoted.id.startsWith('L0V8') && m.quoted.id.length === 18) || 
(m.quoted.id.startsWith('M8R2') && m.quoted.id.length === 22) || 
(m.quoted.id.startsWith('V0S1') && m.quoted.id.length === 20) || 
(m.quoted.id.startsWith('N5G9') && m.quoted.id.length === 24) : false;
m.quoted.sender = ikann.decodeJid(m.msg.contextInfo.participant)
m.quoted.fromMe = m.quoted.sender === (ikann.user && ikann.user.jid)
m.quoted.text = m.quoted.text || m.quoted.caption || m.quoted.conversation || m.quoted.contentText || m.quoted.selectedDisplayText || m.quoted.title || m.quoted.name || m.quoted.body?.text || m.quoted.message?.imageMessage?.caption || m.quoted.message?.videoMessage?.caption || ""
m.quoted.fileName = (m.quoted.mtype === 'documentMessage' && m.quoted.fileName) || (m.quoted.mtype === 'audioMessage' && m.quoted.fileName) || null
m.quoted.mentionedJid = m.quoted.contextInfo ? m.quoted.contextInfo.mentionedJid : []
m.quoted.download = () => ikann.downloadMediaMessage(m.quoted)
m.quoted.copyNForward = (jid, forceForward = false, options = {}) => ikann.copyNForward(jid, vM, forceForward, options)
m.getQuotedObj = m.getQuotedMessage = async () => {
if (!m.quoted.id) return false
let q = await store.loadMessage(m.chat, m.quoted.id, ikann)
return exports.smsg(ikann, q, store)
}
let vM = m.quoted.fakeObj = M.fromObject({
key: {
remoteJid: m.quoted.chat,
fromMe: m.quoted.fromMe,
id: m.quoted.id
},
message: quoted,
...(m.isGroup ? { participant: m.quoted.sender } : {})
})
}
}
m.name = ikann.getName(m.sender)
if (m.msg.url) m.download = () => ikann.downloadMediaMessage(m.msg)
m.reply = (text, chatId = m.chat, options = {}) => Buffer.isBuffer(text) ? ikann.sendMedia(chatId, text, 'file', '', m, { ...options }) : ikann.sendText(chatId, text, m, { ...options })
m.copyNForward = (jid = m.chat, forceForward = false, options = {}) => ikann.copyNForward(jid, m, forceForward, options)
return m
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(`Update ${__filename}`)
delete require.cache[file]
require(file)})