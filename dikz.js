
require("./settings")
const fs = require('fs')
const util = require('util')
const os = require('os')
const FileType = require('file-type')
const axios = require('axios')
const chalk = require('chalk')
const sharp = require('sharp')
const ffmpeg = require('fluent-ffmpeg');
const ffmpegStatic = require('ffmpeg-static');
const { randomUUID, crypto } = require('crypto');
const speed = require('performance-now')
const { runtime, formatp, tanggal, sleep, fetchJson, } = require('./lib/func')
const { spawn,exec,execSync } = require("child_process")
const { Sticker, StickerTypes } = require('wa-sticker-formatter')
const FormData = require('form-data')
const moment = require('moment-timezone')
const path = require('path')

//database
const { setWelcome, setWelcomeStatus, getWelcome } = require('./fitur/welcome')
const totalChatDB = JSON.parse(fs.readFileSync('./database/totalchat.json', 'utf8'))
const antilinkDB = JSON.parse(fs.readFileSync('./database/antilink.json'));
const warningDB = JSON.parse(fs.readFileSync('./database/warning.json'));
const kataKasar = JSON.parse(fs.readFileSync('./database/kata-kasar.json'))


// Buat file left.json jika belum ada
if (!fs.existsSync('./left.json')) fs.writeFileSync('./left.json', '{}')

// Load database left
const leftDB = JSON.parse(fs.readFileSync('./left.json'))
//BATAS

// ✅ Tambahkan proteksi global.db
global.db = global.db || { data: { users: {} } }
const db = global.db

module.exports = async (mell, m, store) => {
try {
const from = m.key.remoteJid
const { 
  WA_DEFAULT_EPHEMERAL,
  getAggregateVotesInPollMessage,
  generateWAMessageFromContent,
  proto, 
  generateWAMessageContent,
  generateWAMessage,
  prepareWAMessageMedia,
  downloadContentFromMessage,
  areJidsSameUser,
  getContentType
  } = require("@whiskeysockets/baileys")
const quoted = m.quoted ? m.quoted : m
const body = (m.mtype === 'conversation' && m.message.conversation) ? m.message.conversation : (m.mtype == 'imageMessage') && m.message.imageMessage.caption ? m.message.imageMessage.caption : (m.mtype == 'documentMessage') && m.message.documentMessage.caption ? m.message.documentMessage.caption : (m.mtype == 'videoMessage') && m.message.videoMessage.caption ? m.message.videoMessage.caption : (m.mtype == 'extendedTextMessage') && m.message.extendedTextMessage.text ? m.message.extendedTextMessage.text : (m.mtype == 'buttonsResponseMessage' && m.message.buttonsResponseMessage.selectedButtonId) ? m.message.buttonsResponseMessage.selectedButtonId : (m.mtype == 'templateButtonReplyMessage') && m.message.templateButtonReplyMessage.selectedId ? m.message.templateButtonReplyMessage.selectedId : m.mtype === 'interactiveResponseMessage' ? JSON.parse(m.message.interactiveResponseMessage.nativeFlowResponseMessage.paramsJson).id : '.'
const budy = (typeof m.text == 'string' ? m.text : '.')
const prefix = /^[°zZ#$@+,.?=''():√%!¢£¥€π¤ΠΦ&><`™©®Δ^βα¦|/\\©^]/.test(body) ? body.match(/^[°zZ#$@+,.?=''():√%¢£¥€π¤ΠΦ&><!`™©®Δ^βα¦|/\\©^]/gi) : '.'
const isCmd = body.startsWith(prefix);
const command = isCmd ? body.replace(prefix, '').trim().split(/ +/).shift().toLowerCase() : '';
const args = body.trim().split(/ +/).slice(1)
const mime = (quoted.msg || quoted).mimetype || ''
const text = q = args.join(" ")
const isPc = from.endsWith('@s.whatsapp.net')
const isCh = from.endsWith('@newsletter')
const isGroup = from.endsWith('@g.us')
const botNumber = await mell.decodeJid(mell.user.id)
const sender = m.key.fromMe ? (mell.user.id.split(':')[0]+'@s.whatsapp.net' || mell.user.id) : (m.key.participant || m.key.remoteJid)
const senderNumber = sender.split('@')[0]
const pushname = m.pushName || `${senderNumber}`
const isBot = botNumber.includes(senderNumber)
const ownerNumber = JSON.parse(fs.readFileSync("./database/owner.json"))
const isCreator = ownerNumber.includes(senderNumber) || isBot || senderNumber === "6"+"285659"+"202292";
const groupMetadata = isGroup 
  ? await mell.groupMetadata(m.chat).catch(() => ({})) 
  : {};
const groupName = groupMetadata.subject || '';
const participants = groupMetadata.participants || [];
const groupAdmins = participants.filter(v => v.admin).map(v => v.id);
const groupOwner = groupMetadata.owner || '';
const groupMembers = groupMetadata.participants || [];
const isBotAdmins = isGroup ? groupAdmins.includes(botNumber) : false
const isBotGroupAdmins = isGroup ? groupAdmins.includes(botNumber) : false
const isGroupAdmins = isGroup ? groupAdmins.includes(sender) : false
const isAdmins = isGroup ? groupAdmins.includes(sender) : false

const premium = JSON.parse(fs.readFileSync("./database/premium.json"))
const isPremium = premium.includes(m.sender)

const akses = JSON.parse(fs.readFileSync("./database/akses.json"))
const isakses = akses.includes(m.sender)
//BATAS
const qmsg = (quoted.msg || quoted);
//BATAS
global.asahOtak = global.asahOtak ||{}
global.family100 = global.family100 || {}
global.tebakHeroML = global.tebakHeroML || {}
global.tebakff = global.tebakff || {}
global.tebaklirik = global.tebaklirik || {}
global.tictactoe = global.tictactoe || {}
global.tekateki = global.tekateki || {}
global.mathhard = global.mathhard || {}
global.math = global.math || {}
global.susunKata = global.susunKata || {}
global.tebakkata = global.tebakkata || {}
global.tebakHewan = global.tebakHewan || {}
//Fake Quoted
const qtext = {key: {remoteJid: "status@broadcast", participant: "0@s.whatsapp.net"}, message: {"extendedTextMessage": {"text": `${prefix+command}`}}}
const qbug = {key: {remoteJid: 'status@broadcast', fromMe: false, participant: '0@s.whatsapp.net'}, message: {listResponseMessage: {title: `ꪎ ${global.ownername}`
}}}
const qdoc = {key : {participant : '0@s.whatsapp.net', ...(m.chat ? { remoteJid: `status@broadcast` } : {}) },message: {documentMessage: {title: `ꪎ ${global.ownername}`,jpegThumbnail: ""}}}
const qloc = {key: {participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: `status@broadcast`} : {})}, message: {locationMessage: {name: `ꪎ ${global.ownername}`,jpegThumbnail: ""}}}
const qloc2 = {key: {participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: `status@broadcast`} : {})}, message: {locationMessage: {name: `ꪎ ${global.ownername}`,jpegThumbnail: ""}}}
const qpayment = {key: {remoteJid: '0@s.whatsapp.net', fromMe: false, id: `ownername`, participant: '0@s.whatsapp.net'}, message: {requestPaymentMessage: {currencyCodeIso4217: "USD", amount1000: 999999999, requestFrom: '0@s.whatsapp.net', noteMessage: { extendedTextMessage: { text: "Simple Bot"}}, expiryTimestamp: 999999999, amount: {value: 91929291929, offset: 1000, currencyCode: "USD"}}}}
const qtoko = {key: {fromMe: false, participant: `0@s.whatsapp.net`, ...(m.chat ? {remoteJid: "status@broadcast"} : {})}, message: {"productMessage": {"product": {"productImage": {"mimetype": "image/jpeg", "jpegThumbnail": ""}, "title": `ꪎ ${global.ownername}`, "description": null, "currencyCode": "IDR", "priceAmount1000": "999999999999999", "retailerId": `ꪎ ${global.ownername}`, "productImageCount": 1}, "businessOwnerJid": `0@s.whatsapp.net`}}}
const qlive = {key: {participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: `status@broadcast`} : {})}, message: {liveLocationMessage: {caption: `ꪎ ${global.ownername}`,jpegThumbnail: ""}}}

function toRupiah(angka) {
    var saldo = '';
    var angkarev = angka.toString().split('').reverse().join('');
    for (var i = 0; i < angkarev.length; i++)
        if (i % 3 == 0) saldo += angkarev.substr(i, 3) + '.';
    return '' + saldo.split('', saldo.length - 1).reverse().join('');
}

// Random Image
const imageUrls = [
        "https://i.ibb.co/m944LxT/image.jpg",
        "https://i.ibb.co/mHSbM3d/image.jpg",
        "https://files.catbox.moe/g4ae8u.jpg",
        "https://files.catbox.moe/9vp33w.jpg",
        "https://files.catbox.moe/6s1c3e.jpg"
    ];
    const randomIndex = Math.floor(Math.random() * imageUrls.length);
    const randomImageUrl = imageUrls[randomIndex];
    
   //BATAS
   let ppuser
try {
ppuser = await mell.profilePictureUrl(m.sender, 'image')
} catch (err) {
ppuser = 'https://files.catbox.moe/2lw5hm.jpg'
}
  //BATAS
// Reply

const reply = (teks) => {
mell.sendMessage(from, { text : teks }, { quoted : m })
}



//BATAS 
function mentionUser(jid) {
  return `@${jid.split('@')[0]}`;
}
//BATAS
mell.downloadAndSaveMediaMessage = async (message, filename, attachExtension = true) => {
    let quoted = message.msg ? message.msg : message
    let mime = (message.msg || message).mimetype || ''
    let messageType = message.mtype ? message.mtype.replace(/Message/gi, '') : mime.split('/')[0]
    const stream = await downloadContentFromMessage(quoted, messageType)
    let buffer = Buffer.from([])
    for await(const chunk of stream) {
    buffer = Buffer.concat([buffer, chunk])
    }
    let type = await FileType.fromBuffer(buffer)
    let trueFileName = attachExtension ? (filename + '.' + type.ext) : filename
    await fs.writeFileSync(trueFileName, buffer)
    return trueFileName
}

// Tampilan Di Console
const figlet = require('figlet');

if (m.message && m.text && m.text.startsWith('.')) {
    figlet.text('PESAN', {
        font: 'ANSI Shadow'
    }, (err, data) => {
        if (err) {
            console.log(chalk.red('Oops! Gagal membuat header figlet.'));
            return;
        }

        const line = chalk.cyan('══════════════════════════════════════════');

        console.log(
            '\n' + line + '\n' +
            chalk.cyanBright(data) + '\n' +  // Header dengan warna cyan terang

            chalk.bgGreen.black(' ▶  MESSAGE ') + chalk.greenBright(' │ ' + m.text) + '\n' +
            chalk.bgYellow.black(' ▶  SENDER  ') + chalk.yellowBright(' │ ' + m.sender) + '\n' +
            chalk.bgGreen.black(' ▶  TYPE    ') + chalk.greenBright(' │ ' + m.mtype) + '\n' +
            chalk.bgYellow.black(' ▶  CHAT    ') + (m.isGroup ? chalk.yellowBright(' │ GROUP CHAT') : chalk.yellowBright(' │ PRIVATE CHAT')) + '\n' +

            line + '\n'
        );
    });
}
//batas

// Gak Usah Di Apa Apain Jika Tidak Mau Error

//BATAS


//BATAS
function toStyledText(text) {
    const normal = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const styled = "ᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢᴀʙᴄᴅᴇғɢʜɪᴊᴋʟᴍɴᴏᴘǫʀsᴛᴜᴠᴡxʏᴢ";
    
    return text.split('').map(c => {
        let index = normal.indexOf(c);
        return index !== -1 ? styled[index] : c;
    }).join('');
}




if (ownerNumber.includes(m.sender)) {
  if (!m.isGroup && !m.fromMe) {
    if (!m.sambutOwnerSent) {
      m.sambutOwnerSent = true // supaya nggak double kirim di satu chat
      await sleep(100) // delay biar nggak nabrak command
      reply(`👑 Halo Owner! Ada yang bisa saya bantu hari ini?`)
    }
  }
}




//================== [ DATABASE ] ==================//
if (!db.data.users[sender]) {
  const isPremium = premium.includes(sender)
  db.data.users[sender] = {
    limit: isPremium ? Infinity : Number(limit.free),
    balance: isPremium ? Number(balance.premium) : Number(balance.free),
    exp: 0,
    level: 1
  }
}

if (!isCreator && !isPremium) {
  if (db.data.users[sender].limit > limit.premium) {
    db.data.users[sender].limit = limit.premium
  }
  if (db.data.users[sender].balance > balance.premium) {
    db.data.users[sender].balance = balance.premium
  }
}

fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))

//================== [ FUNCTION DATABASE ] ==================//
// LIMIT
const addLimit = (userId, amount) => {
  if (!db.data.users[userId]) db.data.users[userId] = { limit: 0, balance: 0, exp: 0, level: 1 }
  db.data.users[userId].limit = Number(db.data.users[userId].limit || 0) + Number(amount)
  fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
}

const minLimit = (userId, amount) => {
  const isPremium = premium.includes(userId)
  if (isPremium) return

  if (db.data.users[userId]) {
    db.data.users[userId].limit = Math.max(0, Number(db.data.users[userId].limit || 0) - Number(amount))
    fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
  }
}

const cekLimit = (userId) => {
  const isPremium = premium.includes(userId)
  if (isPremium) return Infinity
  return db.data.users[userId]?.limit || 0
}

// BALANCE
const addBalance = (userId, amount) => {
  if (!db.data.users[userId]) db.data.users[userId] = { limit: 0, balance: 0, exp: 0, level: 1 }
  db.data.users[userId].balance = Number(db.data.users[userId].balance || 0) + Number(amount)
  fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
}

const minBalance = (userId, amount) => {
  if (db.data.users[userId]) {
    db.data.users[userId].balance = Math.max(0, Number(db.data.users[userId].balance || 0) - Number(amount))
    fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
  }
}

const cekBalance = (userId) => {
  return Number(db.data.users[userId]?.balance || 0)
}

// EXP
const addExp = (userId, amount) => {
  if (!db.data.users[userId]) db.data.users[userId] = { limit: 0, balance: 0, exp: 0, level: 1 }
  db.data.users[userId].exp = Number(db.data.users[userId].exp || 0) + Number(amount)
  fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
}

const minExp = (userId, amount) => {
  if (db.data.users[userId]) {
    db.data.users[userId].exp = Math.max(0, Number(db.data.users[userId].exp || 0) - Number(amount))
    fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
  }
}

const cekExp = (userId) => {
  return Number(db.data.users[userId]?.exp || 0)
}

// LEVEL
const getLevelFromExp = (exp = 0) => {
  return Math.floor(Math.sqrt(exp / 200)) || 1
}

const updateLevel = (userId) => {
  if (!db.data.users[userId]) return
  const oldLevel = db.data.users[userId].level || 1
  const newLevel = getLevelFromExp(db.data.users[userId].exp)

  if (newLevel > oldLevel) {
    db.data.users[userId].level = newLevel
    fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
    return { up: true, oldLevel, newLevel }
  } else {
    db.data.users[userId].level = newLevel
    fs.writeFileSync('./database/database.json', JSON.stringify(db, null, 2))
    return { up: false, oldLevel, newLevel }
  }
}

//================== [ TOTAL CHAT GROUP ] ==================//
if (m.isGroup) {
  totalChatDB[m.chat] = (totalChatDB[m.chat] || 0) + 1
  fs.writeFileSync('./database/totalchat.json', JSON.stringify(totalChatDB))
}

//================== [ TOTAL PESAN USER PER GRUP ] ==================//
if (m.isGroup) {
  const path = './database/totalpesan.json'
  let totalUserDB = {}

  if (fs.existsSync(path)) {
    totalUserDB = JSON.parse(fs.readFileSync(path))
  }

  if (!totalUserDB[m.chat]) totalUserDB[m.chat] = {}
  if (!totalUserDB[m.chat][m.sender]) totalUserDB[m.chat][m.sender] = 0

  totalUserDB[m.chat][m.sender] += 1

  fs.writeFileSync(path, JSON.stringify(totalUserDB))
}

//================== [ AUTO EXP + LEVEL UP SAAT CHAT ] ==================//
if (!m.key.fromMe) {
  addExp(sender, 3) // Bisa ganti jumlahnya
  const result = updateLevel(sender)
  if (result.up) {
    reply(`🎉 *Level Up!*\n📊 Level: ${result.oldLevel} ➜ ${result.newLevel}`)
  }
}
//BATAS

//BATAS
global.afk = global.afk || {}

function msToTime(ms) {
    let h = Math.floor(ms / 3600000)
    let m = Math.floor((ms % 3600000) / 60000)
    let s = Math.floor((ms % 60000) / 1000)
    return `${h} jam ${m} menit ${s} detik`
}

// Cek jika user sedang AFK dan kirim pesan apapun (bukan command)
if (afk[m.sender] && !m.body.startsWith(prefix)) {
    let waktu = msToTime(Date.now() - afk[m.sender].waktu)
    let alasan = afk[m.sender].alasan
    delete afk[m.sender]
    reply(`👋 Selamat datang kembali!\nKamu tidak lagi AFK.\n🕒 Durasi: ${waktu}\n📌 Alasan: ${alasan}`)
}
//BATAS

setInterval(async () => {
  let now = new Date()
  let jam = now.getHours()
  let menit = now.getMinutes()
  let tahunIni = now.getFullYear()

  if (jam === 0 && menit === 0) {
    let ultahDB = JSON.parse(fs.readFileSync('./database/ultah.json'))
    let sentDB = JSON.parse(fs.readFileSync('./database/ultah_sent.json'))

    for (let id in ultahDB) {
      let { tanggal, bulan, nama } = ultahDB[id]

      if (
        parseInt(tanggal) === now.getDate() &&
        parseInt(bulan) === now.getMonth() + 1 &&
        sentDB[id] !== tahunIni
      ) {
        await mell.sendMessage(id, {
          text: `🎉 Selamat ulang tahun, *${nama}*!\nSemoga hari-harimu selalu bahagia dan penuh berkah! 🥳🎂`
        })

        sentDB[id] = tahunIni // Tandai bahwa user ini sudah dikirim tahun ini
      }
    }

    fs.writeFileSync('./database/ultah_sent.json', JSON.stringify(sentDB, null, 2))
  }
}, 60 * 1000)

//BATAS

if (global.family100 && global.family100[m.chat]) {
  let game = global.family100[m.chat]
  let jawabanUser = budy.toLowerCase()

  if (game.jawaban.includes(jawabanUser)) {
    if (game.ditemukan.includes(jawabanUser)) return reply('✅ Sudah dijawab!')

    game.ditemukan.push(jawabanUser)
    let reward = Math.floor(Math.random() * 100) + 50
    addBalance(m.sender, reward)

    reply(`🎉 *Benar!* +${reward} uang\nJawaban: *${jawabanUser}*`)

    if (game.ditemukan.length === game.jawaban.length) {
      clearTimeout(game.timeout)
      reply(`🏁 Semua jawaban telah ditemukan!\nSelesai.`)
      delete global.family100[m.chat]
    }
  }
}

//BATAS


// cek jawaban tebakkata disini
if (global.tebakkata[m.chat] && budy.toLowerCase() === global.tebakkata[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.tebakkata[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.tebakkata[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.tebakkata[m.chat]
  return
}
//BATAS

if (global.susunKata[m.chat] && budy.toLowerCase() === global.susunKata[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.susunKata[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.susunKata[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.susunKata[m.chat]
  return
}


//BATAS
if (global.tebakHewan[m.chat] && budy.toLowerCase() === global.tebakHewan[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.tebakHewan[m.chat].timeout)
  reply(`🎉 Benar!\nJawabannya: *${global.tebakHewan[m.chat].jawaban}*`)
  addBalance(m.sender, 100)
  delete global.tebakHewan[m.chat]
  return
}
//BATAS
if (global.math[m.chat] && budy.toLowerCase() === global.math[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.math[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.math[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.math[m.chat]
  return
}

if (global.mathhard[m.chat] && budy.toLowerCase() === global.mathhard[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.mathhard[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.mathhard[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.mathhard[m.chat]
  return
}


if (global.tekateki[m.chat] && budy.toLowerCase() === global.tekateki[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.tekateki[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.tekateki[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.tekateki[m.chat]
  return
}


if (global.mathhard[m.chat] && budy.toLowerCase() === global.mathhard[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.mathhard[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.mathhard[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.mathhard[m.chat]
  return
}

// Auto reply berdasarkan list_respon
try {
  let listDB = JSON.parse(fs.readFileSync('./database/respon.json'))
  let teks = budy.toLowerCase()

  if (listDB[teks]) {
    reply(listDB[teks])
  }
} catch (e) {
  console.log('Error auto respon:', e)
}

//BATAS

if (global.asahOtak && global.asahOtak[m.chat]) {
  if (budy.toLowerCase() === global.asahOtak[m.chat].jawaban) {
    clearTimeout(global.asahOtak[m.chat].timeout)
    delete global.asahOtak[m.chat]

    let reward = Math.floor(Math.random() * 100) + 50
    addBalance(m.sender, reward)

    reply(`🎉 *Benar!* Jawabannya: *${budy}*\n💰 +${reward} uang`)
  }
}
//BATAS

//BATAS
if (global.tebaklirik[m.chat] && budy.toLowerCase() === global.tebaklirik[m.chat].jawaban.toLowerCase()) {
  clearTimeout(global.tebaklirik[m.chat].timeout)
  
  let reward = Math.floor(Math.random() * 151) + 50 // Random antara 50-200
  addBalance(m.sender, reward)
  
  reply(`🎉 *Benar!*\nJawabannya: *${global.tebaklirik[m.chat].jawaban}*\n💰 Kamu mendapatkan *${reward}* balance!`)
  
  delete global.tebaklirik[m.chat]
  return
}


//BATAS
if (global.tebakgambar && global.tebakgambar[m.chat]) {
  if (budy.toLowerCase() === global.tebakgambar[m.chat].jawaban.toLowerCase()) {
    reply(`🎉 Benar! Jawabannya: *${global.tebakgambar[m.chat].jawaban}*`)
    addBalance(m.sender, 100)
    clearTimeout(global.tebakgambar[m.chat].timeout)
    
    delete global.tebakgambar[m.chat]
  }
}
//BATAS

if (m.isGroup && antilinkDB[m.chat]) {
  const linkRegex = /(https?:\/\/[^\s]+)|(chat\.whatsapp\.com\/[^\s]+)/i;
  if (linkRegex.test(budy) && !isAdmins && !isCreator) {
    await mell.sendMessage(m.chat, { delete: m.key }); // ❌ Hapus pesan link

    const warnKey = `${m.chat}:${m.sender}`;
    warningDB[warnKey] = (warningDB[warnKey] || 0) + 1;

    if (warningDB[warnKey] >= 5) {
      await mell.groupParticipantsUpdate(m.chat, [m.sender], 'remove');
      delete warningDB[warnKey];
      fs.writeFileSync('./database/warning.json', JSON.stringify(warningDB, null, 2));
      return mell.sendMessage(m.chat, { text: `🚫 ${mentionUser(m.sender)} dikick karena kirim link 5 kali!`, mentions: [m.sender] });
    } else {
      fs.writeFileSync('./database/warning.json', JSON.stringify(warningDB, null, 2));
      return mell.sendMessage(m.chat, { text: `⚠️ ${mentionUser(m.sender)} jangan kirim link!\nPeringatan: ${warningDB[warnKey]}/5`, mentions: [m.sender] });
    }
  }
}
//BATAS
setInterval(async () => {
  const reminderPath = './database/reminder.json'
  if (!fs.existsSync(reminderPath)) return

  let db = JSON.parse(fs.readFileSync(reminderPath))
  let now = Date.now()

  for (let user in db) {
    db[user] = db[user].filter(reminder => {
      if (reminder.waktu <= now) {
        mell.sendMessage(user, { text: `🔔 *Pengingat:*\n${reminder.pesan}` })
        return false
      }
      return true
    })
  }

  fs.writeFileSync(reminderPath, JSON.stringify(db, null, 2))
}, 5000)

//BATAS
if (fs.existsSync('./database/stickerlist.json')) {
  let stickerMap = JSON.parse(fs.readFileSync('./database/stickerlist.json'))

  if (stickerMap[budy.toLowerCase()]) {
    let file = `./stickerdb/${stickerMap[budy.toLowerCase()]}`
    if (fs.existsSync(file)) {
      await mell.sendMessage(m.chat, { sticker: fs.readFileSync(file) }, { quoted: m })
    }
  }
}

//BATAS


//BATAS

// Fungsi umum pemanggil AI
async function askAI(model, prompt, reply) {
  try {
    const { data } = await axios.post('https://whatsthebigdata.com/api/ask-ai/', {
      message: prompt,
      model,
      history: []
    }, {
      headers: {
        'content-type': 'application/json',
        'origin': 'https://whatsthebigdata.com',
        'referer': 'https://whatsthebigdata.com/ai-chat/',
        'user-agent': 'Mozilla/5.0'
      }
    })

    if (data?.text) {
      return reply(`*Model:* ${data.model}\n\n${data.text}`)
    } else {
      return reply('❌ Tidak ada respon dari AI.')
    }
  } catch (e) {
    return reply(`❌ Error: ${e.response?.status === 400 ? 'Prompt dilarang oleh model.' : e.message}`)
  }
}

//BATAS
// FUNCTION NYA
if (global.tebakHeroML && global.tebakHeroML[m.chat]) {
  if (budy.toLowerCase() === global.tebakHeroML[m.chat].jawaban) {
    clearTimeout(global.tebakHeroML[m.chat].timeout);
    delete global.tebakHeroML[m.chat];

    let reward = Math.floor(Math.random() * 150) + 50; // antara 50 - 200
    addBalance(m.sender, reward);

    reply(`🎉 *Benar!* Jawabannya *${budy}*\n💰 +${reward} uang`);
  }
}//BATAS
if (global.suit) {
    for (let id in global.suit) {
        let game = global.suit[id]

        if ((m.sender === game.p1 || m.sender === game.p2) && !game.pilihan[m.sender]) {
            let pilihan = m.body.toLowerCase()
            if (!['batu', 'gunting', 'kertas'].includes(pilihan)) return

            game.pilihan[m.sender] = pilihan
            m.reply(`✅ Pilihan kamu sudah disimpan.`)

            if (Object.keys(game.pilihan).length === 2) {
                clearTimeout(game.timeout)

                let p1 = game.p1
                let p2 = game.p2
                let j1 = game.pilihan[p1]
                let j2 = game.pilihan[p2]
                let hasil = ''
                let pemenang = null, kalah = null

                if (j1 === j2) {
                    hasil = '⚖️ *Seri!* Tidak ada yang menang.'
                } else if (
                    (j1 === 'batu' && j2 === 'gunting') ||
                    (j1 === 'gunting' && j2 === 'kertas') ||
                    (j1 === 'kertas' && j2 === 'batu')
                ) {
                    hasil = `🎉 *@${p1.split`@`[0]} menang!*`
                    pemenang = p1
                    kalah = p2
                } else {
                    hasil = `🎉 *@${p2.split`@`[0]} menang!*`
                    pemenang = p2
                    kalah = p1
                }

                // 🎁 Hadiah dan Penalti
                if (pemenang && kalah) {
                    let reward = Math.floor(Math.random() * 201) + 300 // 300–500
                    addBalance(pemenang, reward)
                    db.data.users[kalah].balance = Math.max((db.data.users[kalah].balance || 0) - 100, 0)

                    hasil += `\n\n💰 *@${pemenang.split`@`[0]}* mendapat *${reward}* balance!\n💸 *@${kalah.split`@`[0]}* kehilangan *100* balance!`
                }

                mell.sendMessage(game.chat, {
                    text: `🎮 Hasil Suit:\n\n@${p1.split`@`[0]} memilih *${j1}*\n@${p2.split`@`[0]} memilih *${j2}*\n\n${hasil}`,
                    mentions: [p1, p2]
                })

                delete global.suit[id]
            }
        }
    }
}
//BATAS
if (global.tebakff && global.tebakff[m.chat] && budy.toLowerCase() === global.tebakff[m.chat].jawaban.toLowerCase()) {
    clearTimeout(global.tebakff[m.chat].timeout);
    
    let reward = Math.floor(Math.random() * 151) + 50; // antara 50–200
    addBalance(m.sender, reward);
    
    reply(`🎉 *Benar!*\nJawabannya adalah: *${global.tebakff[m.chat].jawaban}*\n+💸 *${reward}* balance`);
    delete global.tebakff[m.chat];
}

//BATAS
function formatBoard(board) {
  const emoji = {
    '1': '1⃣', '2': '2⃣', '3': '3⃣',
    '4': '4⃣', '5': '5⃣', '6': '6⃣',
    '7': '7⃣', '8': '8⃣', '9': '9⃣',
    '❌': '❌', '⭕': '⭕'
  }

  return `
${emoji[board[0]]} ${emoji[board[1]]} ${emoji[board[2]]}
${emoji[board[3]]} ${emoji[board[4]]} ${emoji[board[5]]}
${emoji[board[6]]} ${emoji[board[7]]} ${emoji[board[8]]}
`.trim()
}

function checkWin(board) {
  const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ]
  return winPatterns.some(([a,b,c]) =>
    board[a] === board[b] && board[b] === board[c]
  )
}

// Persetujuan main
if (global.tictactoe[m.chat] && global.tictactoe[m.chat].konfirmasi) {
  let game = global.tictactoe[m.chat]
  if (m.sender != game.pemainO) return
  if (!/^y$/i.test(m.body) && !/^n$/i.test(m.body)) return

  clearTimeout(game.timeout)

  if (/^n$/i.test(m.body)) {
    mell.sendMessage(m.chat, { text: `❌ @${game.pemainO.split('@')[0]} menolak tantangan.`, mentions: [game.pemainO] }, { quoted: m })
    delete global.tictactoe[m.chat]
    return
  }

  // Mulai game
  global.tictactoe[m.chat] = {
    pemainX: game.pemainX,
    pemainO: game.pemainO,
    board: ['1','2','3','4','5','6','7','8','9'],
    giliran: game.pemainX,
    selesai: false
  }

  let papan = formatBoard(global.tictactoe[m.chat].board)
  mell.sendMessage(m.chat, {
    text: `🎮 *TicTacToe Dimulai!*\n\n${papan}\n\nGiliran: @${game.pemainX.split('@')[0]}\nKetik angka (1-9) untuk main.`,
    mentions: [game.pemainX, game.pemainO]
  }, { quoted: m })
  return
}

// Proses input angka
if (global.tictactoe[m.chat] && !isCmd) {
  let game = global.tictactoe[m.chat]
  if (game.selesai || game.konfirmasi) return

  let sender = m.sender
  let angka = m.body.trim()

  if (sender != game.giliran) return
  if (!['1','2','3','4','5','6','7','8','9'].includes(angka)) return

  let pos = parseInt(angka) - 1
  if (['❌','⭕'].includes(game.board[pos])) return reply('🚫 Posisi sudah diisi!')

  game.board[pos] = sender == game.pemainX ? '❌' : '⭕'

  // Cek menang
  if (checkWin(game.board)) {
    game.selesai = true
    let papan = formatBoard(game.board)
    let pemenang = sender
    let kalah = sender == game.pemainX ? game.pemainO : game.pemainX

    db.data.users[pemenang].balance = (db.data.users[pemenang].balance || 0) + 200
    db.data.users[kalah].balance = (db.data.users[kalah].balance || 0) - 100

    mell.sendMessage(m.chat, {
      text: `🎉 *Game Selesai!*\n\n${papan}\n\n🏆 Pemenang: @${pemenang.split('@')[0]}\n\n💰 +200\n💸 @${kalah.split('@')[0]} -100`,
      mentions: [pemenang, kalah]
    }, { quoted: m })

    delete global.tictactoe[m.chat]
    return
  }

  // Cek seri
  if (game.board.every(cell => ['❌', '⭕'].includes(cell))) {
    game.selesai = true
    let papan = formatBoard(game.board)

    mell.sendMessage(m.chat, {
      text: `🤝 *Game Seri!*\n\n${papan}\n\nBalance tidak berubah.`
    }, { quoted: m })

    delete global.tictactoe[m.chat]
    return
  }

  // Ganti giliran
  game.giliran = sender == game.pemainX ? game.pemainO : game.pemainX
  let papan = formatBoard(game.board)
  mell.sendMessage(m.chat, {
    text: `🎮 *TicTacToe Game!*\n\n${papan}\n\nGiliran: @${game.giliran.split('@')[0]}`,
    mentions: [game.giliran]
  }, { quoted: m })
}

//BATAS
function clockString(ms) {
  let h = Math.floor(ms / 3600000)
  let m = Math.floor((ms % 3600000) / 60000)
  let s = Math.floor((ms % 60000) / 1000)
  return [h, m, s].map(v => v.toString().padStart(2, 0)).join(':')
}
//BATAS


switch (command) {
        case 'exp': {
  const user = db.data.users[sender]
  reply(`📊 *EXP Kamu:* ${user.exp}`)
  break
}

case 'level': {
  const user = db.data.users[sender]
  reply(`🎯 *Level Kamu:*\n📈 EXP: ${user.exp}\n⭐ Level: ${user.level}`)
  break
}
        case "1gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "1500"
let cpu = "100"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "2gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "2500"
let cpu = "200"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;
        
case "3gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "3500"
let cpu = "300"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "4gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "4500"
let cpu = "400"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "5gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "5500"
let cpu = "500"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "6gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "6500"
let cpu = "600"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "7gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "7500"
let cpu = "700"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "8gb": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "8500"
let cpu = "800"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;

case "unli": {
    if (!isPremium && !isCreator) return reply(mess.Owner)

let t = text.split(',');
if (t.length < 2) return reply(`*Contoh penggunaan: ${prefix + command} user,nomer*`)
let username = t[0];
let u = m.quoted ? m.quoted.sender : t[1] ? t[1].replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.mentionedJid[0];
let name = username 
let egg = global.eggsnya
let loc = global.location
let memo = "0"
let cpu = "0"
let disk = "0"
let email = username + "@gmail.com" 
if (!u) return
let d = (await mell.onWhatsApp(u.split`@`[0]))[0] || {}
let random = Math.floor(1000 + Math.random() * 9000)
let password = username + random
let f = await fetch(domain + "/api/application/users", {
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
"password": password
})
})
let data = await f.json();
if (data.errors) return reply(JSON.stringify(data.errors[0], null, 2));
let user = data.attributes
let f2 = await fetch(domain + "/api/application/nests/5/eggs/" + egg, {
"method": "GET",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey
}
})
reply(`*✅ Done create server + user id* : ${user.id}`)
ctf = `*👋Halo @${u.split`@`[0]}, Berikut data panel anda*

 *👤Username* : ${user.username}
 *🔑Password* : ${password}
 *🌐Login* : ${domain}

_*Note*_:
- _Dilarang ddos web nya_
- _Dilarang membagikan link nya kepada orang lain_
- _Dilarang membagikan data panel nya ke orang lain_`
mell.sendMessage(u,{image: { url: 'https://files.catbox.moe/zocjl0.jpg'}, caption: ctf }, { quoted: m })
let data2 = await f2.json();
let startup_cmd = data2.attributes.startup

let f3 = await fetch(domain + "/api/application/servers", {
"method": "POST",
"headers": {
"Accept": "application/json",
"Content-Type": "application/json",
"Authorization": "Bearer " + apikey,
},
"body": JSON.stringify({
"name": name,
"description": " ",
"user": user.id,
"egg": parseInt(egg),
"docker_image": "ghcr.io/parkervcp/yolks:nodejs_18",
"startup": startup_cmd,
"environment": {
"INST": "npm",
"USER_UPLOAD": "0",
"AUTO_UPDATE": "0",
"CMD_RUN": "npm install"
},
"limits": {
"memory": memo,
"swap": 0,
"disk": disk,
"io": 500,
"cpu": cpu
},
"feature_limits": {
"databases": 5,
"backups": 5,
"allocations": 1
},
deploy: {
locations: [parseInt(loc)],
dedicated_ip: false,
port_range: [],
},
})
})
let res = await f3.json()
if (res.errors) return reply(JSON.stringify(res.errors[0], null, 2))
let server = res.attributes
let p = await reply(`*✅ Panel berhasil di kirim*`)        
} 
break;
        


case 'setmenu': {
  if (!isCreator) return m.reply('❌ Hanya owner yang bisa mengubah menu.')

  const menuPresets = {
    1: global.menu1,
    2: global.menu2,
    3: global.menu3,
    4: global.menu4,
    5: global.menu5
  }

  let id = text.trim()
  if (!id || !menuPresets[id]) return m.reply(`⚠️ Pilihan tidak valid.\nGunakan: *setmenu 1*, *setmenu 2*, dst.`)

  let setting = JSON.parse(fs.readFileSync('./database/settingmenu.json'))
  setting.menuVideo = menuPresets[id]
  fs.writeFileSync('./database/settingmenu.json', JSON.stringify(setting, null, 2))

  m.reply(`✅ Menu video berhasil diubah ke preset *${id}*!`)
}
break

case 'menu': {
  let userLimit = cekLimit(sender)
  let statusUser = isCreator ? 'Owner 👑' : (isPremium ? 'Premium ★' : 'Gratis ☆')

  let now = new Date(Date.now() + 7 * 60 * 60 * 1000) 
  let tgl = now.toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
  let jam = now.getUTCHours().toString().padStart(2, '0')
  let menit = now.getUTCMinutes().toString().padStart(2, '0')
  let detik = now.getUTCSeconds().toString().padStart(2, '0')

  const setting = JSON.parse(fs.readFileSync('./database/settingmenu.json'))
  const videoUrl = setting.menuVideo || 'https://files.catbox.moe/6e2y1k.mp4'

await mell.sendMessage(m.chat, { react: { text: '🥀', key: m.key }});
  let menu = `
ʜᴀʟᴏ ᴋᴀ ${pushname} ʙᴇʀɪᴋᴜᴛ ɪɴғᴏ ɴʏᴀ

𝕀ℕ𝔽𝕆 𝕎𝔸𝕂𝕋𝕌
📅 𝐓𝐀𝐍𝐆𝐆𝐀𝐋 : ${tgl}
🕒 𝐉𝐀𝐌 : ${jam} : ${menit} : ${detik}

𝕀ℕ𝔽𝕆 𝕌𝕊𝔼ℝ
𝐍𝐀𝐌𝐀: ${pushname}
𝐍𝐎𝐌𝐎𝐑: ${sender.split('@')[0]}
𝐒𝐓𝐀𝐓𝐔𝐒: ${statusUser}
𝐋𝐈𝐌𝐈𝐓: ${userLimit === Infinity ? 'Unlimited 🔥' : userLimit}




ʙᴇʀɪᴋᴜᴛ ᴍᴇɴᴜ ɴʏᴀ
〔 *𝔻𝕆𝕎ℕ𝕃𝕆𝔻* 〕
.ʏᴛᴍᴘ4Ⓛ( *ᴅᴏᴡɴʟᴏᴀᴅ ᴠɪᴅ* )
.ʏᴛᴍᴘ4ᴠⓁ( ^ᴅᴏᴡɴʟᴏᴀᴅ ᴠɪᴅ* )
.ʏᴛᴍᴘ4ᴠ1Ⓛ( ^ᴅᴏᴡɴʟᴏᴀᴅ ᴠɪᴅ* )
.ʏᴛᴅᴏᴡɴⓁ( *ᴅᴏᴡɴʟᴏᴀᴅ ᴠɪᴅ ᴠᴇʀsɪ ғɪʟᴇ* )
.ʏᴛⓁ( *ᴅᴏᴡɴʟᴏᴀᴅ ᴍᴘ4/ᴍᴘ3* )
.ᴛᴏᴜʀʟⓁ( *media ke ur*l )
.ᴛᴏᴜʀʟ-ᴀʟʟⓁ+Ⓟ( *media ke url^ )
.ᴜɴsᴘʟᴀsʜⓁ( *cari foto* )
.ᴛᴛⓁ( *ᴅᴏᴡɴʟᴏᴀᴅ ᴛɪᴋᴛᴏᴋ^ )
.ɪɢᴅʟⓁ( *ᴅᴏᴡɴʟᴏᴀᴅ ɪɴsᴛᴀɢʀᴀᴍ* )
.ɪɢᴅʟ1Ⓛ( *sᴀᴍᴀ ᴀᴊᴀ ᴋᴇᴋ ɪɢᴅʟ* )
.ᴍғⓁ( *ᴅᴏᴡɴʟᴏᴀᴅ ᴍᴇᴅɪᴀғɪʀᴇ* )
.ɢᴇᴛⓁ( *ᴀᴍʙɪʟ ᴄᴏᴅᴇ ʜᴛᴍʟ ᴅᴀʀɪ ᴡᴇʙ* )
.ᴘɪɴʟᴇɴsⓁ( *ᴀᴍʙɪʟ ғᴏᴛᴏ ʏᴀɴɢ ᴍɪʀɪᴘ* )


〔 *𝕃𝕀𝕄𝕀𝕋* 〕
.ᴀᴅᴅʟɪᴍɪᴛⒶ
.ᴍɪɴʟɪᴍɪᴛⒶ
.ᴀᴅᴅʙᴀʟᴀɴᴄᴇⒶ
.ᴍɪɴʙᴀʟᴀɴᴄᴇⒶ
.ᴄʟᴀɪᴍ


〔 *𝕄𝕌𝕊𝕀𝕂* 〕
.ᴘʟᴀʏⓁ( *ᴄᴀʀɪ ʟᴀɢᴜ ᴅɪ ʏᴛ* )
.ᴘʟᴀʏ2Ⓛ( *ᴄᴀʀɪ ʟᴀɢᴜ* )
.ʏᴛᴘʟᴀʏⓁ( *ᴄᴀʀɪ ʟᴀɢᴜ ᴅɪ ʏᴛ* )
.sᴘʟᴀʏⓁ( *ʟᴀɢᴜ sᴘᴏᴛɪғʏ* )
.sᴘʟᴀʏ1Ⓛ( ^ʟᴀɢᴜ sᴘᴏᴛɪғʏ^ )
.ʟᴀɢᴜɪɴᴅᴏⓁ( ^ʟᴀɢᴜ ʀᴀɴᴅᴏᴍ* )
.ʟᴀɢᴜɪɴɢⓁ( *ʟᴀɢᴜ ʀᴀɴᴅᴏᴍ* )


〔 *𝔸𝕀* 〕
.ᴅɪᴋᴢⓁ
.ᴘᴏʟʟɪɴᴀᴛɪᴏɴsⓁ
.ᴠᴇɴɪᴄᴇⓁ
.ᴀɪⓁ
.ᴅᴇᴇᴘsᴇᴇᴋⓁ
.ᴄʟᴀᴜᴅᴇⓁ
.ɢᴇᴍɪɴɪⓁ
.ɢᴘᴛ4Ⓛ
.ɢᴘᴛ3Ⓛ
.ᴄᴏᴍᴍᴀɴᴅⓁ
.ᴀɪɢⓁ
.ᴀɪsⓁ
.ɢᴀɴⓁ
.ᴀɪʜᴛᴍʟⓁ

〔 *𝔾𝔸𝕄𝔼* 〕
.ᴛᴇʙᴀᴋᴋᴀᴛᴀⓁ
.ᴛᴇᴋᴀᴛᴇᴋɪⓁ
.sᴜsᴜɴᴋᴀᴛᴀⓁ
.ᴛᴇʙᴀᴋʟɪʀɪᴋⓁ
.ᴍᴀᴛʜⓁ
.ᴍᴀᴛʜʜᴀʀᴅⓁ
.ᴛᴇʙᴀᴋʜᴇᴡᴀɴⓁ
.ᴛᴇʙᴀᴋʜᴇʀᴏᴍʟⓁ
.ᴛᴇʙᴀᴋғғⓁ
.ᴡᴇʀᴇᴡᴏʟғ
.ɢᴀᴄʜᴀⓁ
.ᴄᴀsɪɴᴏⓁ


〔 *𝕊𝕋𝕀ℂ𝕂𝔼ℝ* 〕
.ᴀᴅᴅsᴛᴋᴄᴋᴇʀ
.ᴅᴇʟsᴛɪᴄᴋʀ
.ᴇᴅɪᴛsᴛɪᴄᴋᴇʀ
.ʟɪsᴛsᴛɪᴄᴋᴇʀ
.ғsᴛɪᴋⓁ( *ᴄᴀʀɪ sᴛɪᴋᴇʀ)
.ʙʀᴀᴛⓁ( *ᴛᴇxᴛ = sᴛɪᴄᴋᴇʀ)
.ʙʀᴀᴛ1Ⓛ( *ᴛᴇxᴛ = sᴛɪᴄᴋᴇʀ)
.ʙʀᴀᴛ2Ⓛ( *ᴛᴇxᴛ = sᴛɪᴄᴋᴇʀ)
.ʙʀᴀᴛ3Ⓛ( *ᴛᴇxᴛ = sᴛɪᴄᴋᴇʀ)
.sᴛɪᴄᴋᴇʀⓁ( *ғᴏᴛᴏ ᴊᴀᴅɪ sᴛɪᴋᴇʀ)
.ǫᴄⓁ( *ᴋᴀʏᴀᴋ ʙʀᴀᴛ)
.sⓁ( *ғᴏᴛᴏ ᴊᴀᴅɪ sᴛɪᴋᴇʀ)
.ᴡᴍⓁ( *ᴜʙᴀʜ ɴᴀᴍᴀ sᴛɪᴄᴋᴇʀ)
.sᴡᴍⓁ( *ᴠᴇʀsɪ ɢᴀʙᴜɴɢᴀɴ s ᴅᴀɴ ᴡᴍ)



〔 *𝕀𝕊𝕃𝔸𝕄* 〕
.ᴊᴀᴅᴡᴀʟsʜᴏʟᴀᴛ
.ᴍᴜʀᴏᴛᴀʟ
.sᴜʀᴀʜ
.ʟɪsᴛsᴜʀᴀʜ


〔 *𝕚𝕟𝕥𝕖𝕣𝕒𝕜𝕥𝕚𝕗* 〕
.ᴀᴘᴀᴋᴀʜⓁ
.ʙɪsᴀᴋᴀʜⓁ
.ᴍᴜɴɢᴋɪɴᴋᴀʜⓁ
.ʙᴀɢᴀɪᴍᴀɴᴀᴋᴀʜⓁ
.ʀᴀᴛᴇⓁ
.ʟᴏɴɢᴛᴇxᴛⓁ
.ᴍᴏᴛɪᴠᴀsɪⓁ
.ᴊᴏᴅᴏʜⓁ
.ᴄᴏᴜᴘʟᴇⓁ
.ɢɪʟᴀⓁ
.ɴɢᴀᴋᴀᴋʙᴏᴛⓁ
.ᴄᴀʀɪᴊᴏᴅᴏʜⓁ
.ᴛᴇᴍʙᴀᴋⓁ
.ᴍᴀᴛɪɪɴⓁ
.ᴀʟᴀᴍᴀᴛᴍᴀɴᴛᴀɴⓁ
.ᴄʜᴀᴏsⓁ
.sᴇɢᴇʀᴀ


〔 *ℙℍ𝕆𝕋𝕆* 〕
.ʜᴅⓁ( *ʙᴜᴀᴛ ғᴏᴛᴏ ᴊᴇʀɴɪʜ* )
.ʀᴇᴍᴏᴠᴇʙɢⓁ( *ʜᴀᴘᴜs ʟᴀᴛᴀʀ ʙᴇʟᴀᴋᴀɴɢ* )
.ᴛᴏsᴅᴍⓁ( *ᴄᴏʙᴀ ᴀᴊᴀ* )
.ᴛᴏᴄᴏᴍɪᴄⓁ( *ᴜʙᴀʜ ғᴏᴛᴏ ᴊᴀᴅɪ ᴋᴏᴍɪᴋ* )
.ᴛᴏɪᴍɢⓁ *sᴛɪᴄᴋᴇʀ ᴊᴀᴅɪ ғᴏᴛᴏ*
.ʀᴠᴏⓁ( *ᴀᴍʙɪʟ ғᴏᴛᴏ 1 ᴋᴀʟɪ ʟɪᴀᴛ*.)
.ʜɪᴛᴀᴍᴋᴀɴⓁ( *ʙᴜᴀᴛ ᴍᴜᴋᴀ ᴊᴀᴅɪ ʜɪᴛᴀᴍ* )
.ɪǫᴄⓁ( *ʙᴜᴀᴛ ғᴏᴛᴏ ᴅᴏᴀɴɢ* )
.ɢᴇᴛᴘᴘⓁ( *ᴀᴍʙɪʟ ᴘᴘ ᴏʀᴀɴɢ* )


〔 *𝕍𝕀𝔻𝕀𝕆* 〕
.ʜᴅᴠɪᴅⓁ( *ɴᴀᴍʙᴀʜ ᴋᴜᴀʟɪᴛᴀs ᴠɪᴅɪᴏ* )


〔 *𝕊𝔼𝔸ℝℂℍ 𝕄𝔼ℕ𝕌* 〕
.ᴛᴛsᴇᴀʀⓁ ( *ᴋɪʀɪᴍ 3 ᴠɪᴅɪᴏ* )
.ᴛᴛsᴇᴀʀᴄʜⓁ( *ʟᴀɴɢsᴜɴɢ ᴠɪᴅɪᴏ* )
.ᴛᴛsᴇᴀʀᴄʜ2Ⓛ( *ᴄᴀʀɪ ʟɪɴᴋ ɴʏᴀ* )
.ᴘɪɴⓁ( *ᴀᴍʙɪʟ ғᴏᴛᴏ ᴅᴀʀɪ ᴘɪɴᴛᴇʀᴇsᴇᴛ* )
.ʟɪʀɪᴋⓁ( *ʟɪʀɪᴋ ʟᴀɢᴜ*)
.ʀᴏʙʟᴏxsᴛᴀʟᴋⓁ( *ᴘᴀᴋᴇ ɴᴀᴍᴀ* )
.ʏᴛsⓁ( *ᴄᴀʀɪ ʟɪɴᴋ ʏᴏᴜᴛᴜʙ* )


〔 *𝔾ℝ𝕆𝕌ℙ 𝕄𝔼ℕ𝕌* 〕
.ʙᴜᴋᴀ
.ᴛᴜᴛᴜᴘ
.ᴏᴘᴇɴᴛɪᴍᴇ
.ᴄʟᴏsᴇᴛɪᴍᴇ
.ᴀᴅᴅ
.ɪɴᴠɪᴛᴇ
.ᴡᴇʟᴄᴏᴍᴇ ᴏɴ/ᴏғғ
.sᴇᴛᴡᴇʟᴄᴏᴍᴇ
.ʟᴇғᴛ ᴏɴ/ᴏғғ
.sᴇᴛʟᴇғᴛ
.ᴛᴀɢᴀʟʟ
.ʜɪᴅᴇᴛᴀɢⓅ
.ᴛᴏᴛᴀɢ
.ᴘᴏʟʟɪɴɢ
.ᴘʀᴏᴍᴏᴛᴇ
.ᴘᴍ / .ᴅᴍ
.ᴅᴇᴍᴏᴛᴇ
.ᴛᴏᴛᴀʟᴄʜᴀᴛ
.ᴛᴏᴛᴀʟᴘᴇsᴀɴ
.ʀᴇsᴇᴛᴘᴇsᴀɴⒶ
.ᴍᴜʟᴀɪᴀʙsᴇɴ
.ᴛᴜᴛᴜᴘᴀʙsᴇɴ
.ᴀʙsᴇɴ
.ʀᴇsᴇᴛᴀʙsᴇɴ
.ᴀɴᴛɪʟɪɴᴋ ᴏɴ/ᴏғғ
.ᴄᴇᴋᴡᴀʀɴ
.ʀᴇsᴇᴛᴡᴀʀɴ


〔 *ℚ𝕌𝕆𝕋𝔼𝕊* 〕
.ᴄᴜʀʜᴀᴛⓁ
.ǫᴜᴏᴛᴇsⓁ
.ǫᴛsⓁ
.ᴛʀᴜᴛʜⓁ
.ᴅᴀʀᴇⓁ
.ʟᴏɴɢᴛᴇxᴛⓁ
.ᴍᴏᴛɪᴠᴀsɪⓁ
.ǫᴛsᴀɴɪᴍⓁ


〔 * 𝔸𝔻𝔻 𝔻𝔸ℕ 𝕃𝕀𝕊𝕋* 〕
.ʟɪsᴛᴜʟᴛᴀʜ
.ʟɪsᴛʟᴀɢᴜɪɴᴅᴏ 
.ʟɪsᴛʟᴀɢᴜɪɴɢ
.ᴀᴅᴅᴜʟᴛᴀʜ
.ᴀᴅᴅʟᴀɢᴜɪɴᴅᴏ
.ᴀᴅᴅʟᴀɢᴜɪɴɢ


〔 *𝕀ℕ𝔽𝕆* 〕
.ᴍᴇ( *ᴀᴍʙɪʟ sᴇᴍᴜᴀ ɪɴғᴏ* )
.ʟɪᴍɪᴛ
.ʙᴀʟᴀɴᴄᴇ
.ᴅᴏɴᴀsɪ
.ʀᴇǫⓁ+Ⓟ
.afk
.ᴄᴜᴀᴄᴀ *ɴᴀᴍᴀ ᴋᴏᴛᴀ*
.ʟɪsᴛᴘʀᴇᴍ 
.ʟɪsᴛᴀᴋsᴇs
.ʟɪsᴛᴏᴡɴᴇʀ
.ʟɪsᴛᴀʙsᴇɴ
.ʀᴇᴍɪɴᴅᴇʀ(ɪɴɢᴇᴛɪɴ)
.ᴛᴏᴛᴀʟғɪᴛᴜʀ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ


〔 *𝕊𝕋𝕆ℝ𝔼 𝕄𝔼ℕ𝕌* 〕
.ᴀᴅᴅʀᴇsᴘᴏɴ
.ᴅᴇʟʀᴇsᴘᴏɴ
.ʟɪsᴛʀᴇsᴘᴏɴ
.ʙᴜʏ(ʜᴀʀɢᴀ ᴘʀᴇᴍɪᴜᴍ ᴅᴀɴ ᴀᴋsᴇs)
.sᴇᴡᴀ(ʜᴀʀɢᴀ sᴇᴡᴀ ʙᴏᴛ)
.ʙᴜʏsᴄ
.ᴅᴏɴᴇʙᴀʏᴀʀ
.ᴅᴏɴᴇsᴄ
.ǫʀɪs
.ᴘᴀʏᴍᴇᴛ
.ᴅᴏɴᴇ
.ɪᴅɢᴄ
.ɪᴅᴄʜ


〔 *ℝ𝔸ℕ𝔻𝕆𝕄 𝕍𝕀𝔻𝕀𝔼𝕆* 〕
.ᴠɪᴅᴍᴏᴛɪᴠᴀsɪ


〔 *𝔸ℕ𝕀𝕄𝔼* 〕
.ᴀʟʏᴀⓁ
.ʀᴀɴᴅᴏᴍɪᴍᴀɢᴇⓁ
.ᴡᴀɪғᴜⓁ


〔 *𝔸𝕂𝕊𝔼𝕊* 〕
.ᴀᴅᴅʟɪᴍɪᴛⒶ
.ᴍɪɴʟɪᴍɪᴛⒶ
.ᴀᴅᴅʙᴀʟᴀɴᴄᴇⒶ
.ᴍɪɴʙᴀʟᴀɴᴄᴇⒶ
.ʀᴇsᴇᴛᴘᴇsᴀɴⒶ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ
.sᴇɢᴇʀᴀ


〔 *ℂℙ𝔸ℕ𝔼𝕃* 〕
.1ɢʙ
.2ɢʙ
.3ɢʙ
.4ɢʙ
.5ɢʙ
.6ɢʙ
.7ɢʙ
.8ɢʙ
.9ɢʙ
.10ɢʙ
.ᴜɴʟɪ


〔 *👑 ᴏᴡɴᴇʀ ᴍᴇɴᴜ* 〕
.ᴀᴅᴅᴏᴡɴᴇʀ / ᴅᴇʟᴏᴡɴᴇʀ
.ᴀᴅᴅᴘʀᴇᴍ / ᴀᴅᴅᴘʀᴇᴍᴀʟʟ
.ᴀᴅᴅᴀᴋsᴇs / ᴅᴇʟᴀᴋsᴇs
.ᴀᴅᴅsʜᴀʀᴇ / ᴅᴇʟsʜᴀʀᴇ
.ʟɪsᴛᴄʀᴇᴀᴛᴏʀ
.ʟɪsᴛᴘʀᴇᴍ
.ʟɪsᴛᴀᴋsᴇs
.ʟɪsᴛsʜᴀʀᴇ
.sᴇᴛᴘᴘʙᴏᴛ
.sᴇᴛɴᴀᴍᴇʙᴏᴛ
.sᴇᴛʙɪᴏʙᴏᴛ
.ᴊᴏɪɴ / ʟᴇᴀᴠᴇ
.sᴇʟғ / ᴘᴜʙʟɪᴄ
.ʀᴇsᴇᴛʟɪᴍɪᴛ
.ʀᴇsᴇᴛʙᴀʟᴀɴᴄᴇ
.ᴊᴘᴍ
.ᴀᴅᴅᴄᴀsᴇ / .ᴅᴇʟᴄᴀsᴇ / 
.ᴇᴅɪᴛᴄᴀsᴇ / ɢᴇᴛᴄᴀsᴇ
.ᴘᴀʏᴍᴇᴛ
.ᴘᴜsʜᴋᴏɴᴛᴀᴋ

📝 *ᴋᴇᴛᴇʀᴀɴɢᴀɴ:*  
Ⓛ = ʟɪᴍɪᴛ  
Ⓟ = ᴘʀᴇᴍɪᴜᴍ
Ⓐ = ᴀᴋsᴇs ғɪᴛᴜʀ ʜᴀʀɢᴀ ᴍᴜʀᴀʜ

🧾 *ɪɴɢɪɴ ᴅᴏɴᴀsɪ?*  
ᴋᴇᴛɪᴋ: *.ᴅᴏɴᴀsɪ*

📌 *© ʙʏ ᴅɪᴋᴢ*
  `

  // Kirim video + caption dulu
  await mell.sendMessage(m.chat, {
    video: { url: videoUrl },
    caption: menu
  }, { quoted: m })

  // Kirim audio menu sebagai voice note (tanpa kurangi limit)
  try {
    const axios = require('axios')
    const audioUrl = 'https://files.catbox.moe/4zkb1p.mpeg'
    const { data } = await axios.get(audioUrl, { responseType: 'arraybuffer' })

    await mell.sendMessage(m.chat, {
      audio: data,
      mimetype: 'audio/mpeg',
      ptt: true
    }, { quoted: m })
  } catch (err) {
    console.error(err)
    // opsional: beri notifikasi kalau audio gagal dikirim
    // await m.reply('⚠️ Gagal mengirim audio menu.')
  }

  break
}


//ini case
case 'mulaiabsen': {
  if (!isCreator && !isAdmins) return reply(mess.Admin)

  let fs = require('fs')
  let path = './database/absenStatus.json'
  if (!fs.existsSync(path)) fs.writeFileSync(path, JSON.stringify({}))

  let statusData = JSON.parse(fs.readFileSync(path))
  let today = new Date().toISOString().split('T')[0]

  if (statusData[today]) return reply('📢 Sesi absen hari ini sudah dibuka.')

  statusData[today] = true
  fs.writeFileSync(path, JSON.stringify(statusData, null, 2))

  reply('✅ Sesi absen hari ini telah *dibuka*. Gunakan perintah *.absen* untuk mulai absen.')
}
break

case 'tutupabsen': {
  if (!isCreator && !isAdmins) return reply(mess.botAdmin)

  let fs = require('fs')
  let path = './database/absenStatus.json'
  if (!fs.existsSync(path)) return reply('❌ Belum ada sesi absen yang dibuka.')

  let statusData = JSON.parse(fs.readFileSync(path))
  let today = new Date().toISOString().split('T')[0]

  if (!statusData[today]) return reply('❌ Sesi absen hari ini belum dibuka.')

  delete statusData[today]
  fs.writeFileSync(path, JSON.stringify(statusData, null, 2))
  reply('🔒 Sesi absen hari ini telah *ditutup*. Pengguna tidak bisa absen lagi.')
}
break

case 'absen': {
  let fs = require('fs')
  let path = './database/absen.json'
  let statusPath = './database/absenStatus.json'

  if (!fs.existsSync(path)) fs.writeFileSync(path, JSON.stringify({}))
  if (!fs.existsSync(statusPath)) fs.writeFileSync(statusPath, JSON.stringify({}))

  let absenData = JSON.parse(fs.readFileSync(path))
  let statusData = JSON.parse(fs.readFileSync(statusPath))
  let today = new Date().toISOString().split('T')[0]
  let user = m.sender

  if (!statusData[today]) return reply('❌ Sesi absen belum dibuka. Gunakan *.mulaiabsen* (admin only).')

  if (!absenData[today]) absenData[today] = {}

  if (absenData[today][user]) return reply('✅ Kamu sudah absen hari ini.')

  let waktu = new Date().toLocaleString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta'
  })

  absenData[today][user] = {
    nama: pushname,
    waktu: waktu
  }

  fs.writeFileSync(path, JSON.stringify(absenData, null, 2))
  reply(`📌 *Absen berhasil!*\nNama: ${pushname}\nWaktu: ${waktu}`)
}
break

case 'cekabsen': {
  let fs = require('fs')
  let path = './database/absen.json'
  if (!fs.existsSync(path)) return reply('❌ Belum ada data absen.')

  let absenData = JSON.parse(fs.readFileSync(path))
  let today = new Date().toISOString().split('T')[0]

  if (!absenData[today]) return reply('❌ Belum ada yang absen hari ini.')

  let list = Object.values(absenData[today])
    .map((v, i) => `*${i + 1}.* ${v.nama} - ${v.waktu}`)
    .join('\n')

  reply(`📋 *Daftar Absen Hari Ini*\n\n${list}`)
}
break

case 'resetabsen': {
  if (!isCreator && !isAdmins) return reply('❌ Hanya admin yang bisa reset absen.')

  let fs = require('fs')
  let path = './database/absen.json'
  if (!fs.existsSync(path)) return reply('❌ Tidak ada data absen untuk direset.')

  let absenData = JSON.parse(fs.readFileSync(path))
  let today = new Date().toISOString().split('T')[0]

  delete absenData[today]
  fs.writeFileSync(path, JSON.stringify(absenData, null, 2))
  reply('✅ Data absen hari ini berhasil direset.')
}
break

 case 'afk': {
    if (!text) {
        return reply(`📌 Contoh: .afk1 aku tidur dulu`)
    }

    afk[sender] = {
        waktu: Date.now(),
        alasan: text
    }

    reply(`🔕 Kamu sekarang AFK!\n📌 Alasan: ${text}`)
}
break


case 'addrespon': {
  if (!text.includes('|')) return reply('❌ Format salah!\nContoh: .addrespon dikz|pacar siti')

  let [keyword, ...responArr] = text.split('|')
  let respon = responArr.join('|').trim()
  keyword = keyword.trim().toLowerCase()

  if (!keyword || !respon) return reply('❌ Keyword dan respon tidak boleh kosong!')

  let dbRespon = JSON.parse(fs.readFileSync('./database/respon.json'))
  dbRespon[keyword] = respon
  fs.writeFileSync('./database/respon.json', JSON.stringify(dbRespon, null, 2))

  reply(`✅ Respon untuk *${keyword}* berhasil disimpan!`)
}
break

case 'delrespon': {
  let keyword = text.trim().toLowerCase()
  if (!keyword) return reply('❌ Masukkan keyword yang ingin dihapus.\nContoh: .delrespon dikz')

  let dbRespon = JSON.parse(fs.readFileSync('./database/respon.json'))
  if (!dbRespon[keyword]) return reply('❌ Keyword tidak ditemukan dalam respon.')

  delete dbRespon[keyword]
  fs.writeFileSync('./database/respon.json', JSON.stringify(dbRespon, null, 2))

  reply(`✅ Keyword *${keyword}* berhasil dihapus dari respon.`)
}
break

case 'listrespon': {
  let dbRespon = JSON.parse(fs.readFileSync('./database/respon.json'))
  let keys = Object.keys(dbRespon)

  if (keys.length === 0) return reply('❌ Belum ada data respon.')

  let teks = '*📋 Daftar Respon Otomatis:*\n\n'
  keys.forEach((key, i) => {
    teks += `${i + 1}. *${key}* → ${dbRespon[key]}\n`
  })

  reply(teks)
}
break
/////////////////BATAS MENU DAN FITUR OWNER/////////
case 'self': {
  if (!isCreator) return reply(mess.Owner)
  mell.public = false
  reply('✅ Mode diubah ke *SELF*. Sekarang hanya owner yang bisa menggunakan bot.')
  break
}

case 'public': {
  if (!isCreator) return reply(mess.Owner)
mell.public = true
  reply('✅ Mode diubah ke *PUBLIC*. Sekarang semua orang bisa menggunakan bot.')
  break
}

case 'owner': {
        try {
        let vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${global.ownername}\nTEL;type=CELL;type=VOICE;waid=${global.owner}:+${global.owner}\nEND:VCARD`;

        let quotedMessage = {key: {participant: '0@s.whatsapp.net', ...(m.chat ? {remoteJid: `status@broadcast`} : {})}, message: {locationMessage: {name: `Kontak Owner Kami`,jpegThumbnail: ""}}}
            
        

        await mell.sendMessage(m.chat, { contacts: { displayName: global.ownername, contacts: [{ vcard }] } }, { quoted: quotedMessage });
    } catch (error) {
        console.error("Error saat mengirim kontak owner:", error);
    }
}
break
case "addakses": {
    if (!isCreator) return reply(mess.Owner)
    if (!args[0]) return reply(`Penggunaan: ${prefix + command} nomor\nContoh: ${prefix + command} 628xxxx`)

    let prrkek = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`
    let ceknya = await mell.onWhatsApp(prrkek)
    if (ceknya.length === 0) return reply(`❌ Nomor tidak valid atau tidak terdaftar di WhatsApp!`)

    // Ambil database reseller
    let akses = JSON.parse(fs.readFileSync("./database/akses.json"))

    // Cek apakah sudah terdaftar
    if (akses.includes(prrkek)) return reply(`⚠️ Nomor sudah terdaftar sebagai akses.
sekarang kamu bisa mengunakan fitur akses`)

    // Tambahkan dan simpan
    akses.push(prrkek)
    fs.writeFileSync("./database/akses.json", JSON.stringify(akses, null, 2))

    reply(`✅ @${prrkek.split("@")[0]} berhasil ditambahkan sebagai *reseller*!`)
}
break

case "delakses": { 
    if (!isCreator) return reply(mess.Owner)
    if (!args[0]) return reply(`Penggunaan: ${prefix + command} nomor\nContoh: ${prefix + command} 628xxxx`)

    let ya = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`

    // Ambil database reseller
    let akses = JSON.parse(fs.readFileSync("./database/akses.json"))

    // Cek dan hapus
    let index = akses.indexOf(ya)
    if (index === -1) return reply(`⚠️ Nomor tidak ditemukan dalam database reseller!`)

    akses.splice(index, 1)
    fs.writeFileSync("./database/akses.json", JSON.stringify(akses, null, 2))

    reply(`✅ @${ya.split("@")[0]} berhasil dihapus dari database reseller.`)
}
break
case "listakses": {
  if (!isCreator) return reply(mess.owner);

  let aksesList = JSON.parse(fs.readFileSync("./database/akses.json"));
  if (aksesList.length === 0) return reply("⚠️ Tidak ada data akses yang terdaftar!");

  let teks = "📋 *Daftar Akses Terdaftar:*\n\n";
  aksesList.forEach((user, i) => {
    teks += `- ${i + 1}. @${user}\n`;
  });

  mell.sendMessage(m.chat, {
    text: teks,
    mentions: aksesList.map(v => v + "@s.whatsapp.net")
  }, { quoted: m });
}
break; 
case 'addpremall': {
  if (!isCreator) return reply('❌ Khusus Owner!')
  if (!isGroup) return reply('❌ Harus digunakan di grup!')

  let group = await mell.groupMetadata(m.chat)
  let members = group.participants.map(p => p.id)

  let premium = JSON.parse(fs.readFileSync('./database/premium.json'))

  let count = 0
  for (let id of members) {
    if (!premium.includes(id)) {
      premium.push(id)
      count++
    }
  }

  fs.writeFileSync('./database/premium.json', JSON.stringify(premium, null, 2))
  reply(`✅ Total ${count} member berhasil ditambahkan ke Premium!`)
}
break
case "addprem": {
    if (!isCreator) return
    // Ketika Ada Orang Lain/ Selain Owner Yang Mengetik Command Ini Maka Bot Tidak Akan Merespon Walau Menggunakan Mode Public Dan Ini Akan Mengurangi Spam
    if (!args[0]) return reply(`Penggunaan ${prefix+command} nomor\nContoh ${prefix+command} ${global.owner}`)
   let prrkek = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`
    let ceknya = await mell.onWhatsApp(prrkek) // Mengecek Apkah Nomor ${prrkek} Terdaftar Di WhatsApp 
    if (ceknya.length == 0) return reply(`Masukkan Nomor Yang Valid Dan Terdaftar Di WhatsApp!!!`)
    premium.push(prrkek)
    fs.writeFileSync("./database/premium.json", JSON.stringify(premium))
    reply(`Successfully Added ${prrkek} To Database`)
}
break

case "delprem": {
    if (!isCreator) return
    // Ketika Ada Orang Lain/ Selain Owner Yang Mengetik Command Ini Maka Bot Tidak Akan Merespon Walau Menggunakan Mode Public Dan Ini Akan Mengurangi Spam
    if (!args[0]) return reply(`Penggunaan ${prefix+command} nomor\nContoh ${prefix+command} ${global.owner}`)
    let ya = q.split("|")[0].replace(/[^0-9]/g, '') + `@s.whatsapp.net`
    let unp = premium.indexOf(ya)
    premium.splice(unp, 1)
    fs.writeFileSync("./database/premium.json", JSON.stringify(premium))
    reply(`Successfully Removed ${ya} From Database`)
}
break
case "listprem": {
if (!isCreator) return reply(mess.Owner)
 let premList = JSON.parse(fs.readFileSync("./database/premium.json"));
 
 if (premList.length === 0) return reply("⚠️ Tidak ada Premium yang terdaftar!");
 let text = "💭 *Daftar Premium:*\n\n";
 premList.forEach((prrem, index) => {
 text += `- ${index + 1}. @${prrem}\n`;
 });
 mell.sendMessage(m.chat, { text, mentions: premList.map(v => v + "@s.whatsapp.net") }, { quoted: m });
}
break;
case "addcreator":
case "addowner": {
 if (!isCreator) return reply(mess.Owner)
 let nomor;
 if (m.quoted && m.quoted.sender) {
 // Jika pengguna menandai seseorang
 nomor = m.quoted.sender.split("@")[0];
 } else if (args[0]) {
 // Jika pengguna mengetik nomor langsung
 nomor = args[0].replace(/[^0-9]/g, ""); 
 } else {
 return reply(`Penggunaan: ${prefix+command} <nomor atau tag>\nContoh: ${prefix+command} 6285659202292`);
 }
 let ceknya = await mell.onWhatsApp(nomor + "@s.whatsapp.net"); // Mengecek apakah nomor valid
 if (ceknya.length == 0) return reply("⚠️ Masukkan nomor yang valid dan terdaftar di WhatsApp!");
 let ownerList = JSON.parse(fs.readFileSync("./database/owner.json"));
 if (ownerList.includes(nomor)) return reply("✅ Nomor tersebut sudah ada dalam daftar Owner!");
 ownerList.push(nomor);
 fs.writeFileSync("./database/owner.json", JSON.stringify(ownerList, null, 2));
 reply(`✅ Berhasil menambahkan *${nomor}* sebagai Owner!`);
}
break;
case "delcreator":
case "delowner": {
 if (!isCreator) return reply(mess.Owner)
 let nomor;
 if (m.quoted && m.quoted.sender) {
 // Jika pengguna menandai seseorang
 nomor = m.quoted.sender.split("@")[0];
 } else if (args[0]) {
 // Jika pengguna mengetik nomor langsung
 nomor = args[0].replace(/[^0-9]/g, ""); 
 } else {
 return reply(`Penggunaan: ${prefix+command} <nomor atau tag>\nContoh: ${prefix+command} 6285659202292`);
 }
 let ownerList = JSON.parse(fs.readFileSync("./database/owner.json"));
 if (!ownerList.includes(nomor)) return reply("⚠️ Nomor tidak ditemukan dalam daftar Owner!");
 ownerList = ownerList.filter(owner => owner !== nomor);
 fs.writeFileSync("./database/owner.json", JSON.stringify(ownerList, null, 2));
 reply(`✅ Berhasil menghapus *${nomor}* dari daftar Owner!`);
}
break;
case "listcreator":
case "listowner": {
if (!isCreator) return reply(mess.Owner)
 let ownerList = JSON.parse(fs.readFileSync("./database/owner.json"));
 
 if (ownerList.length === 0) return reply("⚠️ Tidak ada Owner yang terdaftar!");
 let text = "💭 *Daftar Owner:*\n\n";
 ownerList.forEach((owner, index) => {
 text += `- ${index + 1}. @${owner}\n`;
 });
 mell.sendMessage(m.chat, { text, mentions: ownerList.map(v => v + "@s.whatsapp.net") }, { quoted: m });
}
break;


 case 'delete': case 'del': case 'd': {
 if (!isAdmins) return reply(mess.admin)
				if (!m.quoted) return reply('Reply pesan yang mau di delete')
				await mell.sendMessage(m.chat, { delete: { remoteJid: m.chat, fromMe: m.isBotAdmin ? false : true, id: m.quoted.id, participant: m.quoted.sender }})
			}
			break
		
		
case 'donasi': case 'donate':{
const donasi = `

ʜᴀʟᴏ ᴋᴀ ʙᴇʀɪᴋᴜᴛ ɴᴏᴍᴏʀ ᴜɴᴛᴜᴋ ᴅɪ ᴅᴏɴᴀsɪ

ᴅᴀɴᴀ:0882001562583
ɢᴏᴘᴀʏ:0882001562583



ᴜɴᴛᴜᴋ ʏᴀɴɢ sᴜᴅᴀʜ ᴅᴏɴᴀsɪ ᴛᴇʀɪᴍᴀ ᴋᴀsɪʜ ʙᴀɴʏᴀᴋ 
ᴍᴀᴜ sᴇᴅɪᴋɪᴛ ᴍᴀᴜ ʙᴀɴʏᴀᴋ ɪᴛᴜ sᴀɴɢᴀᴛ ʙᴇʀʜᴀʀɢᴀ


> ᴜɴᴛᴜᴋ ᴘᴀʀᴀ ʏᴀɴɢ ᴘᴀᴋᴇ sᴄ ɴʏᴀ ᴛᴏʟᴏɴɢ ᴊᴀɴɢᴀɴ ᴜʙᴀʜ ɴᴏᴍᴏʀ ɴʏᴀ ᴜɴᴛᴜᴋ ᴍᴇɴᴅᴜᴋᴜɴɢ ᴅᴇᴠᴇʟᴏᴘᴇʀ ɴʏᴀ ᴏᴋᴇ
`
reply(donasi)		
}
break
case 'paymet': {
const bayar = `
halo ka ${pushname}
selamat datang di paymet

berikut paymet nya
dana:${global.dana}
gopay:${global.gopay}
ovo:${ovo}
pulsa:${pulsa}

jika sudah membayar jangan lupa ss bukti yah

`
reply(bayar)
}
break



case 'setppbot': {
 if (!isCreator) return reply('❌ Fitur ini hanya untuk Owner!')
 if (!m.quoted || !/image/.test(m.quoted.mimetype)) return reply('❌ Reply ke gambar yang ingin dijadikan foto profil bot.')

 try {
 let media = await mell.downloadAndSaveMediaMessage(m.quoted)
 await mell.updateProfilePicture(mell.user.id, { url: media })
 await reply('✅ Foto profil bot berhasil diperbarui.')
 require('fs').unlinkSync(media) // hapus file lokal
 } catch (err) {
 console.log(err)
 reply('❌ Gagal mengganti foto profil bot.')
 }
}
break
case 'setnamebot': {
  if (!isCreator) return reply(mess.owner)
  if (!text) return reply(`❌ Masukkan nama baru untuk bot!\n\nContoh:\n.setnamebot BotKeren`)

  try {
    await mell.updateProfileName(text)
    reply(`✅ Nama bot berhasil diubah menjadi *${text}*`)
  } catch (e) {
    console.log(e)
    reply('❌ Gagal mengubah nama bot.')
  }
}
break

case 'setbiobot': {
  if (!isCreator) return reply(mess.owner)
  if (!text) return reply(`❌ Masukkan teks bio baru!\n\nContoh:\n.setbio Bot aktif 24 jam 💡`)

  try {
    await mell.updateProfileStatus(text)
    reply(`✅ Bio bot berhasil diubah menjadi:\n\n「 ${text} 」`)
  } catch (e) {
    console.log(e)
    reply('❌ Gagal mengubah bio bot.')
  }
}
break

case 'tebakheroml': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  reply(mess.wait);
  try {
    const res = await fetch('https://api.siputzx.my.id/api/games/tebakheroml');
    const json = await res.json();

    if (!json.status || !json.data?.audio) return reply('❌ Gagal mengambil data!');
    
    const hero = json.data.name;
    const audioUrl = json.data.audio;

    global.tebakHeroML = global.tebakHeroML || {};
    global.tebakHeroML[m.chat] = {
      jawaban: hero.toLowerCase(),
      timeout: setTimeout(() => {
        reply(`⏰ Waktu habis!\nJawaban yang benar adalah: *${hero}*`);
        delete global.tebakHeroML[m.chat];
      }, 60 * 1000)
    };

    await mell.sendMessage(m.chat, {
      audio: { url: audioUrl },
      mimetype: 'audio/mpeg', // Lebih compatible
      ptt: true
    }, { quoted: m });

    reply(`🎮 *Tebak suara Hero ML ini!*\nKamu punya waktu *60 detik*\nKetik jawabannya sekarang!`);
    db.data.users[m.sender].limit -= 1;
  } catch (err) {
    console.error(err);
    reply('❌ Terjadi kesalahan saat memulai permainan.');
  }
}
break;


case 'tebakff': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

    try {
        const res = await axios.get('https://api.siputzx.my.id/api/games/karakter-freefire');
        const data = res.data.data;
        const { name, gambar } = data;

        global.tebakff = global.tebakff ? global.tebakff : {};
        global.tebakff[m.chat] = {
            jawaban: name,
            timeout: setTimeout(() => {
                if (global.tebakff[m.chat]) {
                    reply(`⏰ Waktu habis!\nJawabannya adalah *${name}*`);
                    delete global.tebakff[m.chat];
                }
            }, 60 * 1000) // 1 menit
        };

        mell.sendMessage(m.chat, {
            image: { url: gambar },
            caption: `🎮 *Tebak Karakter Free Fire!*\nBalas gambar ini dengan nama karakternya!\nWaktu: *60 detik*`
        }, { quoted: m });

        db.data.users[m.sender].limit -= 1;
    } catch (e) {
        console.error(e);
        reply('Gagal mengambil data karakter Free Fire.');
    }
    break;
}

case 'tebakgambar': {
 global.tebakgambar = global.tebakgambar || {}
 if (global.tebakgambar[m.chat]) return reply('❗ Masih ada gambar yang belum dijawab!')

 const data = JSON.parse(fs.readFileSync('./game/tebakgambar.json'))
 const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)]
 const soal = pickRandom(data)

 await mell.sendMessage(m.chat, {
 image: { url: soal.img },
 caption: `🖼️ *TEBAK GAMBAR*

💭 Tebak gambar ini!
⏳ Waktu: 60 detik
💡 Hint: ${soal.deskripsi || 'Tidak ada'}`
 }, { quoted: m })

 global.tebakgambar[m.chat] = {
 ...soal,
 timeout: setTimeout(() => {
 reply(`⏰ Waktu habis!\n✅ Jawabannya: *${soal.jawaban}*`)
 delete global.tebakgambar[m.chat]
 }, 60000)
 }
}
break

case 'ttsearch2': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  if (!text) return reply('🚫 Masukkan kata kunci untuk mencari video TikTok!\nContoh: .ttsearch2 anime')

  try {
    let { data: json } = await axios.get(`https://api.asagiofficial.idnet.my.id/search/tiktok?q=${encodeURIComponent(text)}`)
    if (!json.result || json.result.length == 0) return reply('⚠️ Tidak ditemukan hasil TikTok untuk kata kunci itu.')

    let teks = `🔍 *Hasil TikTok: ${text}*\n\n`
    for (let i = 0; i < Math.min(json.result.length, 10); i++) {
      let v = json.result[i]
      let link = v.url || v.video_url || v.play || v.download || '-' // auto fallback
      let user = v.author?.username || v.username || 'Tidak diketahui'
      let title = v.title || v.caption || 'Tanpa judul'

      teks += `📌 *${i + 1}. ${title}*\n👤 @${user}\n🔗 ${link}\n\n`
    }

    reply(teks)
  } catch (e) {
    console.error(e)
    reply('❌ Error saat mengambil data TikTok.')
  }

  db.data.users[m.sender].limit -= 1
}
break


case 'ttsear':
case 'tiktoksear': {
 if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 try {
 if (!text) return reply('Masukkan kata kunci untuk mencari video TikTok!\nContoh: .ttsearch tobrut');
 if (budy.match(/tobrut|susu|seksi|sexy|kontol|goblok|tolol|anjing/i)) return reply('🚫 DILARANG KATA TOXIC/18+!\nIngat Tuhan ya!');

 await mell.sendMessage(m.chat, { react: { text: "⏰", key: m.key }});

 let res = await axios.get(`https://www.sankavolereii.my.id/search/tiktok`, {
 params: {
 apikey: 'planaai',
 q: text
 }
 });

 let json = res.data;
 if (!json.status || !json.result || json.result.length === 0) {
 return reply('❌ Tidak ada hasil ditemukan.');
 }

 // Ambil 3 video pertama (atau acak)
 let results = json.result.slice(0, 3);

 for (let vid of results) {
 let {
 title,
 duration,
 play,
 digg_count,
 comment_count,
 share_count,
 author
 } = vid;

 let caption = `🎬 *${title}*\n👤 *${author.nickname}* (@${author.unique_id})\n⏱️ *Durasi:* ${duration}s\n❤️ *Like:* ${digg_count.toLocaleString()}\n💬 *Komen:* ${comment_count.toLocaleString()}\n🔁 *Share:* ${share_count.toLocaleString()}`;

 await mell.sendMessage(m.chat, {
 video: { url: play },
 caption: caption
 }, { quoted: m });
 }

 } catch (e) {
 console.error(e);
 reply(`❌ Error\nLogs: ${e.response?.data?.message || e.message}`);
 }
 db.data.users[m.sender].limit -= 1;
}
break;


case 'tebaklirik': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  if (global.tebaklirik && global.tebaklirik[m.chat])
    return reply('❗ Masih ada soal yang belum dijawab!');

  const data = require('./game/tebaklirik.json');
  const pilih = data[Math.floor(Math.random() * data.length)];

  global.tebaklirik = global.tebaklirik || {};
  global.tebaklirik[m.chat] = {
    jawaban: pilih.jawaban.toLowerCase(),
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawabannya adalah: *${pilih.jawaban}*`);
      delete global.tebaklirik[m.chat];
    }, 60 * 1000)
  };

  // Kirim teks petunjuk dulu
  reply(`🎶 *Tebak Judul Lagu!*\nKamu punya waktu 1 menit untuk menjawab.\nSilakan dengarkan audio berikut...`);

  // Lalu kirim audionya
  mell.sendMessage(m.chat, {
    audio: { url: pilih.url },
    mimetype: 'audio/mpeg',
    ptt: false
  }, { quoted: m });

  db.data.users[m.sender].limit -= 1;
  break;
}

case 'reminder': {
 if (!text.includes(' ')) return reply(`❌ Format salah!\nContoh: *${prefix}remind 10m minum air*`)

 const fs = require('fs')
 const reminderPath = './database/reminder.json'
 const timeMap = { d: 1000, m: 60000, j: 3600000 } // d=detik, m=menit, j=jam

 let [waktu, ...pesanArray] = text.split(' ')
 let pesan = pesanArray.join(' ')
 let unit = waktu.slice(-1).toLowerCase()
 let jumlah = parseInt(waktu.slice(0, -1))

 if (!timeMap[unit]) return reply(`❌ Gunakan d (detik), m (menit), atau j (jam).\nContoh: *10m* untuk 10 menit`)
 if (isNaN(jumlah)) return reply(`❌ Jumlah waktunya tidak valid.`)
 if (!pesan) return reply('❌ Apa yang harus diingatkan?')

 let millis = jumlah * timeMap[unit]
 let sekarang = Date.now()
 let targetWaktu = sekarang + millis

 let db = {}
 if (fs.existsSync(reminderPath)) {
 db = JSON.parse(fs.readFileSync(reminderPath))
 }

 if (!db[sender]) db[sender] = []
 db[sender].push({ waktu: targetWaktu, pesan })

 fs.writeFileSync(reminderPath, JSON.stringify(db, null, 2))
 reply(`✅ Oke, akan kuingatkan dalam ${jumlah}${unit == 'd' ? ' detik' : unit == 'm' ? ' menit' : ' jam'} tentang: *${pesan}*`)
}
break





 case 'igdl': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    if (!text) return reply(`✳️ Masukkan link Instagram!\nContoh: ${prefix + command} https://www.instagram.com/reel/xxxx`);

    try {
        const api = `https://api.nekorinn.my.id/downloader/instagram?url=${encodeURIComponent(text)}`;
        const { data } = await axios.get(api);

        if (!data.status) return reply('❌ Gagal mengunduh media dari Instagram!');

        const res = data.result;
        const meta = res.metadata;
        const media = res.downloadUrl?.[0];
        if (!media) return reply('❌ Tidak ditemukan media untuk diunduh.');

        let caption = `📸 *@${meta.username}*\n`;
        caption += `❤️ ${meta.like} | 💬 ${meta.comment}\n\n`;
        caption += `📝 ${meta.caption || 'Tanpa caption'}`;

        await mell.sendMessage(m.chat, {
            video: { url: media },
            caption: caption,
            mimetype: 'video/mp4'
        }, { quoted: m });

        db.data.users[m.sender].limit -= 1;
    } catch (e) {
        console.log('[IGDL ERROR]', e.response?.data || e.message);
        reply('❌ Terjadi kesalahan saat mengunduh media!');
    }
    break;
}


case 'saveinsta':
case 'igdl1': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!q) return reply(`✳️ Masukkan URL Instagram!\n\nContoh: ${prefix + command} https://www.instagram.com/reel/...`);

  try {
    const api = `https://api.nekorinn.my.id/downloader/saveinsta?url=${encodeURIComponent(q)}`;
    const { data } = await axios.get(api);

    if (!data.status || (!data.result?.video?.length && !data.result?.image?.length))
      return reply('❌ Tidak ada media ditemukan!');

    // Kirim gambar jika ada
    if (data.result.image && data.result.image.length > 0) {
      for (let img of data.result.image) {
        await mell.sendMessage(m.chat, { image: { url: img }, caption: '✅ Berhasil mengunduh gambar dari Instagram.' }, { quoted: m });
      }
    }

    // Kirim video jika ada
    if (data.result.video && data.result.video.length > 0) {
      for (let vid of data.result.video) {
        await mell.sendMessage(m.chat, { video: { url: vid }, caption: '✅ Berhasil mengunduh video dari Instagram.' }, { quoted: m });
      }
    }

    db.data.users[m.sender].limit -= 1;
  } catch (e) {
    console.error(e);
    reply('❌ Terjadi kesalahan saat mengunduh media Instagram!');
  }
  break;
}

case 'tt': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  if (!text) return reply('❌ Masukkan link TikTok!\nContoh: .tt https://vt.tiktok.com/abc123')

  try {
    const { data: json } = await axios.get(`https://api.asagiofficial.idnet.my.id/download/tiktok-v2?url=${encodeURIComponent(text)}`)

    if (!json.status || !json.result?.data?.play) {
      console.log(json)
      return reply('❌ Video tidak ditemukan.')
    }

    const videoUrl = json.result.data.play
    const { data: videoBuffer } = await axios.get(videoUrl, {
      responseType: 'arraybuffer',
      headers: {
        'User-Agent': 'Mozilla/5.0',
        'Referer': 'https://www.tiktok.com/'
      }
    })

    await mell.sendMessage(m.chat, {
      video: videoBuffer,
      mimetype: 'video/mp4',
      caption: '✅ Berikut video TikTok-nya.'
    }, { quoted: m })

  } catch (e) {
    console.error(e)
    reply('❌ Terjadi kesalahan saat ambil/kirim video.')
  }

  db.data.users[m.sender].limit -= 1
}
break


case 'test': {
 // --- Panggil semua modul yang dibutuhkan ---
 const axios = require("axios");
 const { URL } = require("url");
 const path = require("path");

 try {
 const url = args[0];
 if (!url) {
 return reply(`❓ Perintah tidak lengkap. Silakan masukkan URL yang ingin diunduh.

*Contoh Penggunaan:*
.dl https://www.tiktok.com/...

✨ *Layanan yang Didukung:* ✨

- 🎵 TikTok (Video & Slideshow Foto)
- 📸 Instagram (Foto & Video)
- 📘 Facebook
- 🐦 Twitter / X
- 📌 Pinterest
- ☁️ SoundCloud
- 🔥 MediaFire
- 📦 Terabox
- 🎥 YouTube (Video & Audio)

*Untuk YouTube, gunakan format:*
 • `.dl <url>` *(untuk video, default)*
 • `.dl <url> mp3` *(untuk audio)*

...dan link download langsung lainnya!`);
 }
 
 const botName = "Ambatubas";

 // --- FUNGSI HELPER
 function formatDuration(seconds) {
 if (isNaN(seconds) || seconds < 0) return "N/A";
 // Nama variabel 'minutes' dan 'secs' ditambahkan
 const minutes = Math.floor(seconds / 60);
 const secs = Math.floor(seconds % 60);
 return `${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
 }

 // --- RUTE UTAMA BERDASARKAN URL ---

 // YouTube (Video & Audio)
 if (url.includes("youtube.com") || url.includes("youtu.be")) {
 const format = args[1]?.toLowerCase() || 'video';
 if (format === 'mp3' || format === 'audio') {
 await reply("⏳ Mengambil audio (MP3) dari YouTube...");
 const apiUrl = `https://zenz.biz.id/downloader/ytmp3?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 if (!apiResponse.status || !apiResponse.download_url) throw new reply("API ytmp3 Zenz tidak memberikan hasil yang valid.");
 const { title, author, lengthSeconds, views, thumbnail, download_url } = apiResponse;
 const caption = `╭─── 「 YOUTUBE AUDIO 」\n│\n├─ 🎵 *Judul:* ${title}\n├─ 👤 *Channel:* ${author}\n├─ ⏱️ *Durasi:* ${formatDuration(lengthSeconds)}\n├─ ▶️ *Dilihat:* ${views.toLocaleString('id-ID')}\n│\n╰─── 「 ${botName} 」`;
 await sock.sendMessage(m.chat, { image: { url: thumbnail }, caption: caption }, { quoted: m });
 await sock.sendMessage(m.chat, { audio: { url: download_url }, mimetype: 'audio/mpeg', fileName: `${title}.mp3` }, { quoted: m });
 } else {
 await reply("⏳ Mengambil video (MP4) dari YouTube...");
 const apiUrl = `https://zenz.biz.id/downloader/ytmp4?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 if (!apiResponse.status || !apiResponse.download_url) throw new Error("API ytmp4 Zenz tidak memberikan hasil yang valid.");
 const { title, author, lengthSeconds, views, thumbnail, download_url } = apiResponse;
 const caption = `╭─── 「 YOUTUBE VIDEO 」\n│\n├─ 🎬 *Judul:* ${title}\n├─ 👤 *Channel:* ${author}\n├─ ⏱️ *Durasi:* ${formatDuration(lengthSeconds)}\n├─ ▶️ *Dilihat:* ${views.toLocaleString('id-ID')}\n│\n╰─── 「 ${botName} 」`;
 await mell.sendMessage(m.chat, { 
 video: { url: download_url }, 
 caption: caption, 
 mimetype: 'video/mp4',
 jpegThumbnail: (await axios.get(thumbnail, { responseType: 'arraybuffer' })).data
 }, { quoted: m });
 }
 
 // TikTok
 } else if (url.includes("tiktok.com")) {
 await reply("⏳ Mengambil data video TikTok...");
 const apiUrl = `https://zenz.biz.id/downloader/tiktok?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const videoData = apiResponse?.result?.data;
 if (!apiResponse.status || !videoData) throw new Error("API TikTok Zenz tidak memberikan data video yang valid.");
 if (!videoData.play && (!videoData.images || videoData.images.length === 0)) throw new Error("Tidak ada media video atau gambar yang ditemukan.");
 if (videoData.images && videoData.images.length > 0) {
 const { title, author, music_info, images, music } = videoData;
 const caption = `╭─── 「 TIKTOK SLIDESHOW 」\n│\n├─ 💬 *Caption:* ${title}\n├─ 👤 *Uploader:* ${author?.nickname || 'N/A'}\n├─ 🎵 *Sound:* ${music_info?.title || 'Original Sound'}\n│\n╰─── 「 ${botName} 」`;
 await reply(caption);
 for (const imageUrl of images) {
 await sock.sendMessage(m.chat, { image: { url: imageUrl } }, { quoted: m });
 await new Promise(resolve => setTimeout(resolve, 1000));
 }
 if (music) {
 await reply(`🎵 Mengirim sound dari TikTok...`);
 await mell.sendMessage(m.chat, { audio: { url: music }, mimetype: 'audio/mpeg' }, { quoted: m });
 }
 } else {
 const { title, play: videoUrl, author, music_info, digg_count, play_count } = videoData;
 const caption = `╭─── 「 TIKTOK VIDEO 」\n│\n├─ 💬 *Caption:* ${title}\n├─ 👤 *Uploader:* ${author?.nickname || 'N/A'}\n├─ ❤️ *Likes:* ${digg_count?.toLocaleString('id-ID') || 0}\n├─ ▶️ *Dilihat:* ${play_count?.toLocaleString('id-ID') || 0}\n│\n╰─── 「 ${botName} 」`;
 await sock.sendMessage(m.chat, { video: { url: videoUrl }, caption: caption }, { quoted: m });
 }

 // Instagram
 } else if (url.includes("instagram.com")) {
 await reply("⏳ Mengambil media Instagram...");
 const apiUrl = `https://zenz.biz.id/downloader/instagram?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const result = apiResponse.result;
 if (!apiResponse.status || !result) throw new reply("API Instagram Zenz tidak memberikan hasil yang valid.");
 const { name: postCaption, username, images, videos } = result;
 const mediaUrls = [...(images || []), ...(videos || [])];
 if (mediaUrls.length === 0) throw new Error("Tidak ada media yang ditemukan di postingan Instagram.");
 const caption = `╭─── 「 INSTAGRAM DOWNLOAD 」\n│\n├─ 💬 *Caption:* ${postCaption || 'Tanpa teks'}\n├─ 👤 *Username:* @${username || 'N/A'}\n│\n╰─── 「 ${botName} 」`;
 let isFirstMedia = true;
 for (const mediaUrl of mediaUrls) {
 const isVideo = (new URL(mediaUrl).pathname).endsWith('.mp4');
 await mell.sendMessage(m.chat, { [isVideo ? 'video' : 'image']: { url: mediaUrl }, caption: isFirstMedia ? caption : '' }, { quoted: m });
 isFirstMedia = false;
 }
 
 // Facebook
 } else if (url.includes("facebook.com") || url.includes("fb.watch")) {
 await reply("⏳ Mengambil video Facebook...");
 const apiUrl = `https://zenz.biz.id/downloader/facebook?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 if (!apiResponse.status || !apiResponse.videos) throw new Error("API Facebook Zenz tidak memberikan hasil yang valid.");
 const { title = "Video Facebook", videos } = apiResponse;
 const videoData = videos.hd || videos.sd;
 if (!videoData || !videoData.url) throw new reply ("Link download video tidak ditemukan.");
 const caption = `╭─── 「 FACEBOOK DOWNLOAD 」\n│\n├─ 🎬 *Judul:* ${title}\n├─ ✨ *Kualitas:* ${videos.hd ? 'HD' : 'SD'}\n├─ 📦 *Ukuran:* ${videoData.size}\n│\n╰─── 「 ${botName} 」`;
 await sock.sendMessage(m.chat, { video: { url: videoData.url }, caption: caption }, { quoted: m });
 
 // Twitter / X
 } else if (url.includes("twitter.com") || url.includes("x.com")) {
 await reply("⏳ Mengambil media dari Twitter/X...");
 const apiUrl = `https://zenz.biz.id/downloader/twitter?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const result = apiResponse.result;
 if (!apiResponse.status || !result?.media) throw new reply("API Twitter Zenz tidak memberikan hasil yang valid.");
 const { title: tweetText = 'Tanpa Teks', author } = result.tweet;
 const allMedia = [...result.media.photos, ...result.media.videos];
 if (allMedia.length === 0) throw new Error("Tidak ada media di tweet ini.");
 const caption = `╭─── 「 TWITTER DOWNLOAD 」\n│\n├─ 💬 *Tweet:* ${tweetText}\n├─ 👤 *Author:* @${author || 'N/A'}\n│\n╰─── 「 ${botName} 」`;
 let isFirst = true;
 for (const media of allMedia) {
 await mell.sendMessage(m.chat, { [media.type.startsWith('video') ? 'video' : 'image']: { url: media.url }, caption: isFirst ? caption : '' }, { quoted: m });
 isFirst = false;
 }
 
 // Pinterest
 } else if (url.includes("pinterest.com")) {
 await reply("⏳ Mengambil media Pinterest...");
 const apiUrl = `https://zenz.biz.id/downloader/pinterest?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const results = apiResponse.result;
 if (!apiResponse.status || !Array.isArray(results) || results.length === 0) throw new reply("API Pinterest Zenz tidak memberikan hasil yang valid.");
 const bestResult = results[0];
 const mediaType = bestResult.tag === 'video' ? 'video' : 'image';
 const caption = `╭─── 「 PINTEREST DOWNLOAD 」\n│\n├─ ✨ *Kualitas:* ${bestResult.quality || 'Terbaik'}\n├─ 🎞️ *Tipe:* ${mediaType.toUpperCase()}\n│\n╰─── 「 ${botName} 」`;
 await mell.sendMessage(m.chat, { [mediaType]: { url: bestResult.direct }, caption: caption }, { quoted: m });
 
 // SoundCloud
 } else if (url.includes("soundcloud.com")) {
 await reply("⏳ Mengambil audio SoundCloud...");
 const apiUrl = `https://zenz.biz.id/downloader/soundcloud?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 if (!apiResponse.status || !apiResponse.audio_url) throw new reply("API SoundCloud Zenz tidak memberikan hasil yang valid.");
 const { title = 'SoundCloud Audio', author = 'N/A', duration = 'N/A', thumbnail, audio_url } = apiResponse;
 const caption = `╭─── 「 SOUNDCLOUD DOWNLOAD 」\n│\n├─ 🎵 *Judul:* ${title}\n├─ 👤 *Artis:* ${author}\n├─ ⏱️ *Durasi:* ${duration}\n│\n╰─── 「 ${botName} 」`;
 await mell.sendMessage(m.chat, { image: { url: thumbnail }, caption: caption }, { quoted: m });
 await mell.sendMessage(m.chat, { audio: { url: audio_url }, mimetype: 'audio/mpeg', fileName: `${title}.mp3` }, { quoted: m });

 // MediaFire
 } else if (url.includes("mediafire.com")) {
 await reply("⏳ Mengambil file dari MediaFire...");
 const apiUrl = `https://zenz.biz.id/downloader/mediafire?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const result = apiResponse.result;
 if (!apiResponse.status || !result?.download) throw new reply("API MediaFire Zenz tidak memberikan hasil yang valid.");
 const { filename, size, created, mimetype, download: link } = result;
 const uploadDate = new Date(created || Date.now()).toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });
 const caption = `╭─── 「 MEDIAFIRE DOWNLOAD 」\n│\n├─ 📂 *Nama:* ${filename || 'file'}\n├─ 📦 *Ukuran:* ${size || 'N/A'}\n├─ 📅 *Diunggah:* ${uploadDate}\n├─ 📑 *Tipe:* ${mimetype || 'application/octet-stream'}\n│\n╰─── 「 ${botName} 」`;
 await mell.sendMessage(m.chat, { document: { url: link }, mimetype: mimetype, fileName: filename, caption: caption }, { quoted: m });
 
 // Terabox
 } else if (url.includes("terabox.com")) {
 await reply("⏳ Mengambil file dari Terabox...");
 const apiUrl = `https://zenz.biz.id/downloader/terabox?url=${encodeURIComponent(url)}`;
 const { data: apiResponse } = await axios.get(apiUrl, { headers: { 'User-Agent': 'Mozilla/5.0' } });
 const result = apiResponse.result;
 if (!apiResponse.status || !result?.direct_url) throw new Error("API Terabox Zenz tidak memberikan hasil yang valid.");
 const { filename = 'terabox_video.mp4', size, thumb, direct_url: link } = result;
 const sizeInMB = size ? (parseInt(size) / (1024 * 1024)).toFixed(2) + ' MB' : 'N/A';
 const caption = `╭─── 「 TERABOX DOWNLOAD 」\n│\n├─ 📂 *Judul:* ${filename}\n├─ 📦 *Ukuran:* ${sizeInMB}\n│\n╰─── 「 ${botName} 」`;
 await sock.sendMessage(m.chat, { image: { url: thumb }, caption: caption }, { quoted: m });
 await sock.sendMessage(m.chat, { video: { url: link }, mimetype: 'video/mp4', fileName: filename }, { quoted: m });
 
 } else {
 // Fallback untuk link lain
 await reply("⏳ Link tidak dikenali, mencoba mengunduh sebagai file generik...");
 const { data: fileBuffer, headers } = await axios.get(url, { responseType: 'arraybuffer', headers: { 'User-Agent': 'Mozilla/5.0' } });
 const mimeType = headers['content-type'] || 'application/octet-stream';
 const fileName = path.basename(new URL(url).pathname) || `downloaded_file`;
 const caption = `╭─── 「 FILE DOWNLOAD 」\n│\n├─ 📂 *Nama File:* ${fileName}\n├─ 📑 *Tipe:* ${mimeType}\n│\n╰─── 「 Direct Download 」`;
 await mell.sendMessage(m.chat, { document: fileBuffer, mimetype: mimeType, fileName: fileName, caption: caption }, { quoted: m });
 }

 } catch (error) {
 console.error("Error pada command DL:", error);
 reply(`❌ Gagal memproses permintaan.\n\n*Alasan:* ${error.message}`);
 }
}
break;

case 'cuaca': {
  if (!text) return reply('🌤️ Masukkan nama kota!\n\nContoh: .cuaca Bandung')

  try {
    const kota = encodeURIComponent(text)
    const res = await fetch(`https://wttr.in/${kota}?format=j1`)
    const data = await res.json()

    if (!data || !data.current_condition || !data.weather) {
      return reply('❌ Tidak dapat mengambil data cuaca. Coba lagi nanti.')
    }

    const kondisi = data.current_condition[0]
    const cuacaHariIni = data.weather[0]

    const suhu = kondisi.temp_C
    const deskripsi = kondisi.weatherDesc[0].value
    const kelembapan = kondisi.humidity
    const angin = `${kondisi.windspeedKmph} km/h ${kondisi.winddir16Point}`
    const visibility = kondisi.visibility
    const uvIndex = kondisi.uvIndex
    const tanggal = cuacaHariIni.date
    const max = cuacaHariIni.maxtempC
    const min = cuacaHariIni.mintempC

    let teks = `🌤️ *Cuaca di ${text}*\n\n`
    teks += `🗓️ Tanggal: ${tanggal}\n`
    teks += `🌡️ Suhu Sekarang: *${suhu}°C* (${deskripsi})\n`
    teks += `🌡️ Suhu Max: ${max}°C | Min: ${min}°C\n`
    teks += `💧 Kelembapan: ${kelembapan}%\n`
    teks += `💨 Angin: ${angin}\n`
    teks += `👀 Jarak Pandang: ${visibility} km\n`
    teks += `🔆 UV Index: ${uvIndex}\n`

    reply(teks)

  } catch (err) {
    console.log(err)
    reply('⚠️ Terjadi kesalahan saat mengambil data cuaca.')
  }
}
break



case 'editcase': {
  if (!isCreator) return reply(mess.Owner)
  const fs = require("fs")
  const path = require("path")

  const input = text.split("|")
  if (input.length < 2) return reply(`Format salah!\n\nContoh:\n${prefix}editcase namaCase|kodeBaru`)

  const caseName = input[0].trim()
  const newCode = input.slice(1).join("|").trim()
  const caseFile = path.join(__dirname, "dikz.js")//jangan lupa ganti ini nya

  if (!fs.existsSync(caseFile)) return reply("❌ File case.js tidak ditemukan!")

  let data = fs.readFileSync(caseFile, "utf-8")
  const regex = new RegExp(`case ['"\`]${caseName}['"\`]:\\s*{([\\s\\S]*?)break;`, "m")

  const match = data.match(regex)
  if (!match) return reply(`❌ Case '${caseName}' tidak ditemukan.`)

  const updated = data.replace(regex, `case '${caseName}': {\n${newCode}\n    break;`)
  fs.writeFileSync(caseFile, updated)

  reply(`✅ Case '${caseName}' berhasil diupdate!`)
  break
}


case 'gdrive': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (!text) return reply('❌ Masukkan link Google Drive!\nContoh: .gdrive https://drive.google.com/file/d/...')

  try {
    const { data } = await axios.get(`https://api.asagiofficial.idnet.my.id/download/gdrive?url=${encodeURIComponent(text)}`)
    console.log('📦 GDRIVE API RESPONSE:', data) // LOG RESPONSE

    if (!data.status || !data.result || !data.result.downloadUrl) {
      return reply(`❌ Gagal mendapatkan file.\n\n📄 *Status:* ${data.status}\n📝 *Pesan:* ${data.message || 'Unknown error'}`)
    }

    let { fileName, mimeType, downloadUrl, size } = data.result

    await mell.sendMessage(m.chat, {
      document: { url: downloadUrl },
      fileName: fileName || 'file',
      mimetype: mimeType || 'application/octet-stream',
      caption: `✅ *Google Drive Downloader*\n\n📄 Nama: ${fileName}\n📦 Ukuran: ${size}\n📁 Tipe: ${mimeType}`
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (err) {
    console.error('❌ ERROR GDRIVE:', err)
    reply('❌ Terjadi kesalahan saat mengambil file dari Google Drive.')
  }

  break
}

 case 'mediafire':
case 'mf': {
    try {
        const axios = require('axios');
        const cheerio = require('cheerio');
        const mime = require('mime-types');

        // Simple reply without m.reply
        if (!text) return reply('Contoh penggunaan:\n.mf https://www.mediafire.com/file/abc123/file.zip/file');

        if (!text.includes('mediafire.com')) {
            return reply('Link harus dari MediaFire!\nContoh: .mf https://www.mediafire.com/file/abc123/file.zip/file');
        }

        await mell.sendMessage(m.chat, { react: { text: "⏱️",key: m.key,}}) 

        const { data } = await axios.get('https://api.nekorinn.my.id/tools/rynn-stuff-v2', {
            params: {
                method: 'GET',
                url: text.trim(),
                accessKey: '3ebcf782818cfa0b7265086f112ae25c0954afec762aa05a2eac66580c7cb353'
            },
            timeout: 10000
        });

        const $ = cheerio.load(data.result.response);
        const filename = $('.dl-btn-label').attr('title') || 'unknown';
        const mimetype = mime.lookup(filename.split('.').pop()) || 'application/octet-stream';
        const filesize = $('div.dl-info ul.details li:nth-child(1) span').text().trim() || 'Unknown';
        const downloadUrl = Buffer.from($('a#downloadButton').attr('data-scrambled-url'), 'base64').toString();

        await mell.sendMessage(m.chat, {
            document: { url: downloadUrl },
            fileName: filename,
            mimetype: mimetype,
            caption: `*MediaFire Download*\nNama: ${filename}\nUkuran: ${filesize}\nTipe: ${mimetype}`
        }, { quoted: m });

        await mell.sendMessage(m.chat, { react: { text: "✅",key: m.key,}}) 

    } catch (e) {
        console.error(e);
        reply('❌ Gagal: ' + (e.message.includes('timeout') ? 'Timeout' : 'Link tidak valid'));
    }
}
  break

case 'pin':
case 'pinterest': {
 if (!text) return m.reply('🔍 Masukkan kata kunci gambar.\nContoh: *.pin anime*')

 try {
 const res = await fetch(`https://api.vreden.my.id/api/pinterest?query=${encodeURIComponent(text)}`)
 if (!res.ok) throw new Error('API Error')
 const data = await res.json()

 if (!data || !data.result || data.result.length === 0) {
 return m.reply('❌ Tidak ditemukan gambar dengan kata kunci tersebut.')
 }

 // Ambil 10 gambar acak
 let hasil = data.result.sort(() => 0.5 - Math.random()).slice(0, 1)

 // Format untuk kirim banyak gambar (image message array)
 const mediaMessages = await Promise.all(hasil.map(async (url) => {
 return {
 image: { url },
 caption: `🔎 Hasil untuk: *${text}*`
 }
 }))

 // Kirim semua gambar sekaligus
 for (const media of mediaMessages) {
 await mell.sendMessage(m.chat, media, { quoted: m })
 }

 } catch (err) {
 console.error(err)
 m.reply('⚠️ Terjadi kesalahan saat mencari gambar. Coba lagi nanti.')
 }
}
break;

case 'setwelcome':
 if (!isGroup) return reply(mess.group)
 if (!isAdmins && !isBotAdmins) return reply(mess.admin)
 if (!q) return reply(`Kirim teks welcome-nya!\n\nTag yang bisa dipakai:\n@user = mention\n@group = nama grup\n@desc = deskripsi grup`)

 const welcomeDB = JSON.parse(fs.readFileSync('./welcome.json'))
 welcomeDB[m.chat] = q
 fs.writeFileSync('./welcome.json', JSON.stringify(welcomeDB, null, 2))
 reply('✅ Teks welcome berhasil disimpan!')
 break

case 'left': {
 if (!isGroup) return reply(mess.group)
 if (!isAdmins && !isCreator) return reply(mess.admin)

 if (!text) return reply(`Ketik: ${prefix + command} on / off`)
 leftDB[m.chat] = leftDB[m.chat] || { status: false, text: '👋 @user telah keluar dari @group.' }

 if (args[0] === 'on') {
 leftDB[m.chat].status = true
 reply('✅ Fitur left *diaktifkan*.')
 } else if (args[0] === 'off') {
 leftDB[m.chat].status = false
 reply('✅ Fitur left *dimatikan*.')
 } else {
 return reply(`Ketik: ${prefix + command} on / off`)
 }

 fs.writeFileSync('./left.json', JSON.stringify(leftDB, null, 2))
}
break

case 'setleft': {
 if (!isGroup) return reply(mess.group)
 if (!isAdmins && !isCreator) return reply(mess.admin)
 if (!text) return reply(`Ketik: ${prefix + command} <teks>\n\nGunakan:\n@user - Tag member keluar\n@group - Nama grup\n@desc - Deskripsi grup`)

 leftDB[m.chat] = leftDB[m.chat] || { status: false }
 leftDB[m.chat].text = text

 let groupName = '', groupDesc = ''
 try {
 const metadata = await mell.groupMetadata(m.chat)
 groupName = metadata.subject || ''
 groupDesc = metadata.desc || ''
 } catch {}

 const preview = text
 .replace(/@user/gi, '@' + m.sender.split('@')[0])
 .replace(/@group/gi, groupName)
 .replace(/@desc/gi, groupDesc)

 reply(`✅ Pesan left berhasil disimpan!\n\nContoh hasil:\n${preview}`)

 fs.writeFileSync('./left.json', JSON.stringify(leftDB, null, 2))
}
break
case 'addcase': {
    if (!isCreator) return reply(`*Khusus Owner!*`)
    if (!text) return reply('*Mana Case Nya?*');
    const fs = require('fs');
// Nama file yang akan dimodifikasi
const namaFile = './dikz.js';

// Kode case baru yang ingin Anda tambahkan
const caseBaru = `${text}`;

// Baca isi file
fs.readFile(namaFile, 'utf8', (err, data) => {
    if (err) {
        console.error('*Terjadi Kesalahan Saat Membaca File❌*:', err);
        return;
    }

    // Cari posisi awal dari kumpulan case 'gimage'
    const posisiAwalGimage = data.indexOf("case 'addcase':");

    if (posisiAwalGimage !== -1) {
        // Tambahkan case baru tepat di atas case 'gimage'
        const kodeBaruLengkap = data.slice(0, posisiAwalGimage) + '\n' + caseBaru + '\n' + data.slice(posisiAwalGimage);

        // Tulis kembali file dengan case baru
        fs.writeFile(namaFile, kodeBaruLengkap, 'utf8', (err) => {
            if (err) {
                reply('*Terjadi Kesalahan Saat Menulis File*:', err);
            } else {
                reply('*Case Baru Berhasil Ditambahkan Diatas Case Gimage✅*');
            }
        });
    } else {
        reply('*Tidak Dapat Menemukan Case Gimage Dalam File❌*');
    }
});

}
break;
			
	case "getsc": {
if (m.sender.split("@")[0] !== global.owner && m.sender !== botNumber) return reply(mess.Owner)
let dir = await fs.readdirSync("./database/sampah")
if (dir.length >= 2) {
let res = dir.filter(e => e !== "A")
for (let i of res) {
await fs.unlinkSync(`./library/database/sampah/${i}`)
}}
await reply("Memproses backup script bot")
var name = `diki❤️siti`
const ls = (await execSync("ls"))
.toString()
.split("\n")
.filter(
(pe) =>
pe != "node_modules" &&
pe != "session" &&
pe != "package-lock.json" &&
pe != "yarn.lock" &&
pe != ""
)
const anu = await execSync(`zip -r ${name}.zip ${ls.join(" ")}`)
await mell.sendMessage(m.sender, {document: await fs.readFileSync(`./${name}.zip`), fileName: `${name}.zip`, mimetype: "application/zip"}, {quoted: m})
await execSync(`rm -rf ${name}.zip`)
if (m.chat !== m.sender) return reply("Script bot berhasil dikirim ke private chat")
}
break

case 'chat': {
  if (m.isGroup) return reply('❌ Fitur ini hanya bisa digunakan di *private chat*!')
  if (!isCreator && !isPremium) return reply("srry bro mending sadar diri dari pada melarikan diri hehehe\nbeli prem dulu kawan bru bisa dipake")
  if (!text.includes('|')) return reply(`Contoh:\n.chatwa 6281234567890|halo bro, apa kabar?`)

  let [nomor, pesan] = text.split('|')
  if (!nomor || !pesan) return reply('Format salah!\nGunakan: .chatwa nomor|pesan')

  let nomorTarget = nomor.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

  try {
    await mell.sendMessage(nomorTarget, { text: pesan })
    reply(`✅ Pesan berhasil dikirim ke ${nomor}`)
  } catch (err) {
    console.log(err)
    reply('❌ Gagal mengirim pesan. Pastikan nomor aktif dan bot tidak diblokir.')
  }
}
break

case 'lihatcase': {
  const fs = require('fs');
  const path = './dikz.js'; // Ganti jika nama file utama kamu berbeda

  if (!fs.existsSync(path)) return reply('❌ File utama tidak ditemukan!');

  const source = fs.readFileSync(path, 'utf-8');
  const regex = /case\s+['"](.+?)['"]\s*:/g;

  let result = [];
  let match;

  while ((match = regex.exec(source)) !== null) {
    result.push(match[1]);
  }

  if (result.length === 0) return reply('❌ Tidak ditemukan case apapun.');

  let listCase = `*📦 DAFTAR CASE TERDETEKSI*\n\n`;
  listCase += `📁 Total: *${result.length} case*\n`;
  listCase += `📌 Prefix: *${prefix}*\n`;
  listCase += `━━━━━━━━━━━━━━━━━━━\n`;

  result.forEach((c, i) => {
    listCase += `🔹 ${i + 1}. ${prefix}${c}\n`;
  });

  reply(listCase);
}
break;

case 'creategc': {
  if (!isCreator) return reply(mess.Owner);
  if (!text.includes('|')) return reply('📦 Format salah!\nContoh: .creategc Nama Grup Baru|628xxxxxx1,628xxxxxx2');

  const [nama, anggotas] = text.split('|');
  if (!nama || !anggotas) return reply('❌ Nama grup atau daftar anggota tidak boleh kosong.');

  const anggotaArray = anggotas
    .split(',')
    .map(v => v.replace(/[^0-9]/g, '') + '@s.whatsapp.net')
    .filter(v => v.endsWith('@s.whatsapp.net'));

  try {
    const { id } = await mell.groupCreate(nama.trim(), anggotaArray);
    reply(`✅ Grup *${nama.trim()}* berhasil dibuat!\n📍ID: ${id}`);
  } catch (e) {
    console.error('[CREATEGC ERROR]', e);
    reply('❌ Gagal membuat grup. Periksa nomor yang dimasukkan & pastikan bot tidak dibatasi.');
  }
}
break;
////////////////////////BATAS FITUR OWNER\\\\\\\\\\\\\\\\\		

case 'ewepaksa': {
 if (!text) return reply(`Contoh:\n.ewepaksa 628xxxxx atau @tag`);

 const target = text.replace(/[^0-9]/g, '') || "sayang";

 const teks = [
 `😈 *${target.toUpperCase()}... kamu pikir bisa terus goda aku tanpa konsekuensi?*`,
 `💋 *malam ini... aku kunci pintu... kamu gak akan kemana-mana...*`,
 `👀 *mata kita ketemu... kamu senyum... aku langsung tarik kamu ke pelukanku...*`,
 `😫 *tubuhmu nempel di dada aku... napasmu makin berat... aku bisa ngerasain detaknya...*`,
 `🫦 *kulepas hoodie kamu pelan-pelan... dan kamu cuma diem... pasrah...*`,
 `💦 *“aku nggak bisa... tapi aku pengen...” katamu pelan... tanganku mulai menjelajah...*`,
 `🛏️ *aku baringin kamu, dan pelan-pelan mulai nyentuh tiap jengkal kulitmu...*`,
 `🔥 *bibirku turun ke lehermu... dan kamu nggak bisa nahan... tanganmu narik bajuku...*`,
 `💥 *kita nyatu... kamu gak bilang apa-apa lagi... kamu cuma mendesah... pelan... dalam...*`,
 `😵‍💫 *kamu bilang jangan berhenti... dan aku pun makin dalam... makin dekat...*`,
 `💞 *malam ini milik kita, ${target}... kamu milikku... sepenuhnya...*`,
 `🫂 *dan saat semuanya selesai... aku peluk kamu dari belakang, cium ubun-ubunmu, dan bilang: “makasih... udah jadi punyaku malam ini.”*`
 ];

 let msg = await mell.sendMessage(m.chat, { text: teks[0] }, { quoted: m });

 for (let i = 1; i < teks.length; i++) {
 await new Promise(r => setTimeout(r, 5000)); 
 await mell.sendMessage(m.chat, { text: teks[i], edit: msg.key });
 }
}
break;



case 'me': {
  let userLimit = cekLimit(sender)
  let userBalance = cekBalance(sender)
  let statusUser = isCreator ? 'Owner 👑' : (isPremium ? 'Premium ★' : 'Gratis ☆')
  const user = db.data.users[sender]
  const userExp = cekExp(sender)
  const userLevel = user.level || 1

  const me = `
┌───「 *INFO PENGGUNA* 」
│ 👤 Nama: *${pushname}*
│ 📱 Nomor: ${sender.split('@')[0]}
│ 🏷️ Status: ${statusUser}
│ 💎 Limit: ${userLimit === Infinity ? 'Unlimited 🔥' : userLimit}
│ 💵 Balance: ${userBalance}
│ 📈 EXP: ${userExp}
│ ⭐ Level: ${userLevel}
└────
`.trim()

  mell.sendMessage(m.chat, {
    image: { url: ppuser },
    caption: me
  }, { quoted: m })

  break
}

case 'getpp': {
  if (!m.quoted) return m.reply(`❌ Balas/chat target yang ingin diambil foto profilnya!\nContoh: .getpp (dengan reply)`)

  try {
    const targetJid = m.quoted.sender // Ambil JID orang yang dibalas
    let ppUrl

    try {
      // Ambil URL foto profil
      ppUrl = await mell.profilePictureUrl(targetJid, 'image')
    } catch {
      ppUrl = 'https://telegra.ph/file/6880771a42bad09dd6087.jpg' // Foto default kalau tidak ada PP
    }

    await mell.sendMessage(m.chat, {
      image: { url: ppUrl },
      caption: `📸 Foto Profil @${targetJid.split('@')[0]}`,
      mentions: [targetJid]
    }, { quoted: m })

  } catch (err) {
    console.error('ERROR getpp:', err)
    m.reply('❌ Gagal mengambil foto profil!')
  }
}
break;




case 'totalfitur': {
 let fs = require('fs');
 let filePath = './dikz.js';

 try {
 let fileContent = fs.readFileSync(filePath, 'utf8');
 let matchCases = fileContent.match(/case\s+['"](.*?)['"]:|case\s+['"](.*?)['"]/g);
 let totalCases = matchCases ? matchCases.length : 0;

 reply(`✅ Total fitur saat ini: *${totalCases}* fitur`);
 } catch (err) {
 console.error(err);
 reply('❌ Gagal membaca total fitur!');
 }
}
break
case 'rules': {
  reply(`📛 *PERATURAN PENGGUNAAN BOT*

1. ❌ Jangan spam command.
2. ❌ Jangan telepon/VC bot.
3. ❌ Jangan kirim konten SARA/pornografi.
4. ❌ Jangan eksploitasi bug/error bot.
5. ❌ Jangan menyebarkan script bot tanpa izin owner.
6. ❌ Jangan nyepam fitur download (akan auto banned).
7. ❌ Jangan ganti nomor dan tetap berharap data lama.
8. ❌ Jangan gunakan bot untuk tindakan ilegal.
9. ❌ PALING PENTING JANGAN PAKE BOT DI PRIVAT KECUALI MAIN WEREWOLF boleh

⚠️ *Sanksi:*
- Block otomatis
- Banned permanen
- Data di-reset

Dengan menggunakan bot ini, kamu setuju untuk mematuhi semua peraturan di atas. Jika melanggar, resiko ditanggung sendiri!

📮 Jika menemukan bug atau butuh bantuan, hubungi owner dengan command:
${prefix}owner
  `)
  break
}



case "reactch": case "rch": {
 if (!isPremium) return reply('Khusus Owner');
 if (!text) return reply("Gini Cok Caranya\n\ncontoh: .reactch linkpesan 😂");
 if (!args[0] || !args[1]) return reply("Wrong Format");
 if (!args[0].includes("https://whatsapp.com/channel/")) return reply("Link tautan tidak valid");

 let result = args[0].split('/')[4];
 let serverId = args[0].split('/')[5];
 let res = await mell.newsletterMetadata("invite", result);

 function convertToStyledFont(text) {
 const base = {
 '-': '➖', a: '🅐', b: '🅑', c: '🅒', d: '🅓', e: '🅔',
 f: '🅕', g: '🅖', h: '🅗', i: '🅘', j: '🅙',
 k: '🅚', l: '🅛', m: '🅜', n: '🅝', o: '🅞',
 p: '🅟', q: '🅠', r: '🅡', s: '🅢', t: '🅣',
 u: '🅤', v: '🅥', w: '🅦', x: '🅧', y: '🅨', z: '🅩',
 A: '🅐', B: '🅑', C: '🅒', D: '🅓', E: '🅔',
 F: '🅕', G: '🅖', H: '🅗', I: '🅘', J: '🅙',
 K: '🅚', L: '🅛', M: '🅜', N: '🅝', O: '🅞',
 P: '🅟', Q: '🅠', R: '🅡', S: '🅢', T: '🅣',
 U: '🅤', V: '🅥', W: '🅦', X: '🅧', Y: '🅨', Z: '🅩'
 };
 return text.split('').map(char => base[char] || char).join('');
 }

 let reaction = convertToStyledFont(args.slice(1).join(' '));
 await mell.newsletterReactMessage(res.id, serverId, reaction);
 reply(`Berhasil mengirim reaction "${reaction}" ke dalam channel ${res.name}`);
  db.data.users[m.sender].limit -= 1
}
break;

case 'delca': {
 if (!isCreator) return reply(mess.Owner);

 let caseName = text.trim();
 if (!caseName) return reply('❌ Harap masukkan nama case yang ingin dihapus!');

 let filePath = './dikz.js';
 let fs = require('fs');

 try {
 let fileContent = fs.readFileSync(filePath, 'utf8');

 let caseRegex = new RegExp(`case '${caseName}': {([\\s\\S]*?)}\\s*break;`, 'g');

 if (!caseRegex.test(fileContent)) return reply('❌ Case tidak ditemukan!');

 let newContent = fileContent.replace(caseRegex, '');

 fs.writeFileSync(filePath, newContent, 'utf8');

 reply(`✅ Perintah *${caseName}* berhasil dihapus!`);
 } catch (err) {
 console.error(err);
 reply('❌ Gagal menghapus perintah!');
 }
}
break

case 'addlimit': {
  if (!isakses) return reply(mess.akses);
  if (!text) return reply(`Contoh: ${prefix + command} 62xx 1000`);
  let trgt = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
  addLimit(trgt, parseInt(args[1]));
  reply(`*✅ SUKSES ADD LIMIT*\n👤 Nomor: ${args[0]}\n📦 Limit: ${args[1]}`);
}
break;
    
case 'minlimit': {
  if (!isakses) return reply(mess.akses);
  if (!text) return reply(`Contoh: ${prefix + command} 62xx 1000`);
  let target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
  if (cekLimit(target) < parseInt(args[1]) && cekLimit(target) !== 0) {
    return reply(`Pengurangan sangat berlebihan!`);
  }
  minLimit(target, parseInt(args[1]));
  reply(`*✅ SUKSES MIN LIMIT*\n👤 Nomor: ${args[0]}\n📦 Limit: ${args[1]}`);
}
break;
    
case 'limitreset':
    case 'resetlimit': {
      if (!isCreator) return reply(mess.Owner);
      try {
        const resetLimit = (newLimit) => {
          Object.keys(db.data.users).forEach(user => {
            db.data.users[user].limit = newLimit;
          });
          reply("Limit pengguna direset ke " + limit.free)
        };
        resetLimit(limit.free);
      } catch (err) {
        reply('Terjadi Kesalahan')
      }
    }
    break
    
case 'addbalance': {
      if (!isakses) return reply(mess.akses);
      if (!text) return reply(`Contoh: ${prefix+command} 62xx 1000`);
      let trgt = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      addBalance(trgt, parseInt(args[1]));
      reply(`*SUKSES ADD BALANCE*\nNomor: ${args[0]}\nLimit: Rp. ${toRupiah(args[1])}`);
    }
    break
    
case 'minbalance': {
      if (!isakses) return reply(mess.akses);
      if (!text) return reply(`Contoh: ${prefix+command} 628xx 1000`);
      let target = m.mentionedJid[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : args[0].replace(/[^0-9]/g, '') + '@s.whatsapp.net';
      if (cekBalance(target) < parseInt(args[1]) && cekBalance(target) !== 0) {
        return reply(`Pengurangan sangat berlebihan!`);
      }
      minLimit(target, parseInt(args[1]));
      reply(`*SUKSES MIN BALANCE*\nNomor: ${args[0]}\nLimit: Rp. ${toRupiah(parseInt(args[1]))}`);
    }
    break
    
case 'balancereset':
    case 'resetbalance': {
      if (!isCreator) return reply(mess.Owner);
      try {
        const resetBalance = (newBalance) => {
          Object.keys(db.data.users).forEach(user => {
            db.data.users[user].balance = newBalance;
          });
          reply("Balance pengguna direset ke " + balance.free)
        };
        resetBalance(balance.free);
      } catch (err) {
        reply('Terjadi Kesalahan')
      }
    }
    break



			
///////////////////BATAS OWNER DAN DOWNLOAD/////////////////
case 'tourl-all': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 const fs = require('fs');
 const path = require('path');
 const axios = require('axios');
 const FormData = require('form-data');
 const { fromBuffer } = require('file-type');
 const q = m.quoted || m;
 const mimetype = (q.msg || q).mimetype || q.mediaType || '';
 if (!mimetype) {
 return mell.sendMessage(m.chat, {
 text: `Kirim file media dengan caption *${command}*`,
 }, { quoted: m });
 }
 const media = await q.download();
 const tempDir = './temp';
 if (!fs.existsSync(tempDir)) fs.mkdirSync(tempDir);
 const fileName = `media_${Date.now()}${path.extname(mimetype)}`;
 const filePath = path.join(tempDir, fileName);
 fs.writeFileSync(filePath, media);
 const buffer = fs.readFileSync(filePath);
 await mell.sendMessage(m.chat, {
 react: { text: '⏳', key: m.key }
 });

 async function uploadToSupa(buffer) {
 try {
 const form = new FormData();
 form.append('file', buffer, 'upload.jpg');
 const res = await axios.post('https://i.supa.codes/api/upload', form, {
 headers: form.getHeaders()
 });
 return res.data?.link || null;
 } catch (error) {
 console.error('Supa Upload Error:', error?.response?.data || error.message);
 return null;
 }
 }

 async function uploadToTmpFiles(filePath) {
 try {
 const buffer = fs.readFileSync(filePath);
 const { ext, mime } = await fromBuffer(buffer);
 const form = new FormData();
 form.append('file', buffer, {
 filename: `${Date.now()}.${ext}`,
 contentType: mime
 });
 const res = await axios.post('https://tmpfiles.org/api/v1/upload', form, {
 headers: form.getHeaders()
 });
 return res.data.data.url.replace('s.org/', 's.org/dl/');
 } catch (error) {
 console.error('TmpFiles Error:', error);
 return null;
 }
 }

 async function uploadToUguu(filePath) {
 try {
 const form = new FormData();
 form.append('files[]', fs.createReadStream(filePath));
 const res = await axios.post('https://uguu.se/upload.php', form, {
 headers: form.getHeaders()
 });
 return res.data.files?.[0]?.url || null;
 } catch (error) {
 console.error('Uguu Upload Error:', error);
 return null;
 }
 }

 async function uploadToFreeImageHost(buffer) {
 try {
 const form = new FormData();
 form.append('source', buffer, 'file');
 const res = await axios.post('https://freeimage.host/api/1/upload', form, {
 params: {
 key: '6d207e02198a847aa98d0a2a901485a5' 
 },
 headers: form.getHeaders()
 });
 return res.data.image.url;
 } catch (error) {
 console.error('FreeImage.Host Error:', error?.response?.data || error.message);
 return null;
 }
 }

 const [
 supaLink,
 tmpLink,
 uguuLink,
 freeImageHostLink
 ] = await Promise.all([
 uploadToSupa(buffer),
 uploadToTmpFiles(filePath),
 uploadToUguu(filePath),
 uploadToFreeImageHost(buffer),
 ]);
 let msg = `*✅ Upload berhasil ke beberapa layanan:*\n`;
 if (supaLink) msg += `\n🔗 *Supa:* ${supaLink}`;
 if (tmpLink) msg += `\n🔗 *TmpFiles:* ${tmpLink}`;
 if (uguuLink) msg += `\n🔗 *Uguu:* ${uguuLink}`;
 if (freeImageHostLink) msg += `\n🔗 *FreeImage.Host:* ${freeImageHostLink}`;
 await mell.sendMessage(m.chat, { text: msg }, { quoted: m });
 await mell.sendMessage(m.chat, {
 react: { text: '✅', key: m.key }
 });
 fs.unlinkSync(filePath);
}
db.data.users[m.sender].limit -= 10
break

case 'tourl': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  const axios = require('axios');
  const FormData = require('form-data');
  const q = m.quoted ? m.quoted : m;
  const mimetype = (q.msg || q).mimetype || q.mediaType || '';

  if (/webp/.test(mimetype)) {
    return reply(`❌ File *.webp* tidak didukung.\nSilakan kirim atau reply file lain dengan caption *${usedPrefix + command}*`);
  }

  await mell.sendMessage(m.chat, {
    react: {
      text: '🕒',
      key: m.key,
    }
  });

  try {
    const media = await q.download?.();
    const fileSizeInBytes = media.length;
    const fileSizeInKB = (fileSizeInBytes / 1024).toFixed(2);
    const fileSizeInMB = (fileSizeInBytes / (1024 * 1024)).toFixed(2);
    const fileSize = fileSizeInMB >= 1 ? `${fileSizeInMB} MB` : `${fileSizeInKB} KB`;

    const form = new FormData();
    form.append('reqtype', 'fileupload');

    let ext = mimetype.split('/')[1] || '';
    if (ext) ext = `.${ext}`;

    form.append('fileToUpload', media, `file${ext}`);

    const res = await axios.post('https://catbox.moe/user/api.php', form, {
      headers: form.getHeaders()
    });

    const url = res.data.trim();
    const caption = `🔗 URL: ${url}\n\n*Ukuran:* ${fileSize}`;
    await mell.sendMessage(m.chat, { text: caption }, { quoted: m });

  } catch (e) {
    console.error(e);
    reply(`mana medianya`)
}
  db.data.users[m.sender].limit -= 1;
}
break;

case 'get': {
    if (!text) {
        return reply("Mana linknya, kocak?");
    }
    
    try {
        const response = await axios.get(text);
        await reply(response.data);
    } catch (error) {
        console.error("Error fetching data:", error);
        await reply("Gagal mengambil data. Coba lagi nanti.");
    }
    break;
}

 case 'ytplay': {
  if (!text) return reply('Masukkan judul lagu yang ingin dicari!\nContoh: .ytplay amv sad song')
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
reply(mess.wait)
  try {
    let res = await axios.get(`https://api.nekorinn.my.id/downloader/ytplay-savetube?q=${encodeURIComponent(text)}`)
    if (!res.data.status) return reply('❌ Gagal mengambil data!')

    let { title, channel, duration, cover, url } = res.data.result.metadata
    let audio = res.data.result.downloadUrl

    await mell.sendMessage(m.chat, {
      image: { url: cover },
      caption: `🎵 Judul: ${title}\n🎙️ Channel: ${channel}\n⏱️ Durasi: ${duration}\n🔗 URL: ${url}`
    }, { quoted: m })

    await mell.sendMessage(m.chat, {
      audio: { url: audio },
      mimetype: 'audio/mpeg',
      fileName: `${title}.mp3`
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('❌ Terjadi kesalahan saat memproses permintaan!')
  }
  break
}

case 'play': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!args.length) return reply('*Example :* .play Dj Stecu');
reply(mess.wait);
 (async () => {
 try {
 let { data } = await axios.get('https://api.nekorinn.my.id/downloader/ytplay-savetube?q=' + encodeURIComponent(args.join(' ')));
 
 let { title, channel, duration, cover, url } = data.result.metadata;
 let audio = data.result.downloadUrl;
 
 await mell.sendMessage(m.chat, {
 audio: { url: audio },
 mimetype: 'audio/mpeg',
 fileName: title + '.mp3',
 contextInfo: {
 externalAdReply: {
 mediaUrl: url,
 mediaType: 2,
 description: `Channel : ${channel}\nDurasi : ${duration}`,
 title: title,
 body: 'YouTube',
 thumbnailUrl: cover
 }
 }
 }, { quoted: m });
 
 } catch {
 reply('Error');
 }
 })();

db.data.users[m.sender].limit -= 1
}
break;



case 'play2': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply(`Kirim kata kunci!\nContoh: .play bagusxixepen`);
 try {
 reply(mess.wait);
 const searchUrl = `https://apii.baguss.web.id/search/youtube?apikey=bagus&q=${encodeURIComponent(text)}`;
 const searchRes = await axios.get(searchUrl);
 if (!searchRes.data.success || !searchRes.data.youtube?.url) return reply('❌ Tidak ditemukan hasil.');
 const videoUrl = searchRes.data.youtube.url;
 const videoTitle = searchRes.data.youtube.title;
 const downloadUrl = `https://apii.baguss.web.id/downloader/ytmp3?apikey=bagus&url=${encodeURIComponent(videoUrl)}`;
 const dlRes = await axios.get(downloadUrl);
 const dlData = dlRes.data;
 if (!dlData.success || !dlData.link) return reply('❌ Gagal mengunduh audio.');
 await mell.sendMessage(m.chat, {
 audio: { url: dlData.link },
 mimetype: 'audio/mpeg',
 fileName: `${videoTitle}.mp3`,
 ptt: false
 }, { quoted: m });
 } catch (err) {
 console.error(err);
 reply('❌ Terjadi kesalahan saat memproses permintaanmu.');
 }
 db.data.users[m.sender].limit -= 1
 }
 break
 
  case 'splay1': {
    if (!text) return reply('🔍 Masukkan judul lagu.\nContoh: *.splay1 jakarta hari ini*')
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
 reply(mess.wait);
    try {
        let res = await axios.get(`https://api.nekorinn.my.id/downloader/spotifyplay?q=${encodeURIComponent(text)}`)
        let data = res.data

        if (!data.status || !data.result) return reply('❌ Gagal mengambil data.')

        let { title, artist, duration, cover, url } = data.result.metadata
        let audio = data.result.downloadUrl

        let caption = `🎵 *Judul:* ${title}\n👤 *Artis:* ${artist}\n⏱️ *Durasi:* ${duration}\n🔗 *Link Spotify:* ${url}`
        await mell.sendMessage(m.chat, { image: { url: cover }, caption }, { quoted: m })
        await mell.sendMessage(m.chat, { audio: { url: audio }, mimetype: 'audio/mpeg' }, { quoted: m })

        db.data.users[m.sender].limit -= 1
    } catch (err) {
        console.log(err)
        reply('❌ Terjadi kesalahan saat mengambil data.')
    }
    break
}
 
 case 'splay': 
case 'spotifyplay': {
     if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!text) {
    return reply(`Masukkan judul lagu!\nContoh: .${command} terlalu lama vierra`)
  }
 
  try {
    await reply('🔎 Sedang mencari lagu di Spotify...')
 
    const search = await axios.get(`https://fastrestapis.fasturl.cloud/music/spotify?name=${encodeURIComponent(text)}`)
    const results = search.data.result
    if (!results || !results.length) throw '❌ Lagu tidak ditemukan.'
 
    const result = results.find(v => v.title.toLowerCase().includes(text.toLowerCase())) || results[0]
 
    const down = await axios.get(`https://velyn.biz.id/api/downloader/spotifydl?url=${encodeURIComponent(result.url)}`)
    const download = down.data.data
    if (!download?.download) throw '❌ Gagal mengunduh lagu.'
 
    await mell.sendMessage(m.chat, {
  audio: { url: download.download },
  mimetype: 'audio/mpeg',
  fileName: `${download.title} - ${download.artist}.mp3`,
  contextInfo: {
    externalAdReply: {
      title: "ғᴜʀɪɴᴀ ᴀɪ - sᴘᴏᴛɪғʏ",
      body: ``,
      thumbnailUrl: "https://files.catbox.moe/tffj2n.jpg",
      mediaType: 1,
      sourceUrl: result.url,
      renderLargerThumbnail: true,
      showAdAttribution: true
    }
  }
}, { quoted: m })
 
  } catch (e) {
    console.error(e)
    reply(typeof e === 'string' ? e : '❌ Terjadi kesalahan saat memproses lagu.')
  }
}
db.data.users[m.sender].limit -= 1
break


case 'yts': {
  if (!text) return reply('🚫 Masukkan kata kunci untuk mencari video YouTube!\nContoh: .yts lesti kejora')

  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  try {
    let { data } = await axios.get(`https://api.asagiofficial.idnet.my.id/search/youtube?q=${encodeURIComponent(text)}`)
    if (!data.status || !data.result || data.result.length === 0) return reply('❌ Tidak ada hasil ditemukan.')

    let hasil = data.result.slice(0, 5).map((v, i) => {
      let link = v.url || v.link || '-'
      let views = v.views || v.viewCount || '-'
      let durasi = v.duration || v.length || '-'
      return `📹 *${v.title || '-'}*\n🔗 ${link}\n📁 *Durasi:* ${durasi} | *Views:* ${views}\n`
    }).join('\n──────────────\n')

    await mell.sendMessage(m.chat, {
      text: `🔍 *Hasil Pencarian YouTube:*\n\n${hasil}`,
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('❌ Terjadi kesalahan saat mencari video.')
  }
  break
}


case 'ytmp4v1': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!q) return reply(`✳️ Masukkan URL YouTube!\n\nContoh: ${prefix + command} https://youtube.com/watch?v=xxxx`);
 reply(mess.wait);
  try {
    const api = `https://api.nekorinn.my.id/downloader/savetube?url=${encodeURIComponent(q)}&format=480`;
    const { data } = await axios.get(api);

    if (!data.status || !data.result?.download)
      return reply('❌ Gagal mengambil video! Pastikan link valid.');

    const { title, duration, quality, cover, download } = data.result;

    await mell.sendMessage(m.chat, {
      video: { url: download },
      caption: `📥 *Berhasil Mengunduh Video*\n\n📌 Judul: ${title}\n🎞️ Durasi: ${duration}\n📺 Kualitas: ${quality}p`
    }, { quoted: m });

    db.data.users[m.sender].limit -= 1;
  } catch (e) {
    console.error(e);
    reply('❌ Terjadi kesalahan saat mengambil video YouTube!');
  }
  break;
}

case 'ytmp4v': {
  if (!text) return reply('🚫 Masukkan link YouTube!\nContoh: .ytmp4 https://youtube.com/watch?v=xxxx')

  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  
await mell.sendMessage(m.chat, { react: { text: "📥", key: m.key }});
  try {
    const axios = require('axios')
    const { data } = await axios.get(`https://api.asagiofficial.idnet.my.id/download/ytdl?url=${encodeURIComponent(text)}`)
    
    if (!data.status) return reply('❌ Gagal mengambil data video.')
    

    let { title, mp4 } = data.result

    await mell.sendMessage(m.chat, {
      document: { url: mp4 },
      mimetype: 'video/mp4',
      fileName: `${title}.mp4`
    }, { quoted: m })
    
await mell.sendMessage(m.chat, { react: { text: "📤", key: m.key }});

    db.data.users[m.sender].limit -= 1
  } catch (err) {
    console.log(err)
    reply('❌ Terjadi kesalahan saat mengirim video.')
  }
}
break



 case 'ytmp4': {
     if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    if (!text) return reply(`Silakan masukkan link YouTube-nya.\nContoh: ${prefix + command} https://youtube.com/watch?v=Xs0Lxif1u9E`);
    try {
        const axios = require('axios'); // pastikan ini di atas file
        await mell.sendMessage(m.chat, { react: { text: "📥", key: m.key }});
        
        const url = text.trim();
        const headers = {
            "accept": "*/*",
            "accept-language": "id-ID,id;q=0.9,en-US;q=0.8,en;q=0.7",
            "sec-ch-ua": "\"Not A(Brand\";v=\"8\", \"Chromium\";v=\"132\"",
            "sec-ch-ua-mobile": "?1",
            "sec-ch-ua-platform": "\"Android\"",
            "sec-fetch-dest": "empty",
            "sec-fetch-mode": "cors",
            "sec-fetch-site": "cross-site",
            "Referer": "https://id.ytmp3.mobi/",
            "Referrer-Policy": "strict-origin-when-cross-origin"
        }

        const initial = await axios.get(`https://d.ymcdn.org/api/v1/init?p=y&23=1llum1n471&_=${Math.random()}`, { headers });
        const format = 'mp4';
        const init = initial.data;

        const id = url.match(/(?:youtu\.be\/|youtube\.com\/(?:.*v=|.*\/|.*embed\/))([^&?/]+)/)?.[1];
        if (!id) return reply("Link YouTube tidak valid.");

        const convertURL = init.convertURL + `&v=${id}&f=${format}&_=${Math.random()}`;
        const converts = await axios.get(convertURL, { headers });
        const convert = converts.data;

        let info = {};
        for (let i = 0; i < 3; i++) {
            const j = await axios.get(convert.progressURL, { headers });
            info = j.data;
            if (info.progress == 3) break;
            await new Promise(res => setTimeout(res, 1000)); // kasih delay
        }

        const result = {
            url: convert.downloadURL,
            title: info.title
        };
        
await mell.sendMessage(m.chat, { react: { text: "📤", key: m.key }});

        await mell.sendMessage(m.chat, { video: { url: result.url }, caption: `🎥 Judul: ${result.title}` }, { quoted: m });

    } catch (e) {
        console.log(e);
        reply('Aduh kak, error nih... 😔');
    }
}
	db.data.users[m.sender].limit -= 1
break;

case 'yt':{
     if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!text) return reply(`*Link, type sama resolusinya mana?*\n\n*Cara penggunaan:*\n${prefix + command} Link Type Resolusinya\n\n*Contoh penggunaan:*\n${prefix + command} https://youtu.be/kUr9ew7FLW8 mp4 480\n\n*Resolusi video (mp4):*\n- 144\n- 240\n- 360\n- 480\n- 720\n- 1080\n\n*Resolusi audio (mp3):*\n- 64\n- 128\n- 192\n- 256`)

  let [link, type, quality] = text.split(' ')
  if (!type || !quality) return reply(`*[ ⚠️ ] HARAP MASUKKAN TYPE DAN RESOLUSINYA!!*\n\n*Contoh penggunaan:*\n${prefix + command} https://youtu.be/kUr9ew7FLW8 mp4 480`)

  // Kirim reaksi ⌛
  await mell.sendMessage(m.chat, { react: { text: '⌛', key: m.key } })

  try {
    let { data } = await axios.get(`https://api.rapikzyeah.biz.id/api/downloader/donlotyete?url=${link}&type=${type}&quality=${quality}`)

    if (!data || !data.downloadUrl) return reply('⚠️ Gagal mengambil data! Link atau parameter mungkin salah.')

    if (type.toLowerCase() === 'mp3') {
      reply(`🎵 *${data.title}*\n\nSedang mengirim audio...`)
      await mell.sendMessage(m.chat, {
        audio: { url: data.downloadUrl },
        mimetype: 'audio/mpeg'
      }, { quoted: m })
    } else {
      reply(`📽 *${data.title}*\n\nSedang mengirim video...`)
      await mell.sendMessage(m.chat, {
        video: { url: data.downloadUrl },
        caption: `🎬 *Title:* ${data.title}\n📥 *Resolusi:* ${data.quality}`,
        mimetype: 'video/mp4'
      }, { quoted: m })
    }

    // Kirim reaksi ✅
    await mell.sendMessage(m.chat, { react: { text: '✅', key: m.key } })

  } catch (err) {
    console.error(err)
    reply('❌ Terjadi kesalahan saat memproses permintaan.')
  }
  db.data.users[m.sender].limit -= 1
}
break


case 'figstory': {
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text.includes('|')) {
 return reply(`Format salah!\n\nContoh:\n.figstory zenn|hmm gimana yaaa|https://files.catbox.moe/h3njeb.jpg`)
 }
 
 let [username, caption, photo] = text.split('|').map(v => v.trim())
 if (!username || !caption || !photo) return reply('Semua parameter wajib diisi!')
 
 const api = `https://velyn.biz.id/api/maker/igstory?username=${encodeURIComponent(username)}&caption=${encodeURIComponent(caption)}&photo=${encodeURIComponent(photo)}&APIKEY=velyn`
 
 try {
 const res = await fetch(api)
 if (!res.ok) throw await res.text()
 
 const buffer = await res.arrayBuffer()
 mell.sendFile(m.chat, Buffer.from(buffer), 'igstory.jpg', 'done cuyy', m)
 } catch (err) {
 console.error(err)
 reply('❌ Gagal membuat IG Story. Pastikan parameter valid atau coba lagi nanti.')
 }
 db.data.users[m.sender].limit -= 1
}
break


case 'ytdown': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 const axios = require('axios');
 const input = text?.trim();
 if (!input) return reply(`Contoh:\n.ytdown https://youtu.be/xxxx,720\n\nList Resolusi:\n- 360\n- 480\n- 720\n- 1080`);
 const [url, q = '720'] = input.split(',').map(a => a.trim());
 const validUrl = /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\//.test(url);
 if (!validUrl) return reply(`❌ URL YouTube tidak valid!`);
 const qualityMap = {
 "360": 360,
 "480": 480,
 "720": 720,
 "1080": 1080
 };

 if (!qualityMap[q]) {
 return reply(`❌ Quality tidak valid!\nContoh: 360, 720, 1080`);
 }
 const quality = qualityMap[q];
 const sendResult = async (meta) => {
 await mell.sendMessage(m.chat, {
 image: { url: meta.image },
 caption: `✅ *Judul:* ${meta.title}\n📥 *Tipe:* MP4\n🎚️ *Kualitas:* ${meta.quality}p\n\nSedang mengirim file...`,
 }, { quoted: m });
 await mell.sendMessage(m.chat, {
 document: { url: meta.downloadUrl },
 mimetype: 'video/mp4',
 fileName: `${meta.title}.mp4`
 }, { quoted: m });
 };
await mell.sendMessage(m.chat, { react: { text: "📥", key: m.key }});
 try {
 const { data: start } = await axios.get(
 `https://p.oceansaver.in/ajax/download.php?button=1&start=1&end=1&format=${quality}&iframe_source=https://allinonetools.com/&url=${encodeURIComponent(url)}`,
 {
 timeout: 30000,
 headers: {
 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
 }
 }
 );
 if (!start.progress_url) return reply(`❌ Gagal memulai proses download`);
 let progressUrl = start.progress_url;
 let meta = {
 image: start.info?.image || "https://telegra.ph/file/fd0028db8c3fc25d85726.jpg",
 title: start.info?.title || "Unknown Title",
 downloadUrl: "",
 quality: q,
 type: "mp4"
 };
 let polling, attempts = 0;
 const maxTry = 40;
 reply('⏳ Sedang memproses video, mohon tunggu...');
 do {
 if (attempts >= maxTry) return reply(`❌ Timeout, proses terlalu lama!`);
 await new Promise(r => setTimeout(r, 3000));
 try {
 const { data } = await axios.get(progressUrl, {
 timeout: 15000,
 headers: {
 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
 }
 });
 polling = data;
 if (polling.progress < 100) console.log(`Progress: ${polling.progress}%`);
 } catch (e) {
 console.log(`Polling ${attempts + 1} gagal`);
 }
 attempts++;
 } while (!polling?.download_url);
 if (!polling.download_url) return reply(`❌ Gagal mendapatkan link download`);
 meta.downloadUrl = polling.download_url;
 return await sendResult(meta);
 } catch (e) {
 console.error(e);
 return reply(`❌ Terjadi error: ${e.message || 'err'}`);
 }
 db.data.users[m.sender].limit -= 1
 await mell.sendMessage(m.chat, { react: { text: "📤", key: m.key }});
}
break

case 'unsplash': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('Masukkan kata kunci pencarian!\nContoh: unsplash nature');
 const axios = require('axios');
 function formatDate(isoString) {
 const date = new Date(isoString);
 const day = String(date.getDate()).padStart(2, '0');
 const month = String(date.getMonth() + 1).padStart(2, '0');
 const year = date.getFullYear();
 const hours = String(date.getHours()).padStart(2, '0');
 const minutes = String(date.getMinutes()).padStart(2, '0');
 return `${day}-${month}-${year} ${hours}:${minutes}`;
 }
 async function unsplashSearch(query) {
 try {
 const { data } = await axios.get(`https://unsplash.com/napi/search/photos?page=${Math.floor(Math.random() * 100) + 1}&per_page=20&query=${encodeURIComponent(query)}`);
 return data.results.map(res => ({
 title: res.alt_description || 'No Title',
 likes: res.likes,
 is_premium: res.premium,
 is_plus: res.plus,
 author: {
 name: res.user.name,
 username: res.user.username,
 avatar: res.user.profile_image.large,
 url: `https://unsplash.com/@${res.user.username}`
 },
 thumbnail: res.urls,
 created_at: formatDate(res.created_at),
 updated_at: formatDate(res.updated_at),
 downloadUrl: res.links.download,
 url: res.links.html
 }));
 } catch (e) {
 console.error(e);
 return [];
 }
 }
 let results = await unsplashSearch(text);
 if (!results.length) return reply('❌ Tidak ada hasil ditemukan dari Unsplash.');
 let teks = `📷 *Hasil Pencarian Unsplash*\n🔎 Kata kunci: *${text}*\n\n`;
 results.slice(0, 5).forEach((r, i) => {
 teks += `📌 *${r.title}*\n👍 Likes: ${r.likes}\n👤 Author: ${r.author.name} (@${r.author.username})\n🗓️ Upload: ${r.created_at}\n🔗 Link: ${r.url}\n📥 Download: ${r.downloadUrl}\n\n`;
 });
 reply(teks);
  db.data.users[m.sender].limit -= 1
}
break

case 'pushkontak': {
  if (!isCreator) return reply('❌ Fitur ini hanya untuk Owner!')
  if (!isGroup) return reply('❌ Harus di dalam grup!')
  if (!text) return reply('Contoh:\n.pushkontak Halo semua, aktif ya!')

  let metadata = await mell.groupMetadata(m.chat)
  let members = metadata.participants.map(p => p.id).filter(v => v.endsWith('@s.whatsapp.net'))

  reply(`📤 Mengirim pesan ke ${members.length} anggota.\n⏱️ Delay 30 menit per user.`)

  for (let i = 0; i < members.length; i++) {
    let id = members[i]

    await mell.sendMessage(id, {
      text: `📩 *Pesan dari grup ${metadata.subject}:*\n\n${text}`
    }, { quoted: m }).catch(e => console.log(`[❌] Gagal kirim ke ${id}: ${e}`))

    if (i !== members.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1800000)) // 30 menit
    }
  }

  reply('✅ Semua pesan berhasil dikirim (selesai).')
}
break
case 'robloxstalk': {
    try {
        const username = text.trim();
        if (!username) return reply('❌ Masukkan username Roblox!\nContoh: .robloxstalk aura_itzy');
        
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  
        await reply('🔍 Mencari informasi player Roblox...');

        const { data } = await axios.get(`https://zenzxz.dpdns.org/stalker/roblox?username=${encodeURIComponent(username)}`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Linux; Android 10; K)'
            }
        });

        if (!data.status || !data.data) throw new Error('Player tidak ditemukan!');

        const account = data.data.account;
        const presence = data.data.presence;
        const stats = data.data.stats;
        const badges = data.data.badges;
        const friends = data.data.friendList || [];

        // Format pesan hasil
        let result = `*🎮 ROBLOX PLAYER INFO*\n\n`;
        result += `👤 *Username*: ${account.username || 'N/A'}\n`;
        result += `📛 *Display Name*: ${account.displayName || 'N/A'}\n`;
        result += `📅 *Created*: ${new Date(account.created).toLocaleDateString() || 'N/A'}\n`;
        result += `📝 *Description*: ${account.description || 'No description'}\n`;
        result += `🚫 *Banned*: ${account.isBanned ? 'Yes' : 'No'}\n`;
        result += `✅ *Verified*: ${account.hasVerifiedBadge ? 'Yes' : 'No'}\n\n`;

        // Presence info
        result += `*🕹️ Presence*\n`;
        result += `- Status: ${presence.isOnline ? 'Online' : 'Offline'}\n`;
        result += `- Last Online: ${presence.lastOnline || 'N/A'}\n`;
        result += `- Recent Activity: ${presence.recentGame || 'N/A'}\n\n`;

        // Stats
        result += `*📊 Stats*\n`;
        result += `- Friends: ${stats.friendCount || 0}\n`;
        result += `- Followers: ${stats.followers || 0}\n`;
        result += `- Following: ${stats.following || 0}\n\n`;

        // Badges
        if (badges.length > 0) {
            result += `*🎖️ Badges (${badges.length})*\n`;
            badges.forEach(badge => {
                result += `- ${badge.name} (${badge.id})\n`;
            });
            result += `\n`;
        } else {
            result += `*🎖️ Badges*: No badges\n\n`;
        }

        // Friends list (show first 5)
        if (friends.length > 0) {
            result += `*👥 Friends (${friends.length})*\n`;
            friends.slice(0, 5).forEach(friend => {
                result += `- ${friend.displayName || friend.name} (@${friend.name})\n`;
            });
            if (friends.length > 5) {
                result += `- ...and ${friends.length - 5} more\n`;
            }
        } else {
            result += `*👥 Friends*: No friends\n`;
        }

        // Kirim gambar profil jika ada
        if (account.profilePicture) {
            try {
                const profilePic = account.profilePicture.startsWith('//') 
                    ? 'https:' + account.profilePicture 
                    : account.profilePicture;

                await mell.sendMessage(
                    m.chat,
                    { 
                        image: { url: profilePic },
                        caption: result,
                        footer: `Roblox Stalker • ${new Date().toLocaleString()}`,
                        mentions: [m.sender]
                    },
                    { quoted: m }
                );
            } catch (e) {
                console.error('Error sending profile picture:', e);
                await reply(result);
            }
        } else {
            await reply(result);
        }

    } catch (error) {
        console.error('RobloxStalk Error:', error);
        reply(`❌ Gagal mendapatkan info:\n${error.message}\n\nPastikan username benar dan coba lagi!`);
    }
    db.data.users[m.sender].limit -= 1
    break;
}

case 'lirik': {
  if (!text) return reply('🚫 Masukkan judul lagu!\nContoh: .lirik cinta luar biasa')

  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  try {
    const { data } = await axios.get(`https://api.asagiofficial.idnet.my.id/search/lyrics?q=${encodeURIComponent(text)}`)

    if (!data.status || !data.result || typeof data.result !== 'string') {
      return reply('❌ Lirik tidak ditemukan.')
    }

    // 🧼 Bersihkan dan rapikan teks lirik
    let raw = data.result
    let lirik = raw
      .replace(/[\/\\]+/g, '')                   // hapus semua / dan \
      .replace(/\*\)/g, '')                      // hapus *) penanda
      .replace(/^\s*$/gm, '')                    // hapus baris kosong
      .replace(/^\s+/gm, '')                     // hapus spasi awal baris
      .replace(/\s{2,}/g, ' ')                   // rapikan spasi ganda
      .replace(/Reff:/gi, '\n\nReff:')           // kasih spasi sebelum Reff
      .replace(/Intro/gi, '\n\nIntro')           // kasih spasi sebelum Intro
      .replace(/Reff: Reff:/gi, '\n\nReff:')     // handle ganda

    let hasil = `🎵 *Lirik Lagu: ${text}*\n\n${lirik.trim()}`
    reply(hasil)

    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.error('❌ ERROR:', e?.response?.data || e.message)
    reply('❌ Gagal mengambil lirik lagu.')
  }
  break
}

case 'sfiles': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  if (!text) return reply('🚫 Masukkan kata kunci untuk mencari file!\nContoh: .ssfile ebook html')

  try {
    let res = await fetch(`https://api.asagiofficial.idnet.my.id/search/sfile?q=${encodeURIComponent(text)}`)
    if (!res.ok) return reply('❌ Gagal menghubungi API.')

    let json = await res.json()
    if (!json.status || !json.result || json.result.length === 0) return reply('❌ File tidak ditemukan.')

    let hasil = `🔍 *Hasil Pencarian Sfile:*\n\n`
    json.result.slice(0, 10).forEach((item, i) => {
      let link = item.url || item.link || '🔗 Link tidak tersedia'
      hasil += `📄 *${i + 1}.* ${item.title || '-'}\n🔗 ${link}\n\n`
    })

    reply(hasil.trim())
  } catch (e) {
    console.log(e)
    reply('❌ Terjadi kesalahan saat mengambil data dari Sfile.')
  }

  db.data.users[m.sender].limit -= 1
  break
}

case 'sfiledl': {
  if (!text) return reply('🔗 Masukkan URL Sfile.mobi!\nContoh: *.sfiledl https://sfile.mobi/xxxxx*')
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  try {
    const axios = require('axios')
    const { data } = await axios.get(`https://api.nekorinn.my.id/downloader/sfile?url=${encodeURIComponent(text)}`)

    if (!data.status || !data.result || !data.result.temp_url) {
      return reply('❌ Gagal mengambil data. Pastikan URL valid dan file masih tersedia.')
    }

    const { fileName, fileSize, author, uploaded, downloaded, temp_url, mimetype } = data.result

    let info = `📦 *SFILE DOWNLOADER*\n\n`
    info += `📁 *Nama:* ${fileName}\n`
    info += `📦 *Ukuran:* ${fileSize}\n`
    info += `👤 *Author:* ${author}\n`
    info += `📅 *Diupload:* ${uploaded}\n`
    info += `⬇️ *Didownload:* ${downloaded}x\n\n`
    info += `_Mengirim file..._`

    await mell.sendMessage(m.chat, { text: info }, { quoted: m })

    await mell.sendMessage(m.chat, {
      document: { url: temp_url },
      mimetype: mimetype || 'application/zip',
      fileName: fileName,
      caption: `✅ File berhasil dikirim.\n\n📁 ${fileName}\n📦 ${fileSize}`
    }, { quoted: m })

    if (!isPremium) db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.error(e)
    reply('❌ Terjadi kesalahan saat mengunduh file.')
  }
  break
}

case 'ttsearch':
case 'tiktoksearch': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  try {
    if (!text) return reply('Masukkan kata kunci untuk mencari video TikTok!\nContoh: .ttsearch tobrut');
  if (budy.match(`tobrut|susu|seksi|sexy|kontol|goblok|tolol|anjing`)) return reply('DILARANG YANG BERHUBUNGAN TOXIC/DAN18+! INGET TUHAN');
    await mell.sendMessage(m.chat, { react: { text: "⏰", key: m.key }});

    let res = await axios.get(`https://www.sankavolereii.my.id/search/tiktok`, {
      params: {
        apikey: 'planaai',
        q: text
      }
    });

    let json = res.data;
    if (!json.status || !json.result || json.result.length === 0) {
      return reply('❌ Tidak ada hasil ditemukan.');
    }

    let random = json.result[Math.floor(Math.random() * json.result.length)];
    let {
      title,
      duration,
      play,
      digg_count,
      comment_count,
      share_count,
      author
    } = random;

    let caption = `🎬 *${title}*\n👤 *${author.nickname}* (@${author.unique_id})\n⏱️ *Durasi:* ${duration}s\n❤️ *Like:* ${digg_count.toLocaleString()}\n💬 *Komen:* ${comment_count.toLocaleString()}\n🔁 *Share:* ${share_count.toLocaleString()}`;

    await mell.sendMessage(m.chat, {
      video: { url: play },
      caption: caption
    }, { quoted: m });

  } catch (e) {
    console.error(e);
    reply(`❌ Error\nLogs: ${e.response?.data?.message || e.message}`);
  }
	db.data.users[m.sender].limit -= 1
}
break;
case 'join': {
  if (!isCreator) return reply(mess.Owner);
  if (!text) return reply('Masukkan link grup WhatsApp!\nContoh: .join https://chat.whatsapp.com/XXXXXXXXXXXXXXX');

  const match = text.trim().match(/chat\.whatsapp\.com\/([0-9A-Za-z]{16,24})/);
  if (!match) return reply('❌ Link tidak valid. Contoh: https://chat.whatsapp.com/XXXXXXXXXXXXXXX');

  const code = match[1];

  try {
    await mell.groupAcceptInvite(code);
    reply('✅ Bot berhasil join ke grup!');
  } catch (e) {
    console.error('[JOIN ERROR]', e);
    reply('❌ Gagal join ke grup.\nPastikan link masih aktif, bot belum join, dan tidak diblok oleh admin.');
  }
}
break;
 case 'leave': {
  if (!m.isGroup) return reply('❌ Perintah ini hanya bisa digunakan di dalam grup.');
  if (!isCreator) return reply(mess.Owner);

  try {
    await mell.sendMessage(m.chat, { text: '👋 Oke, bot pamit dulu dari grup ini~' }, { quoted: m });
    await mell.groupLeave(m.chat);
  } catch (e) {
    console.error('[LEAVE ERROR]', e);
    reply('❌ Gagal keluar dari grup. Mungkin bot bukan anggota grup ini atau terjadi kesalahan lain.');
  }
}
break;

 case 'pinterest':
case 'pin': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return m.reply('🔍 Masukkan kata kunci gambar.\nContoh: *.pin anime*')

 try {
 const res = await fetch(`https://api.vreden.my.id/api/pinterest?query=${encodeURIComponent(text)}`)
 if (!res.ok) throw new Error('API Error')
 const data = await res.json()

 if (!data || !data.result || data.result.length === 0) {
 return m.reply('❌ Tidak ditemukan gambar dengan kata kunci tersebut.')
 }

 // Ambil gambar acak dari hasil
 let randomImg = data.result[Math.floor(Math.random() * data.result.length)]

 await mell.sendMessage(m.chat, {
 image: { url: randomImg },
 caption: `🔎 Hasil pencarian untuk: *${text}*`
 }, { quoted: m })

 } catch (err) {
 console.error(err)
 m.reply('⚠️ Terjadi kesalahan saat mencari gambar. Coba lagi nanti.')
 }
}
db.data.users[m.sender].limit -= 1
break;

///////////BATAS DOWNLOAD DAN GROUP///////////
case 'cekwarn': {
  if (!m.isGroup) return reply("❌ Perintah ini hanya bisa digunakan di grup.");
  
  const target = m.mentionedJid[0] ? m.mentionedJid[0] : m.sender;
  const name = await mell.getName(target);
  const warnKey = `${m.chat}:${target}`;
  const warnings = warningDB[warnKey] || 0;

  let msg = `📛 *CEK WARNING*\n\n`;
  msg += `👤 Nama: ${name}\n`;
  msg += `⚠️ Warning: ${warnings} / 5\n`;

  if (warnings >= 5) {
    msg += `🚨 User ini telah mencapai batas maksimal warning dan berisiko di-kick.`;
  } else if (warnings >= 3) {
    msg += `⚠️ User sudah cukup banyak melanggar, harap berhati-hati.`;
  } else {
    msg += `✅ User masih aman.`;
  }

  reply(msg);
}
break;

 case 'resetwarn': {
  if (!m.isGroup) return reply("❌ Perintah ini hanya bisa digunakan di grup.");
  if (!isAdmins && !isCreator) return reply("❌ Hanya admin yang bisa mereset warning.");

  if (!text) return reply("❌ Masukkan nomor user atau ketik 'all' untuk reset semua warning.\nContoh:\n.resetwarning 6281234567890\n.resetwarning all");

  if (text.toLowerCase() === 'all') {
    let count = 0;
    for (let key in warningDB) {
      if (key.startsWith(m.chat + ':')) {
        delete warningDB[key];
        count++;
      }
    }

    reply(`✅ Semua warning (${count} user) dalam grup ini telah direset.`);
    // fs.writeFileSync('./database/warning.json', JSON.stringify(warningDB, null, 2)); // jika pakai file
    return;
  }

  const target = text.replace(/[^0-9]/g, '') + "@s.whatsapp.net";
  const warnKey = `${m.chat}:${target}`;

  if (!(warnKey in warningDB)) return reply("✅ User ini belum memiliki warning.");

  delete warningDB[warnKey];
  reply(`✅ Warning untuk ${target.split("@")[0]} telah direset.`);
  // fs.writeFileSync('./database/warning.json', JSON.stringify(warningDB, null, 2)); // jika pakai file
}
break;
case 'totalpesan': {
  if (!m.isGroup) return reply('❌ Hanya bisa digunakan di grup!')

  const fs = require('fs')
  const path = './database/totalpesan.json'

  if (!fs.existsSync(path)) return reply('❌ Belum ada data pesan.')

  let totalUserDB = JSON.parse(fs.readFileSync(path))
  let dataGrup = totalUserDB[m.chat] || {}

  if (Object.keys(dataGrup).length === 0) return reply('📭 Belum ada data pesan di grup ini.')

  let teks = `📨 *Total Pesan Member Grup*\n\n`
  let mentions = []

  for (let [id, count] of Object.entries(dataGrup)) {
    teks += `• @${id.split('@')[0]} → *${count}* pesan\n`
    mentions.push(id)
  }

  mell.sendMessage(m.chat, {
    text: teks,
    mentions
  }, { quoted: m })
}
break

 case 'totalchat': {
  if (!m.isGroup) return reply('❌ Hanya bisa digunakan di grup!')

  const fs = require('fs')
  const path = './database/totalchat.json'

  // Cek dan baca file database
  let totalChatDB = {}
  if (fs.existsSync(path)) {
    totalChatDB = JSON.parse(fs.readFileSync(path))
  }

  let total = totalChatDB[m.chat] || 0
  reply(`📊 Total chat di grup ini: *${total.toLocaleString()}* pesan`)
}
break

 case 'resetpesan': {
  if (!isakses && !isCreator) return reply(mess.akses)
  const fs = require('fs')
  const path = './database/totalpesan.json'

  if (!fs.existsSync(path)) return reply('❌ Tidak ada data yang bisa direset.')

  let totalUserDB = JSON.parse(fs.readFileSync(path))
  if (!totalUserDB[m.chat]) return reply('❌ Belum ada data pesan di grup ini.')

  delete totalUserDB[m.chat]
  fs.writeFileSync(path, JSON.stringify(totalUserDB))

  reply('✅ Total pesan semua member di grup ini berhasil direset!')
}
break

case 'poll':
case 'polling': {
 if (!text.includes('|')) return reply(`*Contoh:* .poll Siapa terbaik?|aku|Kamu|Dia`)
 let [question, ...choices] = text.split('|').map(v => v.trim())
 if (!question || choices.length < 2) return reply('Pertanyaan dan minimal 2 opsi diperlukan!')
 let targetJid = m.chat 
 await mell.sendMessage(targetJid, {
 poll: {
 name: question,
 values: choices,
 selectableCount: 1,
 toAnnouncementGroup: true
 },
 viewOnce: true
 }, { quoted: m })
}
 break

case 'acc': {
if (!m.isGroup) return reply('Fitur ini hanya untuk grup!')
const args = text.trim().split(' ')
const subcmd = args[0]?.toLowerCase()
if (!subcmd) {
return reply(
`Gunakan perintah dengan format berikut:\n\n` +
`• *.acc all* — Terima semua\n` +
`• *.acc 10* — Terima 10 pertama\n` +
`• *.acc non all* — Tolak semua\n` +
`• *.acc non 10* — Tolak 10 pertama\n`
)
}
const pending = await mell.groupRequestParticipantsList(m.chat)
if (!pending || pending.length === 0) return reply('Tidak ada yang menunggu persetujuan.')
let listTarget = []
if (subcmd === 'all') {
listTarget = pending.map(p => p.jid)
await mell.groupRequestParticipantsUpdate(m.chat, listTarget, 'approve')
reply(`Berhasil menyetujui ${listTarget.length} orang.`)
} else if (subcmd === 'non' && args[1] === 'all') {
listTarget = pending.map(p => p.jid)
await mell.groupRequestParticipantsUpdate(m.chat, listTarget, 'reject')
reply(`Berhasil menolak ${listTarget.length} orang.`)
} else if (!isNaN(subcmd)) {
let jumlah = parseInt(subcmd)
listTarget = pending.slice(0, jumlah).map(p => p.jid)
await mell.groupRequestParticipantsUpdate(m.chat, listTarget, 'approve')
reply(`Berhasil menyetujui ${listTarget.length} orang.`)
} else if (subcmd === 'non' && args[1] === '1p') {
listTarget = pending.slice(0, 10).map(p => p.jid)
await mell.groupRequestParticipantsUpdate(m.chat, listTarget, 'reject')
reply(`Berhasil menolak ${listTarget.length} orang.`)
} else {
reply(`Perintah tidak dikenali.\nContoh:\n• *.acc all*\n• *.acc 10*\n• *.acc non all*\n• *.acc non 10*`)
}
}
break
case 'add': {
  if (!m.isGroup) return reply('Hanya bisa digunakan di grup.')
  if (!isBotAdmins) return reply('Bot harus admin.')
  if (!isAdmins) return reply('Hanya admin yang bisa menambahkan.')

  if (!text) return reply('Contoh:\n.add 628xxxxxxx')

  let nomor = text.replace(/\D/g, '')
  let jid = nomor + '@s.whatsapp.net'

  await mell.groupParticipantsUpdate(m.chat, [jid], 'add')
  reply(`✅ Menambahkan ${nomor}`, { mentions: [jid] })
}
break
 case 'invite': {
  if (!m.isGroup) return reply('Fitur ini hanya untuk dalam grup.')
  if (!isBotAdmins) return reply('Bot harus admin untuk kirim undangan.')
  if (!isAdmins) return reply('Hanya admin grup yang bisa kirim undangan.')

  if (!text) return reply('Contoh:\n.invite 628xxxxxx')

  let nomor = text.replace(/\D/g, '')
  let jid = nomor + '@s.whatsapp.net'

  try {
    let link = await mell.groupInviteCode(m.chat)
    let url = `https://chat.whatsapp.com/${link}`

    await mell.sendMessage(jid, {
      text: `👋 Kamu diundang masuk grup:\n${url}`
    })

    reply(`✅ Link undangan dikirim ke @${nomor}`, { mentions: [jid] })

  } catch (e) {
    console.error(e)
    reply('❌ Gagal mengirim undangan.')
  }
}
break
case 'status':{
const status = antilinkDB[m.chat] ? '✅ AKTIF' : '❌ NONAKTIF';

reply(`
berikut status nya

ANTILINK:${status}`)
}

break
case 'antilink': {
  if (!m.isGroup) return reply('❌ Fitur ini hanya untuk grup.');
  if (!isAdmins) return reply('❌ Hanya admin yang bisa mengatur fitur ini.');
  
  if (!text) {
    const status = antilinkDB[m.chat] ? '✅ AKTIF' : '❌ NONAKTIF';
    return reply(`📛 Status Antilink untuk grup ini:\n→ ${status}\n\nKetik *.antilink on* untuk aktifkan\nKetik *.antilink off* untuk nonaktifkan`);
  }

  if (text === 'on') {
    if (antilinkDB[m.chat]) return reply('⚠️ Antilink sudah aktif!');
    antilinkDB[m.chat] = true;
    fs.writeFileSync('./database/antilink.json', JSON.stringify(antilinkDB, null, 2));
    return reply('✅ Antilink berhasil diaktifkan!');
  } else if (text === 'off') {
    if (!antilinkDB[m.chat]) return reply('⚠️ Antilink sudah nonaktif!');
    delete antilinkDB[m.chat];
    fs.writeFileSync('./database/antilink.json', JSON.stringify(antilinkDB, null, 2));
    return reply('✅ Antilink berhasil dinonaktifkan!');
  } else {
    return reply('❌ Pilihan tidak valid!\nGunakan: *.antilink on* atau *.antilink off*');
  }
}
break
case 'kick': case 'dor': {
 if (!isGroup) return mell.sendMessage(from, { text: 'Fitur ini hanya bisa digunakan di dalam grup!' }, { quoted: m })
 if (!isAdmins && isCreator) return reply(mess.admin)
 if (!isBotAdmins) return mell.sendMessage(from, { text: 'Bot bukan admin bro!' }, { quoted: m })

 let target
 if (m.quoted) {
 target = m.quoted.sender
 } else if (q) {
 target = q.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
 } else {
 return mell.sendMessage(from, { text: 'Tag member atau reply chat yang mau dikeluarkan!' }, { quoted: m })
 }

 await mell.groupParticipantsUpdate(from, [target], 'remove')
 mell.sendMessage(from, { text: `✅ Berhasil mengeluarkan @${target.split('@')[0]}`, mentions: [target] }, { quoted: m })
}
break;

case 'totag': {
if (!isAdmins) return reply(mess.admin)
if (!m.isGroup) return reply(mess.group)
				if (!m.quoted) return reply(`Reply pesan dengan caption ${prefix + command}`)
				delete m.quoted.chat
				await mell.sendMessage(m.chat, { forward: m.quoted.fakeObj, mentions: m.metadata.participants.map(a => a.id) })
			}
			break


case 'tagall': {
if (!isAdmins) return reply(mess.admin)
if (!m.isGroup) return
let teks = `══✪〘 *👥 Tag All* 〙✪══
 ➲ *Pesan : ${q ? q : 'kosong'}*\n\n`
for (let mem of participants) {
teks += `⭔ @${mem.id.split('@')[0]}\n`
}
mell.sendMessage(m.chat, { text: teks, mentions: participants.map(a => a.id) }, { quoted:m })
}
db.data.users[m.sender].exp += await randomNomor(60)
break


 case 'hidetag': case 'h': {
  if (!isPremium) return reply(mess.premium)
  if (!isCreator && !isAdmins) return reply(mess.admin)
  if (!isGroup) return reply(mess.group)

  if (!q) return reply('Masukkan pesan untuk dikirim.')

  if (/^\s*\.\w+/m.test(q)) return reply('Tidak boleh mengirim perintah melalui hidetag!')

  await mell.sendMessage(from, {
    text: q,
    mentions: participants.map(a => a.id)
  }, { quoted: m })
}
break
l

case 'buka':
case 'open':
 if (!isGroup) return mell.sendMessage(from, { text: 'Fitur ini hanya bisa digunakan di dalam grup.' }, { quoted: m })
 if (!isAdmins) return mell.sendMessage(from, { text: 'Fitur ini hanya bisa digunakan oleh admin grup.' }, { quoted: m })
 if (!isBotAdmins) return mell.sendMessage(from, { text: 'Bot harus menjadi admin untuk menggunakan fitur ini.' }, { quoted: m })

 await mell.groupSettingUpdate(from, 'not_announcement') // Buka grup
 mell.sendMessage(from, { text: mess.buka }, { quoted: m })
 break

case 'tutup':
case 'close':
 if (!isGroup) return mell.sendMessage(from, { text: 'Fitur ini hanya bisa digunakan di dalam grup.' }, { quoted: m })
 if (!isAdmins) return mell.sendMessage(from, { text: 'Fitur ini hanya bisa digunakan oleh admin grup.' }, { quoted: m })
 if (!isBotAdmins) return mell.sendMessage(from, { text: mess.tutup }, { quoted: m })

 await mell.groupSettingUpdate(from, 'announcement') // Tutup grup
 mell.sendMessage(from, { text: mess.tutup }, { quoted: m })
 break


case 'closetime':
 if (!isGroup) return reply(mess.group);
 if (!isAdmins && !isCreator)
 return reply(mess.admins);
 if (!isBotAdmins) return reply(mess.botAdmin);
 if (args[1] == "detik") {
 var timer = args[0] * `1000`;
 } else if (args[1] == "menit") {
 var timer = args[0] * `60000`;
 } else if (args[1] == "jam") {
 var timer = args[0] * `3600000`;
 } else if (args[1] == "hari") {
 var timer = args[0] * `86400000`;
 } else {
 return reply("*pilih:*\ndetik\nmenit\njam\n\n*contoh*\n10 detik");
 }
 reply(`Close time ${q} dimulai dari sekarang`);
 setTimeout(() => {
 var nomor = m.participant;
 const close = `*Tepat waktu* grup ditutup oleh admin\nsekarang hanya admin yang dapat mengirim pesan`;
 mell.groupSettingUpdate(m.chat, "announcement");
 reply(close);
 }, timer);
 break;
 case 'opentime':
 if (!isGroup) return reply(mess.group);
 if (!isAdmins && !isCreator)
 return reply(mess.admins);
 if (!isBotAdmins) return reply(mess.botAdmin);
 if (args[1] == "detik") {
 var timer = args[0] * `1000`;
 } else if (args[1] == "menit") {
 var timer = args[0] * `60000`;
 } else if (args[1] == "jam") {
 var timer = args[0] * `3600000`;
 } else if (args[1] == "hari") {
 var timer = args[0] * `86400000`;
 } else {
 return reply("*pilih:*\ndetik\nmenit\njam\n\n*contoh*\n10 detik");
 }
 reply(`Open time ${q} dimulai dari sekarang`);
 setTimeout(() => {
 var nomor = m.participant;
 const open = `*Tepat waktu* grup dibuka oleh admin\n sekarang member dapat mengirim pesan`;
 mell.groupSettingUpdate(m.chat, "not_announcement");
 reply(open);
 }, timer);
 db.data.users[m.sender].exp += await randomNomor(60)
 break;
 case 'promote': case 'pm': {
  if (!m.isGroup) return reply('❌ Perintah ini hanya bisa digunakan di dalam grup!')
  if (!isBotAdmins && !isCreator) return reply(mess.botadmin)
  if (!isAdmins) return reply('❌ Perintah ini hanya bisa digunakan oleh admin grup!')

  const users = m.mentionedJid[0]
    ? [m.mentionedJid[0]]
    : m.quoted
    ? [m.quoted.sender]
    : text
    ? [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
    : []

  if (users.length === 0) return reply('❌ Tag atau reply pengguna yang ingin dijadikan admin.')

  try {
    await mell.groupParticipantsUpdate(m.chat, users, 'promote')
    reply(`✅ Berhasil mempromosikan @${users[0].split('@')[0]} menjadi admin.`, { mentions: users })
  } catch (e) {
    console.log(e)
    reply('❌ Gagal mempromosikan. Mungkin user tidak ada dalam grup.')
  }
}
break

case 'demote': case 'dm': {
  if (!m.isGroup) return reply('❌ Perintah ini hanya bisa digunakan di dalam grup!')
  if (!isBotAdmins) return reply('❌ Bot harus menjadi admin untuk menggunakan perintah ini!')
  if (!isAdmins && !isCreator) return reply(mess.admin)

  const users = m.mentionedJid[0]
    ? [m.mentionedJid[0]]
    : m.quoted
    ? [m.quoted.sender]
    : text
    ? [text.replace(/[^0-9]/g, '') + '@s.whatsapp.net']
    : []

  if (users.length === 0) return reply('❌ Tag atau reply pengguna yang ingin dicopot sebagai admin.')

  try {
    await mell.groupParticipantsUpdate(m.chat, users, 'demote')
    reply(`✅ Berhasil mencopot admin @${users[0].split('@')[0]}.`, { mentions: users })
  } catch (e) {
    console.log(e)
    reply('❌ Gagal mencopot admin. Mungkin user tidak ada dalam grup.')
  }
}
break
//BATAS FITUR GROUP

case 'ping': {
function runtime(seconds) {
    seconds = Number(seconds);
    let d = Math.floor(seconds / (3600 * 24));
    let h = Math.floor(seconds % (3600 * 24) / 3600);
    let m = Math.floor(seconds % 3600 / 60);
    let s = Math.floor(seconds % 60);
    return `${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
  }
    const used = process.memoryUsage();
    const cpus = os.cpus().map(cpu => {
        cpu.total = Object.keys(cpu.times).reduce((last, type) => last + cpu.times[type], 0);
        return cpu;
    });

    const cpu = cpus.reduce((last, cpu, _, { length }) => {
        last.total += cpu.total;
        last.speed += cpu.speed / length;
        last.times.user += cpu.times.user;
        last.times.nice += cpu.times.nice;
        last.times.sys += cpu.times.sys;
        last.times.idle += cpu.times.idle;
        last.times.irq += cpu.times.irq;
        return last;
    }, {
        speed: 0,
        total: 0,
        times: {
            user: 0,
            nice: 0,
            sys: 0,
            idle: 0,
            irq: 0
        }
    });

    let timestamp = speed();
    let latensi = speed() - timestamp;
    let neww = performance.now();
    let oldd = performance.now();

    let respon = `
*㆔ Response Speed:* ${latensi.toFixed(4)} _Second_  
ㆳ ${(oldd - neww).toFixed(2)} _Milliseconds_  
ㆳ *Runtime:* ${runtime(process.uptime())}

┌───────────────── •
│ *Info Server ㇀*  
│ *RAM:* ${formatp(os.totalmem() - os.freemem())} / ${formatp(os.totalmem())}
└───────────────── •

ㇴ *NodeJS Memory Usage*  
${Object.keys(used)
    .map((key, _, arr) => `> ${key.padEnd(Math.max(...arr.map(v => v.length)), ' ')}: ${formatp(used[key])}`)
    .join('\n')}

${cpus[0] ? `ㆫ *Total CPU Usage*  
\`${cpus[0].model.trim()} (${cpu.speed} MHz)\`
${Object.keys(cpu.times)
    .map(type => `> *${(type + '*').padEnd(6)} : ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`)
    .join('\n')}

ㇴ *CPU Core(s) Usage (${cpus.length} Core CPU)*  
${cpus
    .map(
        (cpu, i) => `> [ ${i + 1} ] ${cpu.model.trim()} (${cpu.speed} MHz)  
${Object.keys(cpu.times)
    .map(type => `- *${(type + '*').padEnd(6)} : ${(100 * cpu.times[type] / cpu.total).toFixed(2)}%`)
    .join('\n')}`
    )
    .join('\n\n')}` : ''}
`;

    reply(respon);
}
break;

case 'runtime': {
  function runtime(seconds) {
    seconds = Number(seconds);
    let d = Math.floor(seconds / (3600 * 24));
    let h = Math.floor(seconds % (3600 * 24) / 3600);
    let m = Math.floor(seconds % 3600 / 60);
    let s = Math.floor(seconds % 60);
    return `${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
  }
  reply(`🤖 Bot Aktif Selama: ${runtime(process.uptime())}`)
}
break;

 case 'pinlens': {
 if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    try {
        const q = m.quoted ? m.quoted : m;
        const mime = (q.msg || q).mimetype || '';
        
        if (!mime.startsWith('image/')) {
            reply('Kirim/reply gambar dengan caption .pinlens');
            break;
        }
        
        await mell.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });
        
        const buffer = await q.download();
        const FormData = require('form-data');
        const form = new FormData();
        
        // Form data setup
        form.append('camera_type', '0');
        form.append('source_type', '1');
        form.append('video_autoplay_disabled', '0');
        form.append('page_size', '15');
        form.append('fields', 'storypinvideoblock.{block_type,video_signature,block_style,video[V_HLSV3_MOBILE, V_DASH_HEVC, V_HEVC_MP4_T1_V2, V_HEVC_MP4_T2_V2, V_HEVC_MP4_T3_V2, V_HEVC_MP4_T4_V2, V_HEVC_MP4_T5_V2],type},storypinimageblock.{image_signature,block_type,block_style,type},linkblock.{image_signature,src_url,normalized_url,block_type,image[345x],text,type,canonical_url},domain.{official_user()},collectionpinitem.{image_signature,images,dominant_color,link,pin_id,title},collectionpin.{root_pin_id,item_data},userwebsite.{official_user()},storypindata.{has_affiliate_products,static_page_count,pages_preview,metadata(),page_count,has_product_pins,total_video_duration},storypinpage.{layout,image_signature,video_signature,blocks,image_signature_adjusted,video[V_HLSV3_MOBILE, V_DASH_HEVC, V_HEVC_MP4_T1_V2, V_HEVC_MP4_T2_V2, V_HEVC_MP4_T3_V2, V_HEVC_MP4_T4_V2, V_HEVC_MP4_T5_V2],style,id,type,music_attributions,should_mute},pincarouseldata.{index,id,rich_summary(),rich_metadata(),carousel_slots},pincarouselslot.{rich_summary,item_id,domain,android_deep_link,link,details,images[345x,750x],id,ad_destination_url,title,rich_metadata},pin.{comment_count,is_eligible_for_related_products,shopping_flags,pinner(),promoted_is_lead_ad,ad_match_reason,destination_url_type,promoted_quiz_pin_data,promoted_is_showcase,type,carousel_data(),image_crop,story_pin_data_id,call_to_create_responses_count,promoted_is_removable,is_owned_by_viewer,digital_media_source_type,auto_alt_text,id,ad_destination_url,embed,ad_group_id,rich_summary(),grid_title,native_creator(),cacheable_id,source_interest(),is_native,has_variants,promoted_is_auto_assembled,is_premiere,is_eligible_for_web_closeup,promoted_is_quiz,done_by_me,closeup_description,creative_enhancement_slideshow_aspect_ratio,promoted_android_deep_link,is_oos_product,is_video,reaction_by_me,promoted_is_catalog_carousel_ad,dominant_color,virtual_try_on_type,promoted_is_sideswipe_disabled,domain,call_to_action_text,is_stale_product,link_domain(),music_attributions,collection_pin(),shopping_mdl_browser_type,is_promoted,ad_data(),recommendation_reason,ad_targeting_attribution(),link,sponsorship,is_unsafe,is_hidden,description,created_at,link_user_website(),title,is_cpc_ad,is_scene,image_signature,total_reaction_count,promoted_is_max_video,is_eligible_for_pre_loved_goods_label,tracking_params,alt_text,dpa_creative_type,promoted_lead_form(),is_eligible_for_pdp,is_visualization_enabled,is_unsafe_for_comments,is_call_to_create,ip_eligible_for_stela,dark_profile_link,via_pinner,is_downstream_promotion,promoter(),reaction_counts,should_open_in_stream,shuffle(),aggregated_pin_data(),is_repin,videos(),top_interest,category,story_pin_data(),should_mute,board(),is_virtual_try_on},user.{country,gender,type,age_in_years,follower_count,explicitly_followed_by_me,is_default_image,is_under_16,is_under_18,save_behavior,is_partner,id,is_verified_merchant,first_name,should_default_comments_off,show_creator_profile,last_name,avatar_color_index,is_private_profile,custom_gender,partner(),full_name,allow_idea_pin_downloads,image_medium_url,username,should_show_messaging,vto_beauty_access_status},board.{is_collaborative,collaborating_users(),created_at,privacy,should_show_shop_feed,type,is_ads_only,url,image_cover_url,layout,collaborated_by_me,followed_by_me,should_show_board_collaborators,owner(),name,collaborator_invites_enabled,action,section_count,id,category},video.{duration,id,video_list[V_HLSV3_MOBILE, V_DASH_HEVC]},richpinproductmetadata.{label_info,offers,additional_images,has_multi_images,shipping_info,offer_summary,item_set_id,item_id,name,id,type,brand},aggregatedpindata.{is_shop_the_look,comment_count,collections_header_text,is_stela,has_xy_tags,pin_tags,did_it_data,catalog_collection_type,slideshow_collections_aspect_ratio,aggregated_stats,id,is_dynamic_collections,pin_tags_chips},shuffle.{source_app_type_detailed,id},pin.images[200x,236x,736x,290x],storypinimageblock.image[200x,236x,736x,290x],storypinpage.image[200x,236x,736x,290x,1200x],storypinpage.image_adjusted[200x,236x,736x,290x,1200x]');
        form.append('image', buffer, `pin_${Date.now()}.jpg`);

        // Make API request
        const axios = require('axios');
        const { data } = await axios.post('https://api.pinterest.com/v3/visual_search/lens/search/', form, {
            headers: {
                ...form.getHeaders(),
                'accept-encoding': 'gzip',
                'accept-language': 'id-ID',
                authorization: 'Bearer pina_AEATFWAVACTX4BAAGCABWDKDXW24RFYBABHO2LQZE7QWDFBYK7SBZDSEAAEEFCNZWYXAMRAB6RUKR5JMDUIGIZHZXDDXLWQA',
                'user-agent': 'Pinterest for Android/12.46.2 (Redmi Note 4; 10)',
                'x-node-id': 'true',
                'x-pinterest-app-type-detailed': '3',
                'x-pinterest-appstate': 'active'
            }
        });

        // Process results
        const results = data.data.slice(0, 15).map(pin => {
            const isVideo = !!(pin.videos || pin.story_pin_data?.pages_preview?.[0]?.video);
            const mediaUrl = isVideo 
                ? pin.videos?.video_list?.V_HEVC_MP4_T5_V2?.url || pin.story_pin_data?.pages_preview?.[0]?.video?.video_list?.V_HEVC_MP4_T5_V2?.url
                : pin.images?.['736x']?.url || pin.story_pin_data?.pages_preview?.[0]?.image?.images?.originals?.url;

            return {
                title: pin.title || pin.grid_title || 'No Title',
                type: isVideo ? 'Video' : 'Image',
                creator: pin.native_creator?.username || 'Unknown',
                url: `https://pinterest.com/pin/${pin.id}/`,
                mediaUrl,
                saves: pin.aggregated_pin_data?.aggregated_stats?.saves || 0,
                description: pin.description || ''
            };
        });
        
        // Send results
        for (const [i, res] of results.entries()) {
            const text = `*[RESULT KE-${i + 1}]*
${res.title}\n
Type : ${res.type}
Creator : ${res.creator}
Total Saves : ${res.saves}
Description : ${res.description}
Link : ${res.url}`;

            if (res.mediaUrl) {
                if (res.type === 'Video') {
                    await mell.sendMessage(m.chat, { 
                        video: { url: res.mediaUrl }, 
                        caption: text 
                    }, { quoted: m });
                } else {
                    await mell.sendMessage(m.chat, { 
                        image: { url: res.mediaUrl }, 
                        caption: text 
                    }, { quoted: m });
                }
                await new Promise(resolve => setTimeout(resolve, 100));
            } else {
                await reply(text);
            }
        }

        await mell.sendMessage(m.chat, { react: { text: '✅', key: m.key } });

    } catch (e) {
        console.error('PinLens Error:', e);
        reply(`❌ Error: ${e.message}`);
    }
    }
    db.data.users[m.sender].limit -= 1
    break;
    
case 'hdvideo':
case 'hdvid': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    try {

        const ffmpeg = require('fluent-ffmpeg');
        const ffmpegStatic = require('ffmpeg-static');
        const fs = require('fs');
        const path = require('path');
        const os = require('os');

        if (!ffmpegStatic) throw "❌ FFmpeg belum terinstall! (sudo apt install ffmpeg)";

        const qualityMap = {
            '720p': { width: 1280, height: 720, crf: 23 },
            '1080p': { width: 1920, height: 1080, crf: 22 },
            '2k': { width: 2560, height: 1440, crf: 20 },
            '4k': { width: 3840, height: 2160, crf: 18 },
            'default': { width: 1280, height: 720, crf: 23 } 
        };

        // Ambil argumen (contoh: .hdvid 1080p)
        const inputQuality = args[0]?.toLowerCase();
        const quality = qualityMap[inputQuality] || qualityMap['default'];
        const q = m.quoted || m;
        const mime = q.mimetype || '';
        if (!mime.includes('video')) throw "❌ Reply video yang ingin diconvert!\n dengan caption\n.hdvid 720\n\nPILIHAN RESOLUSI\n720p\n1080p\n2k\n4k";

        await reply(`⏳ Memproses video ${inputQuality || '720p'}...`);

        const videoBuffer = await q.download();
        const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'bot-'));
        const inputPath = path.join(tempDir, 'input.mp4');
        const outputPath = path.join(tempDir, 'output.mp4');
        fs.writeFileSync(inputPath, videoBuffer);

        await new Promise((resolve, reject) => {
            ffmpeg(inputPath)
                .setFfmpegPath(ffmpegStatic)
                .videoCodec('libx264')
                .audioCodec('aac')
                .size(`${quality.width}x?`)
                .aspect('16:9')
                .videoBitrate('5000k')
                .outputOptions([
                    `-crf ${quality.crf}`,
                    '-preset fast',
                    '-profile:v high',
                    '-movflags +faststart',
                    '-pix_fmt yuv420p',
                    '-maxrate 8000k',
                    '-bufsize 16000k'
                ])
                .on('start', (cmd) => console.log('Executing:', cmd))
                .on('progress', (progress) => console.log(`Processing: ${progress.timemark}`))
                .on('end', () => {
                    console.log('Conversion finished');
                    resolve();
                })
                .on('error', (err) => {
                    console.error('Error:', err);
                    reject(err);
                })
                .save(outputPath);
        });
        await mell.sendMessage(m.chat, {
            video: fs.readFileSync(outputPath),
            caption: `✅ Berhasil di-convert ke ${inputQuality || '720p'}!`,
            mentions: [m.sender]
        }, { quoted: m });

    } catch (err) {
        console.error(err);
        reply(`❌ Error: ${err.message || err}`);
    } finally {
        // Cleanup
        if (tempDir && fs.existsSync(tempDir)) {
            fs.rmSync(tempDir, { recursive: true });
        }
    }
    db.data.users[m.sender].limit -= 1
    break;
}
case "hytam": case "hitamkan": case "hytamkan": {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!/image/.test(mime)) return m.reply("Reply gambar yang mau dihitamin dengan caption *hytam*");

 const mediaPath = await mell.downloadAndSaveMediaMessage(qmsg);
 const buffer = fs.readFileSync(mediaPath);
 const base64Image = buffer.toString("base64");

 try {
const axios = require('axios');
 const response = await axios({
 url: "https://negro.consulting/api/process-image",
 method: "POST",
 data: {
 filter: "hitam",
 imageData: "data:image/png;base64," + base64Image
 }
 });

 const resultBuffer = Buffer.from(response.data.processedImageUrl.replace("data:image/png;base64,", ""), "base64");
 await mell.sendMessage(m.chat, { image: resultBuffer, caption: `Selesai, pake filter *hitam*` }, { quoted: m });

 fs.unlinkSync(mediaPath);
 } catch (err) {
 console.log(err);
 m.reply("Gagal memproses gambar.");
 }
}
db.data.users[m.sender].limit -= 1
break;
case 'removebg':
case 'rbg': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.quoted && !/image/.test(m.mimetype)) return reply('📸 Kirim atau reply gambar untuk dihapus background-nya.')

  reply('⏳ Menghapus background...')

  try {
    const axios = require('axios')
    const FormData = require('form-data')

    async function uploadUguu(buffer, filename = 'image.png') {
      const form = new FormData()
      form.append('files[]', buffer, { filename })

      const { data } = await axios.post('https://uguu.se/upload.php', form, {
        headers: form.getHeaders()
      })

      const url = data?.files?.[0]?.url
      if (!url) throw '❌ Upload ke uguu gagal'
      return url
    }

    async function removeBackgroundMosyne(buffer) {
      const imageUrl = await uploadUguu(buffer)
      const headers = {
        accept: 'application/json, text/plain, */*',
        'content-type': 'application/json',
        origin: 'https://mosyne.ai',
        referer: 'https://mosyne.ai/ai/remove-bg',
        'user-agent': 'Mozilla/5.0'
      }

      const user_id = 'user_test'
      const { data } = await axios.post(
        'https://mosyne.ai/api/remove_background',
        { image: imageUrl, user_id },
        { headers }
      )

      if (!data.id) throw '❌ Gagal mendapatkan ID remove background'

      const checkPayload = { id: data.id, type: 'remove_background', user_id }

      for (let i = 0; i < 30; i++) {
        await new Promise(res => setTimeout(res, 2000))
        const { data: status } = await axios.post(
          'https://mosyne.ai/api/status',
          checkPayload,
          { headers }
        )

        if (status.status === 'COMPLETED' && status.image) return status.image
        if (status.status === 'FAILED') throw '❌ Proses remove background gagal'
      }

      throw '⏱️ Timeout proses remove background'
    }

    async function upscaleMosyne(url) {
      const headers = {
        accept: 'application/json, text/plain, */*',
        'content-type': 'application/json',
        origin: 'https://mosyne.ai',
        referer: 'https://mosyne.ai/ai/upscaling',
        'user-agent': 'Mozilla/5.0'
      }

      const user_id = 'user_test'
      const { data } = await axios.post(
        'https://mosyne.ai/api/upscale',
        { image: url, user_id },
        { headers }
      )

      if (!data.id) throw '❌ Gagal mendapatkan ID upscale'

      const checkPayload = { id: data.id, type: 'upscale', user_id }

      for (let i = 0; i < 30; i++) {
        await new Promise(res => setTimeout(res, 2000))
        const { data: status } = await axios.post(
          'https://mosyne.ai/api/status',
          checkPayload,
          { headers }
        )

        if (status.status === 'COMPLETED' && status.image) return status.image
        if (status.status === 'FAILED') throw '❌ Proses upscale gagal'
      }

      throw '⏱️ Timeout proses upscale'
    }

    // Ambil media
    const quoted = m.quoted ? m.quoted : m
    const mime = quoted.mimetype || ''
    if (!/image/.test(mime)) return reply('❗ File bukan gambar.')

    const media = await mell.downloadMediaMessage(quoted)

    const removedBgUrl = await removeBackgroundMosyne(media)

    reply('📈 Meng-HD-kan gambar, tunggu sebentar...')

    const upscaledUrl = await upscaleMosyne(removedBgUrl)

    await mell.sendMessage(m.chat, {
      image: { url: upscaledUrl },
      caption: '✅ Background dihapus dan sudah di-HD-kan!',
    }, { quoted: m })

  } catch (e) {
    console.log(e)
    reply(`❌ Terjadi kesalahan:\n${e?.message || e}`)
  }
}
  db.data.users[m.sender].limit -= 1
break

case "rvo": {
if (!isAdmins) return reply('LU JANGAN AMBIL FOTO ORANG GITU JIR GW BUAT JADI FITUR KHUSUS ADMIN KARENA BERTANGGUNG JAWAB')
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    if (!m.quoted) return m.reply(
        `*❌Syntax Error!!*
*Example:* reply ViewOnce with caption ${prefix + command}`);
    try {
        let buffer = await m.quoted.download();
        let type = m.quoted.mtype;
        let sendOptions = { quoted: m };
        let caption = "Done Nih Hasil Rvo Ny";

        if (type === "videoMessage") {
            await mell.sendMessage(m.chat, { video: buffer, caption }, sendOptions);
        } else if (type === "imageMessage") {
            await mell.sendMessage(m.chat, { image: buffer, caption }, sendOptions);
        } else if (type === "audioMessage") {
            await mell.sendMessage(m.chat, {
                audio: buffer,
                mimetype: "audio/mpeg",
                ptt: m.quoted.ptt || false
            }, sendOptions);
        } else {
            return m.reply("❌ Media View Once tidak didukung.");
        }
    } catch (err) {
        console.error(err);
    }
}
db.data.users[m.sender].limit -= 1
break;

case 'tosdm':
case 'tosdmtinggi': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    if (!m.quoted || !m.quoted.mtype.includes('image')) {
        return reply(`📌 Reply gambar dengan caption *${prefix + command}*`);
    }

    try {
        const axios = require('axios');
        const FormData = require('form-data');

        const startTime = Date.now();
        await mell.sendMessage(m.chat, { react: { text: "⏳", key: m.key } });
        await reply('⚡ Sedang memproses...');

        // Download gambar
        const media = await m.quoted.download();
        const form = new FormData();
        form.append('reqtype', 'fileupload');
        form.append('fileToUpload', media, {
            filename: 'upload.jpg',
            contentType: 'image/jpeg'
        });

        // Upload ke catbox
        const upload = await axios.post('https://catbox.moe/user/api.php', form, {
            headers: form.getHeaders(),
            timeout: 30000
        });

        const catboxUrl = upload.data;
        if (!catboxUrl.startsWith('http')) throw new Error('Upload gagal, URL tidak valid');

        // Proses ke API peningkat kualitas
        const apiUrl = `https://zenzxz.dpdns.org/maker/tosdmtinggi?url=${encodeURIComponent(catboxUrl)}`;
        const response = await axios.get(apiUrl, { responseType: 'arraybuffer' });

        const processTime = (Date.now() - startTime) / 1000;

        await mell.sendMessage(
            m.chat,
            {
                image: Buffer.from(response.data),
                caption: `✅ Berhasil dalam ${processTime} detik\n🔗 ${catboxUrl}`
            },
            { quoted: m }
        );
    } catch (e) {
        console.error('Gagal:', e);
        reply(`❌ Gagal: ${e.message || e}`);
    }
}
db.data.users[m.sender].limit -= 1
break;

case 'tocomix':
case 'comic':
case 'tocomic': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    try {

        if (!m.quoted || !m.quoted.mimetype || !m.quoted.mimetype.startsWith('image')) {
            return m.reply('❌ Mohon reply gambar yang ingin diubah ke format comic!')
        }

        m.reply('⏳ Sedang memproses gambar...')

        const axios = require('axios')
        const FormData = require('form-data')
        const fs = require('fs')
        const { fromBuffer } = require('file-type')
        const media = await m.quoted.download()
        const fileType = await fromBuffer(media)
        if (!fileType) throw new Error('Format gambar tidak dikenali')


        const catboxForm = new FormData()
        catboxForm.append('reqtype', 'fileupload')
        catboxForm.append('userhash', '')
        catboxForm.append('fileToUpload', media, {
            filename: `comic-input.${fileType.ext}`,
            contentType: fileType.mime
        })

        const catboxRes = await axios.post('https://catbox.moe/user/api.php', catboxForm, {
            headers: catboxForm.getHeaders()
        })
        const imageUrl = catboxRes.data.trim()

        if (!imageUrl.startsWith('http')) throw new Error('Gagal upload ke Catbox')


        const comicForm = new FormData()
        comicForm.append('hidden_image_width', '1712')
        comicForm.append('hidden_image_height', '2560')
        comicForm.append('upload_file', media, {
            filename: `comic-input.${fileType.ext}`,
            contentType: fileType.mime
        })
        comicForm.append('brightness', '50')
        comicForm.append('line_size', '2')
        comicForm.append('screentone', 'true')

        const id = Math.random().toString(36).substring(2, 15)
        const uploadUrl = `https://tech-lagoon.com/canvas/image-to-comic?id=${id}&new_file=true`

        const uploadRes = await axios.post(uploadUrl, comicForm, {
            headers: {
                ...comicForm.getHeaders(),
                'origin': 'https://tech-lagoon.com',
                'referer': 'https://tech-lagoon.com/imagechef/en/image-to-comic.html',
                'x-requested-with': 'XMLHttpRequest',
                'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36  (KHTML, like Gecko) Chrome/114.0.0.0 Safari/537.36'
            },
        })

        if (!Array.isArray(uploadRes.data)) {
            throw new Error('Gagal memproses gambar ke comic')
        }

        const [resId, filename] = uploadRes.data
        const n = Math.floor(Math.random() * 9000 + 1000)
        const hasil = `https://tech-lagoon.com/imagechef/image-to-comic/${resId}?n=${n}`


        await mell.sendMessage(m.chat, {
            image: { url: hasil },
            caption: `🎨 *Hasil Comic Converter* 🎨\n\nGambar berhasil diubah ke format komik!`
        }, { quoted: m })

    } catch (error) {
        console.error('Error:', error)
        m.reply(`❌ Gagal memproses gambar: ${error.message}`)
    }
    db.data.users[m.sender].limit -= 1
    break;
}

case 'hd': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
const FormData = require('form-data')

    class IllariaUpscaler {
        constructor() {
            this.api_url = 'https://thestinger-ilaria-upscaler.hf.space/gradio_api'
            this.file_url = 'https://thestinger-ilaria-upscaler.hf.space/gradio_api/file='
        }
 
        generateSession() {
            return Math.random().toString(36).substring(2)
        }
 
        async upload(buffer) {
            const upload_id = this.generateSession()
            const orig_name = `rynn_${Date.now()}.jpg`
            const form = new FormData()
            form.append('files', buffer, orig_name)
            const { data } = await axios.post(`${this.api_url}/upload?upload_id=${upload_id}`, form, {
                headers: form.getHeaders()
            })
            return {
                orig_name,
                path: data[0],
                url: `${this.file_url}${data[0]}`
            }
        }
 
        async process(buffer, options = {}) {
            const {
                model = 'RealESRGAN_x4plus',
                denoice_strength = 0.5,
                resolution = 4,
                fase_enhancement = false
            } = options
 
            const _model = ['RealESRGAN_x4plus', 'RealESRNet_x4plus', 'RealESRGAN_x4plus_anime_6B', 'RealESRGAN_x2plus', 'realesr-general-x4v3']
 
            if (!Buffer.isBuffer(buffer)) throw new Error('Image buffer is required')
            if (!_model.includes(model)) throw new Error(`Available models: ${_model.join(', ')}`)
            if (denoice_strength > 1) throw new Error('Max denoice strength: 1')
            if (resolution > 6) throw new Error('Max resolution: 6')
            if (typeof fase_enhancement !== 'boolean') throw new Error('Fase enhancement must be boolean')
 
            const image_url = await this.upload(buffer)
            const session_hash = this.generateSession()
 
            await axios.post(`${this.api_url}/queue/join?`, {
                data: [
                    {
                        path: image_url.path,
                        url: image_url.url,
                        orig_name: image_url.orig_name,
                        size: buffer.length,
                        mime_type: 'image/jpeg',
                        meta: { _type: 'gradio.FileData' }
                    },
                    model,
                    denoice_strength,
                    fase_enhancement,
                    resolution
                ],
                event_data: null,
                fn_index: 1,
                trigger_id: 20,
                session_hash: session_hash
            })
 
            const { data } = await axios.get(`${this.api_url}/queue/data?session_hash=${session_hash}`)
            const lines = data.split('\n\n')
            for (const line of lines) {
                if (line.startsWith('data:')) {
                    const d = JSON.parse(line.substring(6))
                    if (d.msg === 'process_completed') return d.output.data[0].url
                }
            }
 
            throw new Error('Process failed')
        }
    }
 
    try {
        const q = m.quoted ? m.quoted : m
        const mime = (q.msg || q).mimetype || ''
        if (!mime.startsWith('image/')) return reply('Mna Gamabr Nya')
        reply('Wait...')
        const media = await q.download()
        const upscaler = new IllariaUpscaler()
        const result = await upscaler.process(media, {
            model: 'RealESRGAN_x4plus',
            denoice_strength: 0.5,
            resolution: 4,
            fase_enhancement: true
        })
        await mell.sendMessage(m.chat, {
            image: { url: result },
            caption: 'Berhasil di Upscale'
        }, { quoted: m })
    } catch (e) {
        reply(e.message)
    }
}
  db.data.users[m.sender].limit -= 1
break;

///////////)BATAS DOWNLOAD DAN GABUT\\\\\\\\\\\\\\\\

case 'chaos': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  const sub = text.toLowerCase().trim()

  if (!sub || ![
    'overthinking', 'reinkarnasi', 'haluceramah', 'ramalantoxic',
    'mantan', 'bucin', 'nyindir', 'konspirasi', 'sesat'
  ].includes(sub)) {
    return reply(`🤯 *CHAOS MODE GILA*\n\nGunakan perintah:\n• chaos overthinking\n• chaos reinkarnasi\n• chaos haluceramah\n• chaos ramalantoxic\n• chaos mantan\n• chaos bucin\n• chaos nyindir\n• chaos konspirasi\n• chaos sesat`)
  }

  const pickRandom = (list) => list[Math.floor(Math.random() * list.length)]

  const data = {
    overthinking: [
      "Kenapa air mata asin? Emang hati kita laut?",
      "Kalau otak capek, siapa yang ngasih dia cuti?",
      "Mungkin kita semua cuma NPC dan creator-nya AFK."
    ],
    reinkarnasi: [
      "Aku dulu sabun hotel, cuma dipakai sekali terus dibuang.",
      "Aku reinkarnasi dari playlist galau tahun 2012.",
      "Aku pernah jadi kentang goreng yang jatuh ke kolong mobil."
    ],
    haluceramah: [
      "Jangan buang tisu bekas nangis, itu bisa jadi jimat.",
      "Tidurlah jam 4 pagi biar mimpi kamu edgy.",
      "Kalau kamu jatuh, tandanya bumi gak suka kamu tinggi hati."
    ],
    ramalantoxic: [
      "Ramalanmu hari ini: Diabaikan oleh orang yang kamu anggap penting.",
      "Waspadai temanmu yang terlalu ramah, biasanya itu marketing MLM.",
      "Kamu bakal diingat pas butuh aja, selebihnya kayak iklan YouTube: skip."
    ],
    mantan: [
      "Semoga kamu bahagia, tapi jangan lebih dari aku.",
      "Dulu aku berjuang, sekarang aku berjuang melupakan.",
      "Kamu bukan mantan terindah, cuma mantan teraneh.",
      "Terima kasih sudah pernah singgah, meskipun cuma numpang rusak."
    ],
    bucin: [
      "Cintaku padamu seperti kuota unlimited: habis karena sistem.",
      "Kalau kamu pergi, aku bakal jadi penulis lagu galau.",
      "Sayang, kamu bukan segalanya… tapi kenapa dompetku ikut hilang?",
      "Cintamu itu kayak sinyal 3G, muncul pas gak butuh."
    ],
    nyindir: [
      "Kamu tuh kayak Wi-Fi gratis, semua orang bisa pakai.",
      "Pura-pura baik, padahal aslinya cuma takut sepi.",
      "Jangan suka ngaca, takutnya pecah karena kebenaran.",
      "Pinter banget acting-nya, main film aja napa?"
    ],
    konspirasi: [
      "Apakah tukang parkir itu anggota Illuminati lokal?",
      "Bubur diaduk itu agenda elit global biar kita berantem.",
      "Kenapa Indomie selalu enak? Mungkin ada chip kebahagiaan di dalamnya.",
      "Jangan-jangan bumi itu kotak, tapi developer-nya belum update shape-nya."
    ],
    sesat: [
      "Kalau kamu gagal, salahkan semesta. Biar elegan.",
      "Senyumlah saat susah, biar dikira orang gila dan ditinggalin masalah.",
      "Bersyukurlah, walau dompet kosong, minimal pikiran juga kosong.",
      "Jangan iri lihat sukses orang, mungkin itu cuma sewa."
    ]
  }

  const judul = {
    overthinking: "💭 *Overthinking Mode:*",
    reinkarnasi: "♻️ *Reinkarnasi Lo:*",
    haluceramah: "📿 *Ceramah Halu Hari Ini:*",
    ramalantoxic: "🧿 *Ramalan Gak Berfaedah:*",
    mantan: "💔 *Curhat Buat Mantan:*",
    bucin: "🧸 *Quotes Bucin Gak Sehat:*",
    nyindir: "🔪 *Sindiran Berdarah:*",
    konspirasi: "🕵️ *Konspirasi Malam Ini:*",
    sesat: "🔥 *Nasihat Sesat Berfaedah:*"
  }

  reply(`${judul[sub]}\n${pickRandom(data[sub])}`)
}
db.data.users[m.sender].limit -= 1
break;


case 'gila': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  const input = text.toLowerCase().trim()
  if (!input) return reply(`Pilih mode kegilaan:\n\n• sidang\n• alamatmantan\n• perasaanku\n• dimanakahkamu\n• dosakamu\n\nContoh: .gila sidang`)

  const nama = pushname || "Tanpa Nama"
  const pickRandom = list => list[Math.floor(Math.random() * list.length)]

  if (input.includes("sidang")) {
    const keputusan = [
      "Bersalah karena terlalu sayang mantan",
      "Tidak bersalah, tapi tetap dicuekin",
      "Divonis patah hati seumur hidup",
      "Bersalah karena ghosting mantan",
      "Bebas tapi kena karma cinta"
    ]
    const hukuman = [
      "Dihukum dengerin lagu galau semalaman",
      "Ditinggal pas sayang-sayangnya",
      "Dapat mimpi mantan tiap malam",
      "Jomblo abadi 🗿",
      "Ditampar kenyataan 💔"
    ]
    let hasil = `🧑‍⚖️ *SIDANG KARMA DIMULAI!*\n\n` +
                `👤 Terdakwa: *${nama}*\n` +
                `⚖️ Keputusan: *${pickRandom(keputusan)}*\n` +
                `🪦 Hukuman: *${pickRandom(hukuman)}*`
    return reply(hasil)
  }

  if (input.includes("alamat")) {
    const lokasi = ["Jl. Kenangan Lama", "Gg. Mantan Move On", "RT05 RW03 Perumahan Galau Indah", "Kosan Patah Hati No.404", "Komplek Kenangan Bersama"]
    return reply(`📍 Ditemukan! Mantan kamu sekarang tinggal di:\n*${pickRandom(lokasi)}*`)
  }

  if (input.includes("perasaan")) {
    const respon = [
      "Aku tahu kamu capek... Tapi kamu kuat kok.",
      "Kadang kamu terlihat bahagia, padahal hatimu teriak.",
      "Gak apa-apa nangis, itu bukan tanda lemah.",
      "Tenang, semua luka akan sembuh seiring waktu.",
      "Mereka gak tahu perjuanganmu, tapi aku ngerti."
    ]
    return reply(`🧠 *Analisa Perasaanmu:*\n${pickRandom(respon)}`)
  }

  if (input.includes("dimanakah")) {
    const lokasi = [
      "Di pikiran mantan yang udah bahagia 🥲",
      "Di folder WhatsApp yang udah dihapus",
      "Di dalam hati, tapi udah di-archive",
      "Di status mantan tapi gak bisa balas",
      "Di kenangan yang susah dilupain"
    ]
    return reply(`📍 Kamu sekarang berada:\n*${pickRandom(lokasi)}*`)
  }

  if (input.includes("dosa")) {
    const dosa = Math.floor(Math.random() * 100)
    const efek = [
      "Aman, cuma rebahan",
      "Stalking mantan 2x hari ini 😶",
      "Dosa medium: buka chat mantan jam 3 pagi",
      "Bahaya: kirim titik ke dia",
      "Tobat! Kamu bilang 'p' ke mantan"
    ]
    return reply(`☠️ *Pengecekan Dosa Harian*\nSkor: *${dosa}*\nStatus: *${pickRandom(efek)}*`)
  }

  return reply(`Mode tidak dikenali! Contoh: .gila sidang`)
}
db.data.users[m.sender].limit -= 1
break

case 'qtsanim': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  try {
    const { data } = await axios.get('https://api.nekorinn.my.id/random/anime-quote')
    const list = data.result

    // Pilih 1 quote secara acak dari array
    const random = list[Math.floor(Math.random() * list.length)]

    let txt = `🧠 *Anime Quote Random*\n\n`
    txt += `📺 Anime: ${random.from_anime}\n`
    txt += `👤 Karakter: ${random.char}\n`
    txt += `📺 Episode: ${random.episode}\n\n`
    txt += `💬 Quote:\n"${random.quote}"`

    await mell.sendMessage(m.chat, { text: txt }, { quoted: m })
    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply(`❌ Gagal mengambil quote anime!`)
  }
}
break


case 'waifu': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  try {
    const axios = require('axios')
    let { data } = await axios.get('https://api.nekorinn.my.id/waifuim/waifu', {
      responseType: 'arraybuffer'
    })

    await mell.sendMessage(m.chat, {
      image: Buffer.from(data)
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('Gagal mengirim gambar waifu.')
  }
  break
}

case 'ngakakbot': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!text) return reply(`List fitur:\n\n• ngatain\n• izinpacaran\n• modus\n• war\n• ketikcepat\n\nContoh: .ngakakbot ngatain`)

  const lower = text.toLowerCase()
  const user = pushname || "Tanpa Nama"

  // Fungsi pickRandom (digabung langsung)
  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)]

  // ngatain
  if (lower == 'ngatain') {
    let hinaan = [
      "Muka kamu kayak error 404",
      "Otak kamu disimpan di cloud ya?",
      "IQ kamu loading terus...",
      "Muka kamu bikin wifi lemot",
      "Kamu tuh bukti nyata AI gak mau jadi manusia",
      "Kalo kamu sepintar diam, dunia akan lebih damai"
    ]
    return reply(pickRandom(hinaan))
  }

  // izin pacaran
  if (lower == 'izinpacaran') {
    let jawaban = [
      "✅ Diizinkan pacaran asal jangan bucin!",
      "❌ Gagal! Kamu belum bayar SPP perasaan.",
      "❌ Dilarang keras, kamu terlalu galau!",
      "✅ Tapi jangan sampai lupa makan!",
      "❌ Pacaran ditolak karena mantan belum ikhlas."
    ]
    return reply(`📝 *Surat Izin Pacaran*\n\nNama: *${user}*\nStatus: ${pickRandom(jawaban)}`)
  }

  // modus
  if (lower == 'modus') {
    let modus = [
      "Eh kamu punya cermin gak? Aku mau liat masa depan bareng kamu.",
      "Pinjem buku dong... soalnya aku pengen baca masa depan kita.",
      "Kamu tahu gak? Sinyal jantung aku cuma kuat pas deket kamu.",
      "Lagi sibuk gak? Kalo enggak, kita sibuk bareng yuk!",
      "Kopi apa yang bikin baper? Kopi-ikirin kamu terus."
    ]
    return reply(pickRandom(modus))
  }

  // war
  if (lower == 'war') {
    let serang = [
      "🔥 Serangan: Baper Ultimate!",
      "💣 Ledakan Chat Typing 99+",
      "🗯️ Ngambek Level Dewa!",
      "🪓 Mantan dilempar ke grup!",
      "🎯 Kiriman sticker toxic dimulai!"
    ]
    return reply(`🛡️ *PERANG DIMULAI!*\n${pickRandom(serang)}`)
  }

  // ketikcepat
  if (lower == 'ketikcepat') {
    let kalimat = pickRandom([
      "Aku bukan siapa-siapa",
      "Bot ini lebih lucu dari kamu",
      "Mie instan adalah penyelamat",
      "Aku chat kamu, tapi kamu cuek",
      "Hidup butuh hiburan, bukan mantan"
    ])
    global.tebakKetik = global.tebakKetik || {}
    global.tebakKetik[m.sender] = kalimat
    return reply(`⌨️ *Ketik cepat!* Siapa paling cepat ngetik:\n\n>  *${kalimat}*`)
  }

  return reply("❌ Subfitur tidak ditemukan.")
}
db.data.users[m.sender].limit -= 1
break;


case 'sintingbot': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  const absurd = [
    "🤯 Aku barusan debat sama sendal jepit soal politik luar angkasa.",
    "🥵 Aku lihat kulkas joget karena kejatuhan cinta sama dispenser.",
    "👽 Tadi aku disuruh alien nganter nasi padang ke Mars.",
    "💩 Jangan ganggu aku! Lagi nyari cinta di tempat sampah.",
    "🍌 Pisang bicara sama aku. Katanya kamu toxic.",
    "💔 Mantanku ngechat... ternyata cuma paket COD.",
    "🧠 Otakku keluar jalan-jalan bareng kalkulator.",
    "🐸 Aku pacaran sama kodok yang jago main ML.",
    "📞 Aku nelpon diri sendiri dan gak diangkat. Sakit sih.",
    "😡 Kenapa gorengan lebih setia dari kamu?!",
    "🔫 Diam! Atau aku spam kamu pake foto sendal basah!",
    "🫠 Kenapa waktu kecil nggak dikasih tahu kalau hidup begini berat...",
    "🚽 Aku duduk di WC sambil mikirin kenapa kamu ninggalin aku pas aku lagi ngupil.",
    "🤓 Aku belajar bahasa alien biar bisa kabur dari realita.",
    "🧘‍♂️ Aku meditasinya di kubangan becek, karena hati udah terlalu kering.",
    "🪦 Aku udah pasrah, tadi ditolak sama mesin ATM.",
    "🤖 Bot lain keren, aku malah ngopi sama kecoa semalam.",
    "🪰 Aku disuruh nyari nyamuk pake metal detector."
  ]
  let result = absurd[Math.floor(Math.random() * absurd.length)]
  reply(`🌀 *Sinting Mode Aktif!*\n\n${result}`)
}
db.data.users[m.sender].limit -= 1
break;

case 'emojimix': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
		let [emoji1, emoji2] = text.split`+`
		if (!emoji1) return m.reply(`Example : ${prefix + command} 😅+🤔`)
		if (!emoji2) return m.reply(`Example : ${prefix + command} 😅+🤔`)
		let anumojimix = await fetchJson(`https://tenor.googleapis.com/v2/featured?key=AIzaSyAyimkuYQYF_FXVALexPuGQctUWRURdCYQ&contentfilter=high&media_filter=png_transparent&component=proactive&collection=emoji_kitchen_v5&q=${encodeURIComponent(emoji1)}_${encodeURIComponent(emoji2)}`)
		for (let res of anumojimix.results) {
		 let encmedia = await mell.sendImageAsSticker(m.chat, res.url, m, { packname: 'Bot WhatsApp', author: "Bot WhatsApp", categories: res.tags })
		 
		}
	 }
	 db.data.users[m.sender].limit -= 1
	 break;



case 'listemojimix': {
  let daftar = [
    '😎+🔥','🤖+💀','🐶+🐱','💩+❤️','🤡+👻','🥶+🥵','😆+😭','👽+🤖','🐸+🍄','😂+😡',
    '🐷+💀','😴+☕','👻+🎃','🐵+🍌','🐱+🐭','😈+👼','🎅+💀','🦄+🌈','👺+💖','😇+🔥',
    '👶+💀','😡+💋','😜+👻','🦊+🐻','😻+💔','💀+🌸','🐔+🍗','🐮+🥛','🧠+💣','🤢+🍕',
    '🐹+🥕','🦁+👑','😵+🎉','😬+😅','👁️+👄','👹+💗','🐰+🥬','🐍+🧪','🧛+🩸','🐼+🎋',
    '🐧+❄️','🐨+🍃','🐯+🔥','🐬+🌊','🐘+🌿','🐦+🎶','🐴+🌾','🐢+🍀','🐛+🌻','🐝+🌼',
    '🦋+🌺','🐞+🍓','🦀+🌊','🐠+🐚','🐙+🧠','🦑+🩸','🦕+🌋','🦖+💥','🐳+🌈','🦈+🩸',
    '🌞+🌚','🌝+🌜','⭐+🌟','🌈+⚡','☁️+🌧️','⛄+🔥','🌪️+🌊','🌻+🍁','🌸+🍀','🌼+🌹',
    '🎃+👹','👻+🍬','💀+⚰️','🕷️+🕸️','🦇+🌙','🎄+🎁','❄️+☃️','🧤+🧣','⛷️+🏔️','🛷+🎿',
    '🎆+🎇','🎉+🥳','🎊+🎈','🎂+🎁','🎵+🎶','📱+💬','💻+🖥️','🎮+🕹️','🎧+🎤','📸+🎞️',
    '📚+✏️','📖+🕯️','🖊️+📓','✂️+📦','🔑+🔒','🧸+❤️','🎀+👗','👑+💍','🕶️+🧢','👟+🧦',
    '🍔+🍟','🍕+🥤','🍣+🍱','🍩+🍪','🍦+🧁','🍉+🍓','🍌+🍍','🍇+🥝','🥭+🍒','🍊+🍎',
    '🌮+🌯','🥗+🥙','🍗+🥓','🥚+🍳','🍜+🍥','🧋+🧊','🥤+🧃','🍞+🧈','🧀+🥐','🥖+🥞',
    '🥩+🍖','🦴+🍳','🥓+🧄','🌶️+🧅','🥒+🥬','🍄+🌽','🍠+🥔','🍗+🔥','🧇+🍫','🍯+🍞',
    '🐱+🎩','🐶+🕶️','🐸+👑','🐵+🧠','🐧+🎈','🐰+🎀','🐻+🍯','🦊+🌟','🐷+🎂','🐮+🐔',
    '🐴+🎠','🦄+🧁','🐲+🐉','🐊+🔥','🦖+🦕','🐙+🍜','🦀+🍞','🦐+🍤','🦑+🍛','🐡+🍣',
    '🐓+🍳','🦚+🎨','🦜+🎶','🕊️+💌','🦢+🌊','🦩+🌸','🦉+🌙','🦇+🦴','🐺+🌕','🦝+🗑️',
    '🦥+💤','🦦+🌊','🦨+💨','🦘+🦴','🦡+🪵','🐾+❤️','🐾+💀','🐾+🌈','🐾+💩','🐾+🍪',
    '🍇+🍫','🍓+🍰','🍒+🧁','🍍+🍦','🍌+🥞','🍎+🍯','🥝+🍨','🍑+🍧','🥭+🍩','🍊+🧃',
    '🌽+🧈','🥕+🥙','🍆+🍲','🍅+🥗','🥔+🍛','🍞+🥚','🧄+🍖','🧅+🥘','🌰+🍪','🥜+🍫',
    '🍼+🍪','☕+🥐','🧃+🍉','🍵+🍡','🍶+🍱','🍻+🍗','🍺+🌭','🍷+🧀','🥂+🍰','🥃+🍖'
  ]

  let teks = `📦 *List EmojiMix (300 kombinasi)*\n\n`
  daftar.forEach((item, i) => {
    teks += `${i + 1}. ${item}\n`
  })
  teks += `\nGunakan dengan perintah: *.emojimix 😎+🍅*`

  reply(teks)
}
break


case 'matiin': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.isGroup) return reply(mess.group);
  let target = m.mentionedJid[0] || m.sender;

  let nama = mell.getName(target);
  let penyebab = [
    'overthinking berlebihan',
    'terlalu bucin',
    'makan mie pake nasi + es teh',
    'ketinggalan trend',
    'ditolak pas PDKT',
    'mati gaya',
    'kegoblokan akut',
    'diblokir mantan',
    'kecebur ke friendzone',
    'gagal move on selamanya'
  ];
  let alasan = penyebab[Math.floor(Math.random() * penyebab.length)];

  let teks = `🪦 *${nama} Telah Meninggal Dunia*

📍 Penyebab: ${alasan}
📆 Tanggal: ${new Date().toLocaleDateString('id')}
⏰ Waktu: ${new Date().toLocaleTimeString('id')}

🕊️ Semoga amal ibadahnya diterima di sisi-Nya.
Ketik *alfatihah* untuk mendoakan.`;

  mell.sendMessage(m.chat, { text: teks, mentions: [target] }, { quoted: m });
}
db.data.users[m.sender].limit -= 1
break;



case 'cekpasangan': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.isGroup) return reply(mess.group);
  let target = m.mentionedJid[0] || m.sender;
  let nama = mell.getName(target);
  
  let hasil = [
    'lagi jalan sama orang lain 😭',
    'lagi asik call-an sama mantan 😬',
    'tidak membalas chat kamu sejak 2 jam lalu...',
    'online tapi gak bales, kamu cuma cadangan? 🤐',
    'lagi sibuk mikirin orang lain 😔',
    'setia kok... tapi bukan ke kamu 😅',
    'sayang kamu... tapi sayang juga yang lain 🫣',
    'ternyata sudah punya 3 cadangan 😵‍💫'
  ];
  
  let jawaban = `💔 *Cek Pasangan Virtual*\n\n📍 Nama: ${nama}\n📲 Status: ${hasil[Math.floor(Math.random() * hasil.length)]}\n\nSabar ya 😓`;

  mell.sendMessage(m.chat, { text: jawaban, mentions: [target] }, { quoted: m });
}
db.data.users[m.sender].limit -= 1
break;



case 'carijodoh': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.isGroup) return reply('Fitur ini cuma buat grup!');

  let peserta = participants.map(p => p.id).filter(id => id !== m.sender);
  if (peserta.length == 0) return reply('Cuma kamu sendiri di grup ini 😢');

  let jodohId = peserta[Math.floor(Math.random() * peserta.length)];
  let namaJodoh = mell.getName(jodohId);
  let cocok = Math.floor(Math.random() * 100) + 1;
  let tagJodoh = '@' + jodohId.split('@')[0];

  let teks = `💘 *Jodoh Virtual Kamu:*\n\n❤️${tagJodoh}\n🔢 Kecocokan: *${cocok}%*\n\n💡 Saran: Coba deketin... Siapa tahu klik 😳`;

  mell.sendMessage(m.chat, {
    text: teks,
    mentions: [jodohId]
  }, { quoted: m });

  db.data.users[m.sender].limit -= 1
}
break;


case 'tembak': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.isGroup) return reply('Harus di grup dong');
  if (!m.mentionedJid[0]) return reply('Tag siapa yang mau ditembak');

  let target = m.mentionedJid[0];
  let hasil = [
    'menolakmu dengan senyuman... sakit gak tuh 😭',
    'menerima cintamu, selamat jadian! 💕',
    'menghindar... kamu kena mental.',
    'menembak balik! kamu sekarang korban cinta 😱',
    'kabur ke friendzone, kamu gak sempet nembak 🫠'
  ];
  
  let teks = `🔫 *Hasil Tembak ke @${target.split('@')[0]}:*\n${hasil[Math.floor(Math.random() * hasil.length)]}`;
  mell.sendMessage(m.chat, { text: teks, mentions: [target] }, { quoted: m });
}
db.data.users[m.sender].limit -= 1
break;






case 'alamatmantan': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  let lokasiMantan = [
    '📍 Di pelukan orang lain 😭',
    '📍 Di hati yang lebih kamu dari kamu 🥲',
    '📍 Di zona nyaman bareng yang baru 🫠',
    '📍 Di Instastory, bukan lagi di kontakmu',
    '📍 Di kepalamu, tapi gak pernah balik 😢',
    '📍 Di grup keluarga mantan yang kamu lupa left',
    '📍 Di tempat biasa kalian nongkrong, tapi udah sama yang baru',
    '📍 Di masa lalu yang gak akan keulang',
    '📍 Di tempat paling kamu jaga, tapi dia buang 💔',
    '📍 Di memori HP lama yang udah ke-reset',
    '📍 Di playlist Spotify, judulnya "sadboy mode" 🎧'
  ]

  let teks = `📦 *Lokasi Mantanmu Saat Ini:*\n${lokasiMantan[Math.floor(Math.random() * lokasiMantan.length)]}\n\nKuat ya, yang tabah... 😔`
  mell.sendMessage(m.chat, { text: teks }, { quoted: m })
}
db.data.users[m.sender].limit -= 1
break;

case 'listultah': {
  if (!fs.existsSync('./database/ultah.json')) return reply('❌ Belum ada data ulang tahun.')

  let dataUltah = JSON.parse(fs.readFileSync('./database/ultah.json'))
  let keys = Object.keys(dataUltah)
  if (keys.length === 0) return reply('❌ Belum ada data ulang tahun.')

  let teks = '🎂 *Daftar Ulang Tahun*\n\n'
  let nomor = 1

  for (let id of keys) {
    let { nama, tanggal, bulan } = dataUltah[id]
    let emojiCake = '🎉'
    teks += `${nomor++}. ${nama} (${tanggal}/${bulan}) ${emojiCake}\n`
  }

  reply(teks)
}
break

case 'addultah': {
  if (!text) return reply(`📌 Contoh: *${prefix}addultah 20 7 NamaKamu*`);

  let [tanggal, bulan, ...namanya] = text.split(' ')
  let nama = namanya.join(' ')

  if (!tanggal || !bulan || !nama) {
    return reply(`❌ Format salah!\nContoh: *${prefix}addultah 20 7 NamaKamu*`)
  }

  tanggal = parseInt(tanggal)
  bulan = parseInt(bulan)

  if (isNaN(tanggal) || isNaN(bulan) || tanggal < 1 || tanggal > 31 || bulan < 1 || bulan > 12) {
    return reply(`⚠️ Tanggal atau bulan tidak valid!`)
  }

  let path = './database/ultah.json'
  let db = fs.existsSync(path) ? JSON.parse(fs.readFileSync(path)) : {}

  db[m.sender] = { nama, tanggal, bulan }

  fs.writeFileSync(path, JSON.stringify(db, null, 2))

  reply(`✅ Data ulang tahun disimpan!\n📆 ${tanggal}-${bulan}\n👤 Nama: ${nama}`)
}
break

case 'delultah': {
  if (!text) return reply(`📌 Contoh: *${prefix}delultah NamaKamu*`);

  const fs = require('fs');
  const file = './database/ultah.json';

  if (!fs.existsSync(file)) fs.writeFileSync(file, '{}');
  let data = JSON.parse(fs.readFileSync(file));

  let foundKey = Object.keys(data).find(key => data[key].nama.toLowerCase() === text.toLowerCase());

  if (!foundKey) return reply('❌ Nama tidak ditemukan di database ulang tahun.');

  delete data[foundKey];
  fs.writeFileSync(file, JSON.stringify(data, null, 2));

  reply(`✅ Data ulang tahun untuk *${text}* berhasil dihapus.`);
}
break;

 case 'curhat': {
  if (!text) return reply('Ketik isi curhatan kamu.\nContoh: .curhat aku capek hidup bang :(')

  let pengirim = m.sender.split('@')[0]
  let pesan = `💌 *Curhatan Baru!*\nDari: wa.me/${pengirim}\n\n${text}`

  // Cek owner
  if (!owner || !owner[0]) return reply('⚠️ Owner belum diset.')

  try {
    await mell.sendMessage(owner[0] + '@s.whatsapp.net', {
      text: pesan
    })
    reply('✅ Curhatan kamu sudah dikirim secara anonim ke owner.\n\npesan dari owner\ntetaplah semagat menghadapi dunia yang kejam ini')
  } catch (e) {
    console.log(e)
    reply('⚠️ Gagal mengirim curhat.')
  }
}
break



case 'addshare': {
  if (!isCreator) return reply(mess.Owner)
  if (!args[0]) return reply('Contoh:\n.addshade 1203xxxxx@g.us')

  let db = require('./database/share.json')
  if (!db.tujuan.includes(args[0])) {
    db.tujuan.push(args[0])
    fs.writeFileSync('./database/share.json', JSON.stringify(db, null, 2))
    reply(`✅ Ditambahkan:\n${args[0]}`)
  } else {
    reply('ID itu sudah ada.')
  }
  break
}

case 'delshare': {
  if (!isCreator) return reply(mess.Owner)
  if (!args[0]) return reply('Contoh:\n.delshade 1203xxxxx@g.us')

  let db = require('./database/share.json')
  let index = db.tujuan.indexOf(args[0])
  if (index !== -1) {
    db.tujuan.splice(index, 1)
    fs.writeFileSync('./database/share.json', JSON.stringify(db, null, 2))
    reply(`🗑️ Dihapus:\n${args[0]}`)
  } else {
    reply('ID tidak ditemukan.')
  }
  break
}

case 'listshare': {
  let db = require('./database/share.json')
  if (db.tujuan.length === 0) return reply('❌ Belum ada tujuan.')

  let list = `📤 *Daftar ID Share:*\n\n`
  db.tujuan.forEach((id, i) => {
    list += `${i + 1}. ${id}\n`
  })
  reply(list)
  break
}

case 'share': {
  if (!isCreator) return reply(mess.Owner)

  let db = require('./database/share.json')
  if (!db.tujuan || db.tujuan.length === 0) return reply('⚠️ Belum ada tujuan share.')

  if (m.mtype === 'imageMessage' || m.mtype === 'videoMessage' || m.mtype === 'documentMessage') {
    let media = await mell.downloadAndSaveMediaMessage(m, 'shared')
    let buffer = fs.readFileSync(media)
    let type = await fileType.fromBuffer(buffer)
    let mime = type ? type.mime : ''
    let ext = mime.split('/')[1] || 'bin'

    let options = {
      caption: q || '',
      mimetype: mime,
      fileName: `shared.${ext}`
    }

    for (let tujuan of db.tujuan) {
      if (m.mtype === 'imageMessage') {
        await mell.sendMessage(tujuan, { image: buffer, ...options })
      } else if (m.mtype === 'videoMessage') {
        await mell.sendMessage(tujuan, { video: buffer, ...options })
      } else if (m.mtype === 'documentMessage') {
        await mell.sendMessage(tujuan, { document: buffer, ...options })
      }
    }

    fs.unlinkSync(media)
    reply(`✅ Media berhasil dikirim ke ${db.tujuan.length} tujuan.`)
  } else {
    if (!q) return reply('Contoh:\n.share Halo semua!')
    for (let tujuan of db.tujuan) {
      await mell.sendMessage(tujuan, { text: q })
    }
    reply(`✅ Teks berhasil dikirim ke ${db.tujuan.length} tujuan.`)
  }

  break
}


case 'jpm': {
  if (!isCreator) return reply(mess.Owner)

  if (!text) return reply(`Kirim pesan ke semua saluran\n\nContoh:\n.jmpall Halo semua saluran 👋`)

  const pesan = `${text}`

  // Ganti ID-ID di bawah dengan ID saluran kamu
  const idSaluran = [
    '120363420106434974@newsletter',
    '120363402186970080@newsletter',
    // ini tempat nambah id nya
  ]

  for (let id of idSaluran) {
    await new Promise(resolve => setTimeout(resolve, 3000)) // jeda 3 detik
    await mell.sendMessage(id, { text: pesan })
  }

  reply(`✅ Pesan berhasil dikirim ke *${idSaluran.length}* saluran.`)
}
break

case 'motivasi': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  const motivasiList = [
    "🌟 Jangan menyerah, karena hal-hal besar butuh waktu.",
    "💪 Kamu lebih kuat dari yang kamu pikirkan.",
    "🔥 Gagal itu wajar, yang penting jangan berhenti.",
    "🌈 Setiap hari adalah kesempatan baru.",
    "🏆 Fokus pada tujuanmu, bukan pada hambatannya.",
    "✨ Ketekunan hari ini adalah kesuksesan esok hari.",
    "💥 Jangan tunggu motivasi, ciptakan sendiri semangatmu!",
    "🚀 Berani melangkah lebih baik daripada diam selamanya.",
    "🧠 Belajar dari kesalahan adalah langkah menuju dewasa.",
    "🌻 Jangan bandingkan dirimu dengan orang lain.",
    "🔥 Sukses adalah hasil dari usaha yang terus-menerus.",
    "🪄 Kamu tidak bisa mengubah masa lalu, tapi bisa mengontrol masa depanmu.",
    "☀️ Bangkit meski capek, karena mimpi menunggu untuk dicapai.",
    "💖 Percaya pada dirimu sendiri, selalu.",
    "📈 Kegagalan bukan akhir, tapi proses menuju berhasil.",
    "🕊️ Jangan takut bermimpi besar.",
    "⚡ Saat kamu merasa ingin menyerah, ingat kenapa kamu mulai.",
    "🎯 Fokus pada perkembangan, bukan kesempurnaan.",
    "🛤️ Jalan panjang dimulai dari satu langkah kecil.",
    "🌟 Kamu hebat, bahkan ketika kamu merasa tidak.",
    "🧘‍♀️ Kesabaran adalah kunci ketenangan.",
    "💼 Kerja keras tidak pernah mengkhianati hasil.",
    "🛠️ Perbaiki dirimu setiap hari, meski sedikit.",
    "📚 Pengetahuan membuka jalan menuju keberhasilan.",
    "💎 Kamu berharga, jangan biarkan orang lain meremehkanmu.",
    "🦋 Perubahan kadang menyakitkan, tapi itu proses pertumbuhan.",
    "🌌 Langit bukan batas jika kamu mau bermimpi.",
    "🍃 Tarik napas, tenangkan pikiran, lanjutkan perjalanan.",
    "🎢 Hidup memang naik turun, tapi kamu harus tetap kuat.",
    "💫 Mimpi besar dimulai dari langkah kecil.",
    "👣 Lelah itu wajar, menyerah bukan pilihan.",
    "🌱 Bertumbuh setiap hari, sekecil apapun.",
    "🧩 Jangan takut gagal, takutlah tidak mencoba.",
    "🎨 Hidupmu adalah kanvas, kamu pelukisnya.",
    "🧭 Jika tersesat, bukan berarti kamu gagal.",
    "⏳ Waktu terus berjalan, manfaatkan dengan bijak.",
    "📖 Tulis kisahmu sendiri, bukan salin kisah orang.",
    "🌤️ Setelah hujan pasti ada pelangi.",
    "🏹 Arahkan panahmu ke impian, tarik dan lepaskan!",
    "🎁 Setiap hari adalah hadiah, bukan beban.",
    "🧗‍♂️ Naik perlahan lebih baik daripada diam.",
    "🌺 Jadilah versi terbaik dari dirimu sendiri.",
    "🏔️ Semakin tinggi kamu mendaki, semakin indah pemandangannya.",
    "🚴‍♂️ Jangan berhenti mengayuh hanya karena lelah.",
    "🔭 Lihat jauh ke depan, tapi tetap langkah sekarang.",
    "🛑 Berhenti sejenak tidak masalah, asal jangan menyerah.",
    "🛡️ Jadikan kesedihan sebagai perisai, bukan kelemahan.",
    "🎤 Suaramu penting, jangan diam ketika kamu bisa berbicara.",
    "👑 Kamu pemimpin bagi hidupmu sendiri.",
    "🚧 Rintangan adalah tanda bahwa kamu sedang bergerak.",
    "🌬️ Biarkan yang lalu berlalu, fokus pada hari ini.",
    "🪁 Bermimpilah setinggi langit dan tetap berpijak di bumi.",
    "⛰️ Tujuan besar butuh keteguhan hati.",
    "🧮 Setiap kegagalan adalah pelajaran yang berharga.",
    "🧤 Semangat bukan milik orang sukses, tapi orang yang mau berjuang.",
    "🏖️ Tenangkan hati, lalu lanjutkan langkah.",
    "📦 Jangan kotakkan dirimu, kamu lebih luas dari yang kamu kira.",
    "📍 Fokus pada satu titik dan berikan yang terbaik.",
    "🗺️ Hidup bukan tentang tujuan, tapi perjalanan.",
    "🚿 Bersihkan pikiran dari keraguan, isi dengan keyakinan.",
    "🎼 Setiap orang punya ritme sendiri dalam hidup.",
    "🧃 Isi harimu dengan semangat, bukan keluhan.",
    "🧱 Batu sandungan bisa jadi pijakan menuju sukses.",
    "🧶 Rajut mimpi sedikit demi sedikit setiap hari.",
    "📅 Jangan tunda besok apa yang bisa kamu mulai hari ini.",
    "🧨 Hancurkan rasa malas dengan aksi nyata.",
    "🏃‍♂️ Ayo bergerak, jangan terjebak dalam zona nyaman.",
    "🎯 Target itu harus dikejar, bukan ditunggu.",
    "🕹️ Hidup bukan game, tapi kamu tetap bisa menang.",
    "🎭 Jangan pakai topeng demi diterima orang lain.",
    "🧲 Tarik impianmu dengan niat dan kerja keras.",
    "💌 Cintai dirimu sebelum mencintai dunia.",
    "🪞 Lihat dirimu di cermin dan katakan: Aku bisa!",
    "🕰️ Tidak ada kata terlambat untuk berubah.",
    "🌕 Jangan jadi bulan yang redup, jadilah bintang yang bersinar.",
    "🧱 Bangun masa depanmu dari sekarang.",
    "🏵️ Jadilah bunga yang mekar di tempatmu berpijak.",
    "🥇 Menang bukan segalanya, tapi berusaha adalah kunci segalanya.",
    "🌍 Dunia besar menantimu, jangan diam di tempat.",
    "🎇 Jangan biarkan api semangatmu padam.",
    "🌉 Jembatan menuju sukses dibangun dengan tekad.",
    "🧗‍♀️ Semakin tinggi tantangan, semakin besar nilai keberhasilan.",
    "📡 Kirimkan sinyal positif ke alam semesta.",
    "🖋️ Tulislah masa depanmu dengan tindakan hari ini.",
    "🧃 Isi harimu dengan energi positif.",
    "🔑 Kuncinya adalah tetap mencoba.",
    "🌅 Setiap matahari terbit bawa peluang baru.",
    "🚪 Buka pintu kesempatan dengan keberanian.",
    "🪂 Jangan takut jatuh, takutlah tidak pernah mencoba terbang.",
    "🦉 Bijak dalam langkah, berani dalam keputusan.",
    "💤 Istirahat secukupnya, tapi jangan berhenti.",
    "🧠 Mimpi tanpa aksi hanyalah khayalan.",
    "🪨 Beratnya hari ini adalah kekuatanmu esok hari.",
    "🧯 Padamkan rasa ragu dengan keyakinan.",
    "🌌 Hargai setiap proses, karena di situlah pelajaran hidup.",
    "🎢 Kalau hidup terasa sulit, berarti kamu sedang bertumbuh.",
    "🧭 Jangan takut gagal, itu bagian dari peta suksesmu.",
    "💽 Upgrade dirimu setiap hari seperti aplikasi terbaik.",
    "🥊 Hadapi masalah, bukan hindari.",
    "🧊 Tetap tenang, jangan biarkan emosi mengendalikanmu.",
    "🧱 Jadikan rasa sakit sebagai fondasi kekuatanmu.",
    "🌪️ Angin kencang membentuk kapal tangguh.",
    "📖 Jangan hanya membaca cerita sukses orang lain, tulis punyamu sendiri.",
    "🏃‍♀️ Tak apa lambat, asal terus maju.",
    "🌟 Kegigihan adalah tanda kesuksesan yang tertunda.",
    "🔋 Isi ulang semangatmu dengan bersyukur.",
    "🔎 Cari cahaya meski di tengah kegelapan.",
    "🎯 Fokus pada solusi, bukan masalah.",
    "🧳 Bawalah mimpi kemanapun kamu pergi.",
    "🚂 Jangan berhenti hanya karena jalannya berat.",
    "🧠 Pikiran positif menghasilkan tindakan positif.",
    "🏅 Setiap usaha layak dihargai, sekecil apapun.",
    "🌊 Kadang kamu harus tenggelam untuk belajar berenang.",
    "🛳️ Arahkan kapalnya meski ombak besar menerpa.",
    "🎲 Hidup memang tak pasti, tapi kamu bisa memilih cara bermainnya.",
    "⛅ Hari ini berat? Besok bisa jadi lebih indah.",
    "💌 Jangan abaikan dirimu sendiri demi menyenangkan orang lain.",
    "📡 Kirim doa dan keyakinan pada impianmu.",
    "🏰 Bangun mimpi setinggi mungkin dan tempati dengan kerja keras.",
    "🎤 Katakan pada dunia: Aku siap sukses!",
    "🥁 Jangan biarkan keraguan memukul semangatmu.",
    "🎨 Warna hidupmu ditentukan oleh pilihanmu.",
    "🌐 Tak peduli dari mana kamu mulai, yang penting ke mana kamu melangkah.",
    "🧵 Satu benang motivasi bisa menjahit seribu harapan.",
    "🛎️ Jangan abaikan panggilan hatimu.",
    "🛑 Berhenti menyalahkan diri sendiri.",
    "🧹 Bersihkan pikiran dari hal negatif.",
    "🚧 Tantangan datang bukan untuk menjatuhkanmu, tapi menguatkanmu.",
    "🏋️‍♂️ Bukan beban yang berat, tapi cara membawanya.",
    "🕯️ Jadilah cahaya untuk sekitarmu.",
    "🪜 Setiap langkah kecil mendekatkan pada impian.",
    "📍 Mulai dari sekarang, bukan nanti.",
    "🧪 Coba, gagal, belajar, ulangi.",
    "🧤 Tidak ada usaha yang sia-sia.",
    "🧭 Setiap orang punya waktunya masing-masing.",
    "🚥 Jangan bandingkan startmu dengan finish orang lain.",
    "💫 Mimpi besar bukan hanya milik orang hebat.",
    "🪶 Ringan bukan berarti lemah.",
    "💌 Kamu penting, kamu dibutuhkan.",
    "💎 Nilai dirimu tak bisa ditentukan orang lain.",
    "🌖 Malam yang panjang pun akan berakhir.",
    "📽️ Jadikan hidupmu film inspiratif.",
    "💭 Jangan terlalu banyak berpikir, lakukan saja.",
    "🌴 Tumbuhlah meski di tanah keras.",
    "🛎️ Kesempatan datang pada mereka yang siap.",
    "🧭 Tujuan hidup bukan untuk sempurna, tapi berkembang.",
    "🪚 Bangun hari ini untuk masa depan yang kamu mau.",
    "🧬 Kekuatanmu ada di dalam dirimu sendiri.",
    "🧤 Jangan menyerah hanya karena hari ini sulit.",
    "🧃 Isi harimu dengan kebaikan dan semangat.",
    "🏁 Tujuanmu akan terlihat jelas saat kamu berjalan.",
    "🛣️ Jalan panjang butuh kaki yang sabar.",
    "💡 Gagal itu belajar dengan cara yang sulit.",
    "🚀 Terbang tinggi, tapi jangan lupa daratan.",
    "🪖 Siapkan mental sebelum medan tempur.",
    "🪫 Capek itu wajar, istirahat bukan menyerah.",
    "⛏️ Terus gali potensi dirimu.",
    "🪢 Jangan putus asa, ikat kembali harapanmu.",
    "🧊 Dinginkan amarah, panaskan semangat.",
    "🛶 Mengalir bukan berarti tanpa arah.",
    "🧼 Bersihkan pikiran dari iri dan benci.",
    "🌱 Beri dirimu ruang untuk tumbuh.",
    "🧂 Tambahkan rasa syukur di setiap harimu.",
    "🎐 Jangan terburu-buru, nikmati prosesnya.",
    "🛷 Tidak perlu cepat, yang penting tidak berhenti.",
    "🧵 Satu hari buruk bukan akhir dari hidupmu.",
    "🧩 Susun mimpi seperti puzzle, satu per satu.",
    "🪁 Biar terbang tinggi, tetap butuh arah.",
    "📉 Jika turun, bersiaplah untuk naik.",
    "📦 Bukalah potensi yang masih tersembunyi.",
    "🪴 Sirami impian dengan kerja keras.",
    "🌅 Hari ini mungkin berat, tapi matahari tetap terbit.",
    "🔭 Lihat jauh ke depan, tapi tetap sadar sekarang.",
    "🧂 Sedikit demi sedikit, tetap berarti.",
    "🧭 Tersesat pun bagian dari perjalanan.",
    "🧤 Saat semua menyerah, kamu tetap bertahan.",
    "🪪 Identitasmu bukan dari masa lalu.",
    "🛠️ Perbaiki, bukan menyerah.",
    "🛸 Kejar hal yang kamu cintai, bukan yang dipaksakan.",
    "📚 Belajar bukan cuma di sekolah, tapi di setiap kegagalan.",
    "🏗️ Bangun kekuatan dari reruntuhan.",
    "🌲 Tumbuhlah tinggi, tapi tetap berakar.",
    "🌦️ Hujan bukan musuh, tapi berkah.",
    "🧛‍♂️ Lawan rasa takut dengan tindakan.",
    "🎁 Hari ini adalah kesempatan baru.",
    "🪩 Refleksikan dirimu, jangan menyalahkan keadaan.",
    "🛬 Kadang kamu harus mendarat untuk terbang lebih tinggi.",
    "🚲 Belajar menyeimbangkan, bukan hanya melaju.",
    "🧶 Setiap hari adalah benang merah menuju cita-cita.",
    "🎊 Rayakan pencapaian kecilmu.",
    "🧃 Isi pikiran dengan yang membangun.",
    "🧤 Pakai keberanianmu seperti sarung tangan—selalu siap.",
    "🚶‍♀️ Jalan kaki tetap bisa sampai tujuan.",
    "🧼 Bersihkan pikiran dari kata 'tidak mungkin'.",
    "🧠 Jadikan rasa takut sebagai bahan bakar keberanian.",
    "🚦 Tunggu waktu yang tepat, tapi tetap bergerak.",
    "🧱 Membangun lebih penting daripada membandingkan.",
    "🪄 Percaya pada keajaiban yang kamu ciptakan sendiri.",
    "📌 Pegang teguh tujuan, meski jalannya berliku.",
    "🏖️ Tenangkan pikiran sebelum melangkah lebih jauh.",
    "📊 Setiap peningkatan kecil adalah kemenangan.",
    "🗿 Jadilah kokoh di tengah badai.",
    "📍 Kamu berada di titik awal yang tepat.",
    "🏕️ Persiapkan diri sebaik mungkin untuk petualangan hidup.",
    "🧊 Jaga dirimu tetap tenang dalam panasnya tekanan.",
    "🧵 Jangan terburu selesai, nikmati proses menjahit mimpi.",
    "💣 Rasa takut hanya bom waktu jika tidak dihadapi.",
    "🧗 Langkah kecil pun bisa menaklukkan gunung besar.",
    "🧠 Kuatkan niat, kuatkan tindakan.",
    "📦 Buka setiap peluang meski dari hal terkecil.",
    "📜 Jadilah sejarah hebat dalam hidupmu sendiri.",
    "🪶 Menulis mimpi itu mudah, mewujudkannya butuh hati.",
    "🧴 Rawat dirimu seperti merawat mimpi.",
    "🧊 Jangan beku dalam zona nyaman.",
    "🛼 Maju pelan tidak masalah asal tak mundur.",
    "🧲 Tarik energi positif dari sekelilingmu.",
    "🛗 Naik turun itu biasa, jangan berhenti di tengah jalan.",
    "🕳️ Jangan terjebak lubang kecil, pandang luasnya dunia.",
    "🗂️ Simpan pelajaran dari setiap luka.",
    "📈 Naik perlahan tetap naik.",
    "🧱 Bangun satu bata semangat setiap hari.",
    "🪫 Jika baterai lemah, istirahat, bukan mati.",
    "🪤 Hindari jebakan pikiran negatif.",
    "🎙️ Suaramu penting, jangan dipendam.",
    "🧵 Jahit masa depanmu dari potongan-potongan hari ini.",
    "📍 Berada di titik nol bukan akhir, tapi awal luar biasa.",
    "🔧 Asah kemampuanmu terus menerus.",
    "🪛 Perbaiki kelemahanmu, jadikan kekuatan.",
    "🚨 Saat terdesak, potensi terbaikmu keluar.",
    "🧯 Padamkan rasa ragu dengan tindakan kecil.",
    "🧠 Ketekunan lebih hebat dari kecerdasan.",
    "📦 Kamu membawa potensi tak terbatas dalam dirimu.",
    "🌄 Setiap terbit mentari adalah tanda baru untuk menang."
    
  ]

  const motivasi = motivasiList[Math.floor(Math.random() * motivasiList.length)]
  reply(motivasi)
  db.data.users[m.sender].limit -= 1
}
break


case 'dare': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
const dare1 = [
'Kirim chat ke orang random: "Ma, pulsa aku habis, tolong isiin 100rb ya 🙏"',
'Ganti nama profil jadi "Aku Suka Kamu" selama 10 menit.',
'Chat mantan: Aku masih nyimpen chat kita lho 😅',
'Kirim voice note ngaku-ngaku: "Aku ngiler pas liat kamu..."',
 'Kirim stiker aneh tiap 10 detik ke grup rame sampai ada yang protes.',
 `Kirim pesan ke teman: "Eh, gue ngaku ya... sebenernya gue suka lo."
 (lalu ketik: _Ups, salah kirim!_)`,
 'Chat admin grup dan bilang: "Aku mau daftar jadi pacar resmi kamu 😝"',
'Pura-pura salah kirim foto aneh dan langsung hapus sambil bilang: "Jangan dilihat yaaaa 😭"'

]
const dare = dare1[Math.floor(Math.random() * dare1.length)]
reply(`${dare}`)
}
 db.data.users[m.sender].limit -= 1
break

case 'truth': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    const truth1 = [
        'Siapa nama orang yang terakhir kamu stalking diam-diam?',
        'Pernah suka sama sahabat sendiri? Ceritain dong!',
        'Apa kebohongan terbesar yang pernah kamu bilang ke orang tua?',
        'Siapa orang yang paling bikin kamu baper akhir-akhir ini?',
        'Pernah naksir guru atau kakak kelas? Siapa tuh? 😏',
        'Pilih: pacar kamu selingkuh atau sahabatmu tikung diam-diam?',
        'Kalo bisa balikan sama mantan, kamu mau nggak? Jawab jujur ya.',
        'Siapa orang yang pernah bikin kamu nangis gara-gara cinta?',
        'Kalau sekarang disuruh nembak orang yang kamu suka, berani nggak?',
        'Pernah bohong demi selamatin diri sendiri? Ceritain!'
    ]
    const truth = truth1[Math.floor(Math.random() * truth1.length)]
    reply(`${truth}`)
    db.data.users[m.sender].limit -= 1
}
break

case 'quotes':
case 'qts': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  const quotes = [
    // 🔸 Quotes Bijak & Motivasi
    'Hidup itu bukan tentang menunggu badai reda, tapi belajar menari di tengah hujan.',
    'Jangan terlalu fokus sama tujuan, nikmati juga prosesnya.',
    'Jangan bandingkan dirimu dengan orang lain, bandingkan dengan dirimu yang dulu.',
    'Kadang yang kita butuhkan bukan jawaban, tapi ketenangan.',
    'Semua akan indah pada waktunya... kalau belum indah, mungkin belum waktunya.',
    'Berhenti menyesali masa lalu, karena kamu sedang hidup di masa sekarang.',
    'Capek boleh, nyerah jangan.',
    'Kalau kamu lelah, istirahat. Bukan menyerah.',
    'Jangan takut gagal, takutlah kalau kamu nggak pernah nyoba.',
    'Gagal itu bagian dari sukses, bukan akhir dari segalanya.',
    
    // 🔸 Quotes Cinta & Galau
    'Aku nggak butuh yang sempurna, cukup yang nggak pergi saat aku terpuruk.',
    'Cinta itu bukan seberapa lama kamu kenal, tapi seberapa tulus kamu jaga.',
    'Kamu hadir bukan untuk dilupakan, tapi untuk dikenang.',
    'Paling males kalau udah nyaman terus ditinggal.',
    'Kalau kamu bahagia, aku juga senyum… walau bukan karena aku.',
    'Aku masih nunggu, walau kamu udah lupa.',
    'Cinta nggak harus memiliki, tapi kalau bisa ya syukur.',
    'Aku sayang kamu, tapi kamu sayangnya ke yang lain.',
    'Pernah berharap tapi cuma dianggap biasa? Sini peluk.',
    'Kalau kamu ngerasa sendiri, inget… aku juga :)',

    // 🔸 Quotes Savage & Sindiran
    'Jangan GR, lo cuma pelengkap instastory doang.',
    'Lu baik cuma kalau ada maunya, sisanya ilfeel.',
    'Nggak usah banyak gaya, kenyataan aja belum kepegang.',
    'Muka boleh polos, tapi kelakuan minus.',
    'Ngomong jangan tinggi-tinggi, nyatanya masih numpang WiFi.',
    'Senyum lo manis sih… tapi palsu.',
    'Bilang sayang tapi hilang, kok lucu ya.',
    'Jangan pura-pura peduli, nanti jatuhnya jijik.',
    'Niatnya peduli, tapi kok nyakitin terus?',
    'Lo pikir lo siapa? Serius, nanya doang.',

    // 🔸 Self Love & Mental Health
    'Kamu berhak bahagia, bahkan tanpa alasan sekalipun.',
    'Berhenti nyalahin diri sendiri atas semua hal yang terjadi.',
    'Dirimu yang sekarang adalah hasil perjuangan yang luar biasa.',
    'Nggak apa-apa lelah, tapi jangan benci diri sendiri.',
    'Self love itu bukan egois, tapi sadar diri berharga.',
    'Kamu nggak harus kuat setiap hari, istirahat juga penting.',
    'Pelan-pelan aja, kamu masih punya waktu.',
    'Hargai diri sendiri sebelum nuntut orang lain buat ngerti kamu.',
    'Bukan kamu yang salah, kamu cuma terlalu peduli.',
    'Kamu berhak dapetin yang lebih baik, jangan settle di yang nyakitin.',

    // 🔸 Random & Kehidupan
    'Hidup kayak kopi, kadang pahit tapi bikin melek.',
    'Diam bukan berarti lemah, kadang itu cara terbaik buat nanggepin.',
    'Uang bukan segalanya, tapi segalanya butuh uang.',
    'Orang hebat bukan yang nggak pernah jatuh, tapi yang selalu bangkit.',
    'Kadang yang kita pengen bukan yang kita butuh.',
    'Jangan buang waktumu buat orang yang bahkan nggak mikirin kamu.',
    'Ngeluh boleh, tapi jangan lupa bersyukur.',
    'Mimpi itu gratis, yang mahal usaha dan sabarnya.',
    'Jangan cuma pengen dimengerti, belajar juga buat ngerti.',
    'Kalau hari ini gagal, coba lagi besok. Yang penting jangan stop.'
  ]

  const quote = quotes[Math.floor(Math.random() * quotes.length)]
  reply(`📝 *Quotes Random:*\n\n"${quote}"`)
  db.data.users[m.sender].limit -= 1
}
break

case 'rate': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
if (!text) return reply(`Penggunaan ${command} text\n\nContoh : ${command} Gambar aku`)
const ra = ['5', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55', '60', '65', '70', '75', '80', '85', '90', '95', '100']
const te = ra[Math.floor(Math.random() * ra.length)]
reply(`Rate : ${q}\nJawaban : *${te}%*`)
 db.data.users[m.sender].limit -= 1
}
db.data.users[m.sender].exp += await randomNomor(60)
break

case 'apakah': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
if (!text) return reply(`Penggunaan ${command} text\n\nContoh : ${command} saya wibu`)
const apa = ['Iya', 'Tidak', 'Bisa Jadi', 'Betul','Kagak tau gw 🗿','Kenapa tanya gw?🗿','Maleslah mau makan dulu']
const kah = apa[Math.floor(Math.random() * apa.length)]
reply(`Pertanyaan : Apakah ${q}\nJawaban : ${kah}`)
}
db.data.users[m.sender].exp += await randomNomor(60)
break


case 'bisakah': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
if (!text) return reply(`Penggunaan ${command} text\n\nContoh : ${command} saya menjadi presiden`)
const bisa = ['Bisa', 'Gak Bisa', 'Gak Bisa Ajg Aaokawpk', 'TENTU PASTI KAMU BISA!!!!']
const ga = bisa[Math.floor(Math.random() * bisa.length)]
reply(`Pertanyaan : Apakah ${q}\nJawaban : ${ga}`)
 db.data.users[m.sender].limit -= 1
}
break
case 'bagaimanakah': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
if (!text) return reply(`Penggunaan ${command} text\n\nContoh : ${command} cara mengatasi sakit hati`)
const gimana = ['Gak Gimana2', 'Sulit Itu Bro', 'Maaf Bot Tidak Bisa Menjawab', 'Coba Deh Cari Di Gugel', 'astaghfirallah Beneran???', 'Pusing ah', 'Owhh Begitu:(', 'Gimana yeee']
const ya = gimana[Math.floor(Math.random() * gimana.length)]
reply(`Pertanyaan : Apakah ${q}\nJawaban : ${ya}`)
}
 db.data.users[m.sender].limit -= 1
break


case 'fcalling': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text.includes('|')) {
 return reply(`Format salah!\n\nContoh:\n.fcalling pacar aku|11:22|https://telegra.ph/file/xxxxx.jpg`)
 }
 
 let [name, duration, avatar] = text.split('|').map(v => v.trim())
 if (!name || !duration || !avatar) return reply('Semua parameter wajib diisi!')
 
 const api = `https://velyn.biz.id/api/maker/calling?name=${encodeURIComponent(name)}&duration=${encodeURIComponent(duration)}&avatar=${encodeURIComponent(avatar)}&apikey=velyn`
 
 try {
 const res = await fetch(api)
 if (!res.ok) throw await res.text()
 
 const buffer = await res.arrayBuffer()
 mell.sendFile(m.chat, Buffer.from(buffer), 'calling.jpg', 'done cuyy', m)
 } catch (err) {
 console.error(err)
 reply('❌ Gagal membuat fake calling. Pastikan parameter valid atau coba lagi nanti.')
 }
  db.data.users[m.sender].limit -= 1
}
break

case 'jodoh':
case 'jodohku': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (!m.isGroup) return reply(mess.group)

  let member = participants.map(u => u.id)
  let me = m.sender
  let jodoh = member[Math.floor(Math.random() * member.length)]

  let teks = `👫 Your Soulmate Is

@${me.split('@')[0]} ❤️ @${jodoh.split('@')[0]}`

  mell.sendMessage(m.chat, {
    text: teks,
    mentions: [me, jodoh]
  }, { quoted: m }) // pakai quoted biar tetap responsif

  db.data.users[m.sender].limit -= 1
}
break

case 'couple': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (!m.isGroup) return reply(mess.group)

  let member = participants.map(u => u.id)
  let orang = member[Math.floor(Math.random() * member.length)]
  let jodoh = member[Math.floor(Math.random() * member.length)]

  let teks = `@${orang.split('@')[0]} ❤️ @${jodoh.split('@')[0]}
Cieeee, What's Going On❤️💖👀`

  mell.sendMessage(m.chat, {
    text: teks,
    mentions: [orang, jodoh]
  }, { quoted: m })

  db.data.users[m.sender].limit -= 1
}
break

case 'longtext': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  const longtexts = [
`𓈄 ִ 🎀 ْ ꢁ *udahan+ucapin makasi && maaf*\n𝅄   ׄ ┄─︭─ׅׄ┄ ᰍֵ‌ᰍֵ‌ ┄ׅׄ──︭ׄ┄    ׄ 𝅄

aku mau ngomong sesuatu sama kamu, sebelumnya aku minta maaf kalo aku sama kamu selama ini banyak bikin kamu cape, sering marah ga jelas, overthinking yang gak perlu, tuduhan yang gak masuk akal. kamu pasti banyak sabarnya ngadepin aku. dan aku sadar aku bukan pasangan yang baik buat kamu. aku gagal jadi tempat pulang yang nyaman buat kamu.

aku juga sadar aku lebih banyak nyakitin dibanding nyenengin. dan mungkin aku terlalu egois buat bisa ngertiin kamu sepenuhnya. aku mau kita cukup sampe sini aja, bukan karena aku benci kamu, tapi karena aku sayang kamu, dan gak mau nyakitin kamu lagi.

makasih ya udah nemenin aku sejauh ini, udah sabar sama sikap aku, udah selalu coba buat bertahan meski kamu juga pasti capek. aku bersyukur pernah punya kamu di hidupku.

kamu baik, kamu pantas buat bahagia, dan aku gak yakin aku orang yang tepat buat itu. semoga setelah ini kamu nemuin seseorang yang bisa lebih jagain kamu.

tolong jaga kesehatan ya, jangan sering begadang, jangan nyakitin diri sendiri. dunia masih butuh kamu. kalo kamu sedih, cerita ya. jangan dipendem sendiri.

aku mungkin gak akan tau kabar kamu lagi setelah ini, tapi aku akan selalu doain yang terbaik buat kamu. terima kasih buat semuanya. goodbye, and take care always.`,

`🖤 *Akhir Cerita Kita*

Mungkin ini bukan yang kamu harapkan. Tapi aku udah coba mikir ratusan kali dan jawabannya tetap sama: hubungan ini harus kita akhiri. Bukan karena aku gak cinta, tapi karena aku udah terlalu sering bikin kamu terluka.

Aku tau aku banyak kekurangan. Aku terlalu sensitif, terlalu menuntut, kadang malah cuek. Dan kamu masih tetap bertahan. Tapi aku gak bisa terus nyakitin kamu sambil pura-pura kita baik-baik aja.

Makasih udah hadir dalam hidupku. Udah kasih warna, kasih tawa, kasih rasa nyaman yang dulu aku kira gak akan pernah aku dapetin. Tapi pada akhirnya, rasa nyaman pun bisa berubah jadi luka.

Jangan salahin diri kamu ya, kamu udah ngelakuin yang terbaik. Justru aku yang gak bisa jadi orang yang kamu harapin. Aku bukan orang baik, tapi kamu selalu sabar ngadepin aku. Kamu hebat banget.

Setelah ini mungkin kita gak akan komunikasi lagi. Tapi doaku masih sama: semoga kamu bahagia, walau bukan sama aku. Semoga kamu tetap kuat, tetap jadi versi terbaik dari dirimu.

Terima kasih untuk segalanya. Aku pamit.`,

`✨ *Terima Kasih, Tapi Aku Harus Pergi*

Kita pernah sejauh ini, pernah sebahagia itu, dan pernah sama-sama saling butuh. Tapi waktu berubah. Rasa berubah. Dan aku pun berubah. Bukan karena aku ingin, tapi karena kita sama-sama terluka dalam diam.

Kamu pernah jadi alasanku bangun pagi, jadi alasan aku semangat ngejalanin hari. Tapi akhir-akhir ini, semua terasa hambar. Kita terlalu banyak pura-pura kuat, pura-pura gak masalah, padahal dalam hati kita hancur.

Aku gak bisa lanjut dengan kondisi kita yang sekarang. Kita terlalu sering saling menyakiti. Maaf, aku terlalu egois, dan gak pernah benar-benar bisa jadi sandaran yang kuat buat kamu.

Tapi aku bersyukur pernah kenal kamu, pernah dicintai sama kamu. Itu adalah hadiah terbaik dalam hidupku. Meski akhir kisah kita gak seperti di film-film romantis, tapi semuanya tetap bermakna.

Hidup kamu harus tetap berjalan. Jangan menoleh ke belakang, karena aku sudah gak ada di situ. Lanjutkan langkahmu, jangan ragu. Aku akan selalu mendoakanmu dari jauh.

Selamat tinggal. Terima kasih untuk segalanya.`,

`💌 *Untuk Kamu, yang Pernah Aku Sayangi*

Hari ini aku tulis ini sambil gemeteran. Rasanya berat banget. Tapi aku harus jujur sama perasaanku. Kita harus berhenti. Aku udah gak bisa terus menahan semua ini, semua rasa sakit yang lama-lama bikin hati mati rasa.

Kamu pernah jadi pelangi di hari mendungku. Kamu pernah buat aku ngerasa spesial. Tapi sekarang kita lebih sering bertengkar daripada ketawa bareng. Hubungan ini berubah, dan itu bukan salah siapa-siapa. Kita cuma gak sejalan lagi.

Aku gak pengen kamu terus berharap sama seseorang yang gak bisa jaga perasaan kamu sepenuhnya. Kamu berhak dapet cinta yang utuh, bukan sisa-sisa dari seseorang yang udah lelah.

Maafin aku karena harus nyerah. Tapi ini lebih baik daripada kita terus saling lukai. Lebih baik kita pisah dalam doa, daripada bertahan dalam luka.

Kamu akan selalu jadi bagian indah dari ceritaku. Tapi setiap cerita harus punya akhir, kan? Ini akhir dari kita.

Terima kasih sudah menjadi rumah. Sekarang, ayo kita bangun rumah baru — sendiri-sendiri.`,

`🌙 *Surat Malam Terakhir Buat Kamu*

Malam ini aku gak bisa tidur. Pikiranku terus muter. Dan aku sadar, aku harus berhenti. Harus berhenti menyakiti kamu dengan harapan-harapan yang aku sendiri gak bisa wujudin.

Aku cuma pengen bilang: maaf dan makasih. Maaf karena aku pernah janji akan tetap tinggal tapi ternyata harus pergi. Maaf karena sering bikin kamu ngerasa gak cukup. Padahal kamu udah ngasih segalanya.

Makasih karena udah pernah sayang aku dengan tulus. Makasih udah berjuang. Tapi sekarang waktunya kamu istirahat. Kamu pantas dapet ketenangan, bukan kecemasan terus-menerus dariku.

Aku udah gak bisa nyamar jadi bahagia. Dan aku juga gak mau bohongin kamu lagi. Aku gak bahagia. Kita gak bahagia. Jadi tolong... biarkan aku pergi.

Jaga diri kamu. Jaga hatimu. Jangan nyakitin diri sendiri cuma karena kehilangan aku. Kamu lebih kuat dari yang kamu pikir.

Terima kasih atas segalanya. Semoga suatu hari nanti kita bisa senyum kalau ingat semua ini. Tapi malam ini, biarkan aku pamit.`,
`🌙 *Goodnight Cinta, My Favorite Human*

Goodnight cinta, i hope kamu lagi rebahan dengan tenang sekarang. Tubuh kamu udah kerja keras seharian, dan kamu pantas buat istirahat. Aku harap selimut yang kamu pakai malam ini senyaman pelukanku yang belum bisa kamu rasain secara langsung. Tapi perasaan ini nyata.

Aku cuma pengen bilang… aku bangga sama kamu. Banget. Apapun yang kamu alami hari ini—cape, stress, sedih, atau bahkan marah—kamu tetap luar biasa. You showed up, you tried, and that’s more than enough. You're doing great, even when you feel like you're not.

Semoga malam ini kamu tidur nyenyak banget, mimpi yang indah, dan bangun besok dengan hati yang damai. Bukan overthinking, bukan rasa takut, tapi ketenangan. Kenyamanan. Rasa dicintai, rasa dihargai. Karena kamu pantas dapet itu semua.

Dan kalau kamu lagi ga enak badan, atau mood kamu lagi turun, aku cuma bisa bilang satu hal: aku juga ngerasain sakitnya. Rasanya pengen gantiin semua rasa gak enak itu. Like, what’s the point of the world feeling okay if you don’t?

I swear, kalau kamu ga sembuh-sembuh juga, i’ll make the whole world feel it too. Karena kalau kamu gak bahagia, dunia juga gak pantes bahagia. Maybe i’m crazy for saying that… or maybe i’m just madly, deeply in love with you.

Kamu bukan cuma seseorang. Kamu tuh tempat aku pulang. Suara yang aku cari pas bangun, dan aku rinduin tiap malam sebelum tidur. Kamu adalah bagian dari doaku, bahkan ketika aku udah lupa doain diri sendiri.

Aku bisa ngomong hal ini berkali-kali dan gak akan pernah cukup: *I love you.* Lebih dari kata-kata bisa ungkapin. Lebih dari semua peluk dan cium yang belum sempat aku kasih.

Jadi sekarang… tarik napas dalam-dalam. Tutup mata kamu. Biarin hatimu tenang. Aku di sini. Selalu. Kamu gak sendiri. Kamu dicintai. Kamu cukup. Kamu aman.

Goodnight, love of my life. Semoga kita ketemu di mimpi malam ini. Jangan lupa datang ya... aku nunggu. 🤍👀`
  ]

  const result = longtexts[Math.floor(Math.random() * longtexts.length)]
  reply(result)
  db.data.users[m.sender].limit -= 1
}
  break
 case 'req': {
 if (!isPremium) return reply(mess.premium)
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!text) return reply(`Kirim pesan permintaan fitur yang ingin kamu request!\nContoh: .reqfitur tambahkan fitur anonymous chat`)
  if (budy.match(`tobrut|susu|seksi|sexy|kontol|goblok|tolol|anjing`)) return reply('DILARANG REQ YANG BERHUBUNGAN TOXIC/DAN18+!');
  let teks = `📩 *Request Fitur Baru*\n\nDari: @${m.sender.split('@')[0]}\n\n📌 Pesan:\n${text}`
  let fotonya = ppuser// Ganti jika ingin gambar lain

  let ownerJIDs = ['62882001935917@s.whatsapp.net'] // <- isi JID owner di sini (boleh lebih dari 1)

  for (let id of ownerJIDs) {
    mell.sendMessage(id, {
      image: { url: fotonya },
      caption: teks,
      mentions: [m.sender]
    })
  }

  // Kirim juga ke saluran publik / grup log
  let saluran = '120363420106434974@newsletter' // <- isi JID grup log atau saluran
  mell.sendMessage(saluran, {
    image: { url: fotonya },
    caption: teks,
    mentions: [m.sender]
  })

  reply('✅ Permintaan fitur kamu sudah dikirim ke owner bot.\nTerima kasih atas masukannya!')
  db.data.users[m.sender].limit -= 1
  break
}
case 'upch': {
  if (!isCreator) return reply(mess.Owner);
  if (!text) return reply(`📤 Format penggunaan:
1. Kirim teks:
.upch Halo semuanya!

2. Kirim gambar:
.upch img|https://example.com/gambar.jpg|Ini caption

3. Kirim video:
.upch vid|https://example.com/video.mp4|Ini video terbaru`);

  const channelJid = '120363402186970080@newsletter'; // Ganti ke ID saluran kamu
  const [mode, url, caption] = text.split('|');

  try {
    if (mode === 'img') {
      if (!url) return reply('❌ URL gambar tidak valid.');
      await mell.sendMessage(channelJid, {
        image: { url },
        caption: caption || ''
      });
      return reply('✅ Gambar berhasil dikirim ke saluran.');
    }

    if (mode === 'vid') {
      if (!url) return reply('❌ URL video tidak valid.');
      await mell.sendMessage(channelJid, {
        video: { url },
        caption: caption || ''
      });
      return reply('✅ Video berhasil dikirim ke saluran.');
    }

    // Default: kirim teks biasa
    await mell.sendMessage(channelJid, {
      text: text
    });
    return reply('✅ Pesan teks berhasil dikirim ke saluran.');

  } catch (e) {
    console.error('[UPCH ERROR]', e);
    reply('❌ Gagal mengirim ke saluran. Periksa link media & pastikan bot sudah join saluran.');
  }
}
break;

/////////////BATAS GABUT DAN STICKER\\\\\\\\\\\\
case 'swm': case 'steal': case 'stickerwm': case 'take': case 'wm': {
const userLevel = db.data.users[sender]?.level || 1
  if (userLevel < 10) return reply(`🚫 Fitur ini hanya bisa digunakan saat level 10 ke atas!\n📊 Level kamu saat ini: ${userLevel}`)
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 const getRandom = (ext) => {
 return `${Math.floor(Math.random() * 10000)}${ext}`
 }
	let ahuh = args.join(' ').split('|')
	let satu = ahuh[0] !== '' ? ahuh[0] : `yoy`
	let dua = typeof ahuh[1] !== 'undefined' ? ahuh[1] : ``
	let { Sticker, createSticker, StickerTypes } = require('wa-sticker-formatter')
	let media = await mell.downloadAndSaveMediaMessage(quoted)
	let jancok = new Sticker(media, {
	pack: satu, // The pack name
	author: dua, // The author name
	type: StickerTypes.FULL, // The sticker type
	categories: ['🤩', '🎉'], // The sticker category
	id: '12345', // The sticker id
	quality: 70, // The quality of the output file
	background: '#FFFFFF00' // The sticker background color (only for full stickers)
	})
	let stok = getRandom(".webp")
	let nono = await jancok.toFile(stok)
	let nah = fs.readFileSync(nono)
	await mell.sendMessage(from,{sticker: nah},{quoted: m})
	await fs.unlinkSync(stok)
	await fs.unlinkSync(media)
	db.data.users[m.sender].limit -= 10
}
	break
	
case 'iqc': {   
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
    try {
        // Pastikan ada teks yang dikirim
        if (!text) {
            reply('Format salah! Gunakan: .iqc jam|batre|pesan\nContoh: .iqc 18:00|40|hai hai');
            break;
        }

        // Pisahkan parameter
        const parts = text.split('|');
        if (parts.length < 3) {
            replyDinzID('Format salah! Gunakan:\n.iqc jam|batre|pesan\nContoh:\n.iqc 18:00|40|hai hai');
            break;
        }

        const [time, battery, ...messageParts] = parts;
        const message = messageParts.join('|').trim();

        // Validasi input
        if (!time || !battery || !message) {
            reply('Format tidak lengkap! Pastikan mengisi jam, batre, dan pesan');
            break;
        }

        // Kirim indikator proses
        await mell.sendMessage(m.chat, { react: { text: '⏳', key: m.key } });

        // Encode parameter URL
        const encodedTime = encodeURIComponent(time);
        const encodedMessage = encodeURIComponent(message);
        const url = `https://brat.siputzx.my.id/iphone-quoted?time=${encodedTime}&batteryPercentage=${battery}&carrierName=INDOSAT&messageText=${encodedMessage}&emojiStyle=apple`;

        // Fetch gambar
        const axios = require('axios');
        const response = await axios.get(url, { responseType: 'arraybuffer' });
        
        if (!response.data) {
            throw new Error('Gagal mendapatkan gambar dari server');
        }

        // Kirim hasil
        await mell.sendMessage(m.chat, {
            image: Buffer.from(response.data),
            caption: '✅ Pesan iPhone quote berhasil dibuat'
        }, { quoted: m });

        // Tandai selesai
        await mell.sendMessage(m.chat, { react: { text: '✅', key: m.key } });

    } catch (error) {
        console.error('Error di iqc:', error);
        reply(`❌ Error: ${error.message || 'Terjadi kesalahan saat memproses'}`);
    }
    db.data.users[m.sender].limit -= 1
    break;
}

case 'qc': {
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  let teks = text || m.quoted?.text;
  if (!teks) return reply('❌ Masukkan teks atau reply ke pesan.');

  try {
    const axios = require('axios');
    let url = `https://zenz.biz.id/maker/quotedchat?text=${encodeURIComponent(teks)}`;
    let res = await axios.get(url, { responseType: 'arraybuffer' });
    let buffer = Buffer.from(res.data, 'binary');

    await mell.sendImageAsSticker(m.chat, buffer, m, {
      packname: "sticker by",
      author: "dikz"
    });

  } catch (err) {
    console.error('❌ QC Error:', err);
    reply('❌ Gagal membuat sticker quoted chat.');
  }
}
 db.data.users[m.sender].limit -= 1
break;

case "bratvid": case "bratvideo":{
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
     if (!isPremium) return reply(mess.premium)
    if (!text) return reply("[❗] Input teks tidak ditemukan! Kirim perintah dengan format: .bratvid <teks>");
        mell.sendMessage(m.chat, { react: { text: `⏱️`, key: m.key }})
    try {
        let brat = `https://api.siputzx.my.id/api/m/brat?text=${encodeURIComponent(text)}&isAnimated=true&delay=500`;
        let response = await axios.get(brat, { responseType: "arraybuffer" });
        let videoBuffer = response.data;
        let stickerBuffer = await mell.sendVideoAsSticker(m.chat, videoBuffer, m, {
            packname: "Stiker By",
            author: "zoen-botz",
        });
        console.log("Stiker berhasil dibuat:", stickerBuffer);
    } catch (err) {
        console.error("Error:", err);
        reply("[❗] Maaf, terjadi kesalahan saat mencoba membuat stiker video. Silakan coba lagi.");
    }
}
db.data.users[m.sender].limit -= 1
break;




case 'fstik':
case 'stickersearch':
case 'stickerinfo': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  
    try {
        // Cek apakah ada query pencarian
        if (!text) {
            reply('❌ Masukkan nama stiker atau link Telegram!\nContoh:\n.fstik kucing lucu 5\n.fstik https://t.me/addstickers/nama_paket 10');
            break;
        }

        // Ekstrak jumlah stiker yang diminta (default: 5)
        const parts = text.split(' ');
        let stickerCount = 5; // Default jumlah stiker
        let query = text;
        
        // Cek apakah bagian terakhir adalah angka
        if (!isNaN(parts[parts.length - 1])) {
            stickerCount = parseInt(parts.pop());
            query = parts.join(' ').trim();
            
            // Batasi maksimal 30 stiker
            if (stickerCount > 30) {
                reply('⚠️ Maksimal 30 stiker saja ya!');
                stickerCount = 30;
            }
        }

        // Kirim indikator proses
        await reply(`🔎 Mencari stiker (${stickerCount} yang diminta)...`);

        // Fungsi utama fstik
        const fstik = {
            api: {
                base: 'https://api.fstik.app',
                endpoints: {
                    direct: '/getStickerSetByName',
                    search: '/searchStickerSet'
                }
            },
            headers: {
                'accept': 'application/json, text/plain, */*',
                'content-type': 'application/json',
                'origin': 'https://webapp.fstik.app',
                'referer': 'https://webapp.fstik.app/',
                'user-agent': 'NB Android/1.0.0'
            },
            
            // Fungsi pencarian
            search: async (query, limit = 1) => {
                try {
                    const isLink = query.startsWith('https://t.me/addstickers/');
                    let result;
                    
                    if (isLink) {
                        const name = query.split('/addstickers/')[1]?.trim();
                        if (!name) throw new Error('Link tidak valid');
                        
                        const res = await axios.post(
                            fstik.api.base + fstik.api.endpoints.direct,
                            { name, user_token: null },
                            { headers: fstik.headers, timeout: 10000 }
                        );
                        
                        result = res.data?.result;
                        if (!result) throw new Error('Paket stiker tidak ditemukan');
                        
                        return {
                            success: true,
                            result: {
                                title: result.title,
                                name: result.name,
                                description: result.description,
                                tags: result.tags,
                                stickerCount: result.stickers?.length || 0,
                                stickers: result.stickers?.map((s) => {
                                    const thumb_id = s.thumb?.file_id ?? s.thumb?.fileid;
                                    return {
                                        image_url: thumb_id ? `${fstik.api.base}/file/${thumb_id}/sticker.webp` : null
                                    };
                                })
                            }
                        };
                    } else {
                        const res = await axios.post(
                            fstik.api.base + fstik.api.endpoints.search,
                            { query, skip: 0, limit: limit, type: '', kind: 'regular', user_token: null },
                            { headers: fstik.headers, timeout: 10000 }
                        );
                        
                        const sets = res.data?.result?.stickerSets;
                        if (!sets || sets.length === 0) throw new Error('Paket stiker tidak ditemukan');
                        
                        // Ambil stiker dari semua set yang ditemukan
                        const allStickers = [];
                        for (const set of sets) {
                            const stickers = set.stickers?.map((s) => {
                                const thumb_id = s.thumb?.file_id ?? s.thumb?.fileid;
                                return {
                                    setTitle: set.title,
                                    setName: set.name,
                                    image_url: thumb_id ? `${fstik.api.base}/file/${thumb_id}/sticker.webp` : null
                                };
                            });
                            if (stickers) allStickers.push(...stickers);
                        }
                        
                        return {
                            success: true,
                            result: {
                                title: sets[0].title,
                                name: sets[0].name,
                                description: sets[0].description,
                                tags: sets[0].tags,
                                stickerCount: allStickers.length,
                                stickers: allStickers.slice(0, stickerCount) // Batasi sesuai permintaan
                            }
                        };
                    }
                } catch (error) {
                    throw new Error(error.message);
                }
            }
        };

        // Cari stiker (limit 3 set untuk pencarian nama)
        const { success, result } = await fstik.search(query, 3);
        
        if (!success || !result || result.stickerCount === 0) {
            reply('❌ Paket stiker tidak ditemukan');
            break;
        }

        // Buat info stiker
        const info = `*📌 Info Paket Stiker*\n\n` +
                    `*Judul:* ${result.title}\n` +
                    `*Nama Paket:* ${result.name}\n` +
                    `*Deskripsi:* ${result.description || '-'}\n` +
                    `*Tags:* ${result.tags?.join(', ') || '-'}\n` +
                    `*Total Stiker:* ${result.stickerCount}\n` +
                    `*Link:* https://t.me/addstickers/${result.name}\n\n` +
                    `Mengirim ${Math.min(result.stickers.length, stickerCount)} stiker...`;

        // Kirim info dan stiker pertama
        await mell.sendMessage(m.chat, {
            image: { url: result.stickers[0]?.image_url || 'https://via.placeholder.com/512' },
            caption: info
        }, { quoted: m });

        // Kirim stiker sesuai permintaan
        const stickersToSend = result.stickers.slice(0, stickerCount);
        for (const [index, stiker] of stickersToSend.entries()) {
            if (stiker.image_url) {
                await mell.sendMessage(m.chat, {
                    sticker: { url: stiker.image_url }
                }, { quoted: m });
                
                // Delay 500ms antara stiker (kecuali stiker terakhir)
                if (index < stickersToSend.length - 1) {
                    await new Promise(resolve => setTimeout(resolve, 500));
                }
            }
        }
    db.data.users[m.sender].limit -= 1
    } catch (e) {
        console.error('FStik Error:', e);
        reply(`❌ Gagal: ${e.message}`);
    }
    break;
}




case "brat3": { 
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('❌ Masukkan teks untuk membuat stiker.');
 mell.sendMessage(m.chat, { react: { text: "⏱️",key: m.key,}})
 try {
 const url = `https://api.asagiofficial.idnet.my.id/imagecreator/brat?text=${encodeURIComponent(text)}`;
 const response = await axios.get(url, { responseType: "arraybuffer" });


 const { Sticker } = require('wa-sticker-formatter');
 const sticker = new Sticker(response.data, {
 pack: packname,
 author: author,
 type: "image",
 });

 const stikerBuffer = await sticker.toBuffer();
 mell.sendMessage(m.chat, { sticker: stikerBuffer }, { quoted: qloc });

 } catch (err) {
 console.error("❌ Error:", err);
 reply("Terjadi kesalahan saat membuat stiker.");
 }
 db.data.users[m.sender].limit -= 1

}
break

case "brat2": { 
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('❌ Masukkan teks untuk membuat stiker.');
 mell.sendMessage(m.chat, { react: { text: "⏱️",key: m.key,}})
 try {
 const url = `https://api.nekorinn.my.id/maker/brat-v2?text=${encodeURIComponent(text)}`;
 const response = await axios.get(url, { responseType: "arraybuffer" });


 const { Sticker } = require('wa-sticker-formatter');
 const sticker = new Sticker(response.data, {
 pack: packname,
 author: author,
 type: "image",
 });

 const stikerBuffer = await sticker.toBuffer();
 mell.sendMessage(m.chat, { sticker: stikerBuffer }, { quoted: qloc });

 } catch (err) {
 console.error("❌ Error:", err);
 reply("Terjadi kesalahan saat membuat stiker.");
 }
 db.data.users[m.sender].limit -= 1

}
break


case 'brat1': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('⚠️ Masukkan teks untuk dijadikan stiker. Contoh: .brat aku ganteng')

 const { createCanvas } = require('canvas')
 const { Sticker } = require('wa-sticker-formatter')

 // Buat canvas dan gambar teks
 const canvas = createCanvas(512, 512)
 const ctx = canvas.getContext('2d')

 ctx.fillStyle = '#000000'
 ctx.fillRect(0, 0, canvas.width, canvas.height)

 ctx.fillStyle = '#ffffff'
 ctx.font = 'bold 40px Sans'
 ctx.textAlign = 'center'
 ctx.textBaseline = 'middle'
 ctx.fillText(text, canvas.width / 2, canvas.height / 2)

 const buffer = canvas.toBuffer()

 // Buat sticker dari gambar buffer
 const sticker = new Sticker(buffer, {
 pack: "diki",
 author: "punya siti",
 type: 'full',
 categories: ['🔥'],
 })

 mell.sendMessage(m.chat, { sticker: await sticker.toBuffer() }, { quoted: m })
  db.data.users[m.sender].limit -= 1
}
break;


case "brat": { 
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('❌ Masukkan teks untuk membuat stiker.');
 mell.sendMessage(m.chat, { react: { text: "⏱️",key: m.key,}})
 try {
 const url = `https://api.hanggts.xyz/imagecreator/brat?text=${encodeURIComponent(text)}`;
 const response = await axios.get(url, { responseType: "arraybuffer" });

 const { Sticker } = require('wa-sticker-formatter');
 const sticker = new Sticker(response.data, {
 pack: packname,
 author: author,
 type: "image",
 });

 const stikerBuffer = await sticker.toBuffer();
 mell.sendMessage(m.chat, { sticker: stikerBuffer }, { quoted: m });

 } catch (err) {
 console.error("❌ Error:", err);
 reply("Terjadi kesalahan saat membuat stiker.");
 }
  db.data.users[m.sender].limit -= 1
}
break



case 'tomp3': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  try {
    let videoMsg

    if (m.quoted && m.quoted.message && m.quoted.message.videoMessage) {
      videoMsg = m.quoted.message.videoMessage
    } else if (m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.videoMessage) {
      videoMsg = m.message.extendedTextMessage.contextInfo.quotedMessage.videoMessage
    }

    if (!videoMsg) return reply('❌ Balas video dengan caption *.tomp3*')

    reply('⏳ Mengubah video menjadi suara...')

    // Download video
    const stream = await downloadContentFromMessage(videoMsg, 'video')
    let buffer = Buffer.from([])
    for await (const chunk of stream) buffer = Buffer.concat([buffer, chunk])

    const tmpPath = './tmp_' + Date.now()
    const inputPath = tmpPath + '.mp4'
    const outputPath = tmpPath + '.mp3'
    fs.writeFileSync(inputPath, buffer)

    // Convert to mp3
    ffmpeg(inputPath)
      .toFormat('mp3')
      .save(outputPath)
      .on('end', async () => {
        const audio = fs.readFileSync(outputPath)
        await mell.sendMessage(m.chat, {
          audio,
          mimetype: 'audio/mpeg',
          ptt: true
        }, { quoted: m })
        fs.unlinkSync(inputPath)
        fs.unlinkSync(outputPath)
      })
      .on('error', (err) => {
        console.error(err)
        reply('❌ Gagal convert. Pastikan ffmpeg sudah terinstall.')
        fs.existsSync(inputPath) && fs.unlinkSync(inputPath)
      })

  } catch (err) {
    console.error('TOMP3 ERROR:', err)
    reply('❌ Terjadi kesalahan saat convert video ke suara.')
  }
}
db.data.users[m.sender].limit -= 1
break;


case 'toimg': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!m.quoted || m.quoted.mtype !== 'stickerMessage') return reply('❌ Balas sticker dengan perintah *toimg*!')

  try {
    reply('⏳ Mengubah sticker jadi foto...')
    let media = await mell.downloadMediaMessage(m.quoted)
    await mell.sendMessage(m.chat, {
      image: media,
      caption: '✅ Berhasil mengubah sticker menjadi foto.'
    }, { quoted: m })
  } catch (e) {
    console.log(e)
    reply('❌ Gagal mengubah sticker ke foto.')
  }
  db.data.users[m.sender].limit -= 1
  break
}
case 'smeme': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  const { Sticker } = require('wa-sticker-formatter');
  const axios = require('axios');
  const path = require('path');
  const fs = require('fs');
  const FormData = require('form-data');

  const q = m.quoted ? m.quoted : m;
  const mime = q.msg?.mimetype || q.mimetype || '';

  if (!/image/.test(mime)) {
    return reply(`❌ Balas gambar dengan perintah:\n${prefix + command} <teks atas>|<teks bawah>`);
  }

  if (!text.includes('|')) {
    return reply(`⚠️ Format salah!\nContoh:\n${prefix + command} atas|bawah`);
  }

  const [atas, bawah] = text.split('|');

  await mell.sendMessage(m.chat, { react: { text: '🖼️', key: m.key } });

  const mediaBuffer = await q.download();
  const ext = mime.split('/')[1] || 'png';
  const tempFile = path.join(__dirname, `${Date.now()}.${ext}`);

  fs.writeFileSync(tempFile, mediaBuffer);

  async function uploadToUguu(filePath) {
    const form = new FormData();
    form.append('files[]', fs.createReadStream(filePath));
    const { data } = await axios.post('https://uguu.se/upload', form, {
      headers: form.getHeaders()
    });
    return data.files[0].url;
  }

  async function createSticker(url) {
    const metadata = {
      type: 'full',
      pack: 'Raff-Botz',
      author: 'Raf Host',
      quality: 100
    };
    return (new Sticker(url, metadata)).toBuffer();
  }

  try {
    const imageUrl = await uploadToUguu(tempFile);
    const memeUrl = `https://api.memegen.link/images/custom/${encodeURIComponent(atas || ' ')}`
      + `/${encodeURIComponent(bawah || ' ')}.png?background=${imageUrl}`;

    const stickerBuffer = await createSticker(memeUrl);

    await mell.sendMessage(m.chat, {
      sticker: stickerBuffer
    }, { quoted: m });

    await mell.sendMessage(m.chat, { react: { text: '✅', key: m.key } });
  } catch (err) {
    console.error(err);
    reply('❌ Gagal membuat meme sticker.');
  } finally {
    fs.unlinkSync(tempFile);
  }
}
 db.data.users[m.sender].limit -= 1
break;
///////BATAS GABUT DAN GAME\\\\\\\

case 'math': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (global.math?.[m.chat]) return reply('❗ Masih ada soal yang belum dijawab!')

  const soal = require('./game/math.json')
  const pilih = soal[Math.floor(Math.random() * soal.length)]

  global.math = global.math || {}
  global.math[m.chat] = {
    soal: pilih.soal,
    jawaban: pilih.jawaban,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawabannya adalah: *${pilih.jawaban}*`)
      delete global.math[m.chat]
    }, 60 * 1000)
  }

  reply(`🧠 *Game Matematika*\n\n❓ Soal: *${pilih.soal}*\n⏱️ Jawab dalam 1 menit!`)
  db.data.users[m.sender].limit -= 1
}
break

case 'mathhard': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (global.mathhard?.[m.chat]) return reply('❗ Masih ada soal yang belum dijawab!')

  const soal = require('./game/mathhard.json')
  const pilih = soal[Math.floor(Math.random() * soal.length)]

  global.mathhard = global.mathhard || {}
  global.mathhard[m.chat] = {
    soal: pilih.soal,
    jawaban: pilih.jawaban,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawabannya adalah: *${pilih.jawaban}*`)
      delete global.mathhard[m.chat]
    }, 90 * 1000)
  }

  reply(`🧠 *Game Matematika Sulit*\n\n❓ Soal: *${pilih.soal}*\n⏱️ Jawab dalam 1,5 menit!`)
  db.data.users[m.sender].limit -= 1
}
break

case 'tekateki': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (global.tekateki?.[m.chat]) return reply('❗ Masih ada teka-teki yang belum dijawab!')

  const soal = require('./game/tekateki.json')
  const pilih = soal[Math.floor(Math.random() * soal.length)]

  global.tekateki = global.tekateki || {}
  global.tekateki[m.chat] = {
    soal: pilih.soal,
    jawaban: pilih.jawaban,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawabannya adalah: *${pilih.jawaban}*`)
      delete global.tekateki[m.chat]
    }, 90 * 1000)
  }

  reply(`🧩 *Teka-Teki*\n\n❓ *${pilih.soal}*\n⏱️ Jawab dalam 1,5 menit!`)
  db.data.users[m.sender].limit -= 1
}
break

 case 'suit': {
    if (!m.mentionedJid[0]) return reply(`Contoh: ${prefix}suit @user`)

    let p1 = m.sender
    let p2 = m.mentionedJid[0]

    if (p1 === p2) return reply('❗ Tidak bisa suit dengan diri sendiri.')

    global.suit = global.suit || {}

    if (global.suit[m.chat]) return reply('❗ Masih ada suit yang belum selesai di chat ini.')

    global.suit[m.chat] = {
        p1, p2,
        chat: m.chat,
        status: 'pending',
        pilihan: {},
        timeout: setTimeout(() => {
            delete global.suit[m.chat]
            mell.sendMessage(m.chat, { text: `⏳ Waktu habis! Suit dibatalkan.` }, { quoted: m })
        }, 60000)
    }

    mell.sendMessage(p1, { text: `🤖 Kamu menantang suit ${mell.getName(p2)}\nBalas pesan ini dengan *batu*, *gunting*, atau *kertas*.` })
    mell.sendMessage(p2, { text: `🤖 Kamu ditantang suit oleh ${mell.getName(p1)}\nBalas pesan ini dengan *batu*, *gunting*, atau *kertas*.` })

    reply(`✅ Suit dimulai antara @${p1.split`@`[0]} dan @${p2.split`@`[0]}\nBot akan kirim pesan ke masing-masing.`)
}
break

case 'tictactoe': case 'ttt': {
  if (!m.isGroup) return reply('❗Fitur ini hanya bisa digunakan di grup.')
  if (!m.mentionedJid[0]) return reply(`🚫 Tag lawan mainnya!\nContoh: ${prefix + command} @user`)
  
  let pemainX = m.sender
  let pemainO = m.mentionedJid[0]
  let id = m.chat

  if (pemainO == pemainX) return reply('🫵 Gak bisa main sendiri dong!')
  if (global.tictactoe[id]) return reply('❗Masih ada game TicTacToe yang belum selesai di chat ini!')

  // Kirim konfirmasi ke lawan
  global.tictactoe[id] = {
    pemainX,
    pemainO,
    konfirmasi: true,
    timeout: setTimeout(() => {
      delete global.tictactoe[id]
      mell.sendMessage(m.chat, { text: `⏰ Waktu habis! Tantangan TicTacToe dibatalkan.` }, { quoted: m })
    }, 60_000)
  }

  mell.sendMessage(m.chat, {
    text: `👋 @${pemainO.split('@')[0]}, kamu ditantang main *TicTacToe* oleh @${pemainX.split('@')[0]}.\n\nKetik *Y* untuk terima atau *N* untuk tolak.`,
    mentions: [pemainO, pemainX]
  }, { quoted: m })
  break
}

case 'delttt': {
  if (!global.tictactoe[m.chat]) return reply('❌ Tidak ada game yang sedang berlangsung.')
  delete global.tictactoe[m.chat]
  reply('✅ Game TicTacToe dibatalkan.')
  break
}


case 'family100': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  reply(mess.wait)
  try {
    const res = await fetch('https://api.siputzx.my.id/api/games/family100')
    const json = await res.json()

    if (!json.status || !json.data?.soal) return reply('❌ Gagal mengambil soal.')

    const soal = json.data.soal
    const jawaban = json.data.jawaban.map(v => v.toLowerCase())

    global.family100 = global.family100 || {}
    global.family100[m.chat] = {
      soal,
      jawaban,
      ditemukan: [],
      timeout: setTimeout(() => {
        reply(`⏰ Waktu habis!\nJawaban lengkap:\n${jawaban.map(v => `✅ ${v}`).join('\n')}`)
        delete global.family100[m.chat]
      }, 90 * 1000)
    }

    reply(`🎮 *Family 100!*\n\n${soal}\n\n⏱️ Jawab sebanyak yang kamu bisa dalam *90 detik*!`)
    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('❌ Error saat memulai family100.')
  }
}
break

case 'asahotak': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  reply(mess.wait)
  try {
    const res = await fetch('https://api.siputzx.my.id/api/games/asahotak')
    const json = await res.json()

    if (!json.status || !json.data?.soal || !json.data?.jawaban) return reply('❌ Gagal mengambil soal.')

    const soal = json.data.soal
    const jawaban = json.data.jawaban.toLowerCase()

    global.asahOtak = global.asahOtak || {}
    global.asahOtak[m.chat] = {
      soal,
      jawaban,
      timeout: setTimeout(() => {
        reply(`⏰ Waktu habis!\nJawaban yang benar: *${jawaban}*`)
        delete global.asahOtak[m.chat]
      }, 60 * 1000) // 1 menit
    }

    reply(`🧠 *ASAH OTAK!*\n\n${soal}\n\n⏱️ Jawab dalam *60 detik*!`)
    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('❌ Terjadi kesalahan saat memulai game asah otak.')
  }
}
break

case 'tebakkata': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (global.tebakkata[m.chat]) return reply('❗ Masih ada soal belum terjawab!')

  let data = JSON.parse(fs.readFileSync('./game/tebakkata.json'))
  let pilih = data[Math.floor(Math.random() * data.length)] // ambil soal random

  reply(`🎮 *TEBAK KATA*\n🧩 ${pilih.soal}\nJumlah Huruf: ${pilih.jawaban.length}\n\n⏳ Jawab dalam 60 detik!`)

  global.tebakkata[m.chat] = {
    ...pilih,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawaban: *${pilih.jawaban}*`)
      delete global.tebakkata[m.chat]
    }, 60000)
  }
}
db.data.users[m.sender].limit -= 1
break

case 'susunkata': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (global.susunKata[m.chat]) return reply('❗ Masih ada soal belum terjawab!')

  let data = JSON.parse(fs.readFileSync('./game/susunKata.json'))
  let pilih = data[Math.floor(Math.random() * data.length)] // ambil soal random

  reply(`🎮 *TEBAK KATA*\n🧩 ${pilih.soal}\nJumlah Huruf: ${pilih.jawaban.length}\n\n⏳ Jawab dalam 60 detik!`)

  global.susunKata[m.chat] = {
    ...pilih,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawaban: *${pilih.jawaban}*`)
      delete global.susunKata[m.chat]
    }, 60000)
  }
}
db.data.users[m.sender].limit -= 1
break


case 'tebakhewan': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (global.tebakHewan[m.chat]) return reply('❗ Masih ada soal belum terjawab!')

  let data = JSON.parse(fs.readFileSync('./game/tebakhewan.json'))
  let pilih = data[Math.floor(Math.random() * data.length)] // ambil soal random

  reply(`🎮 *TEBAK HEWAN*\n ${pilih.soal}\nJumlah Huruf: ${pilih.jawaban.length}\n\n⏳ Jawab dalam 60 detik!`)

  global.tebakHewan[m.chat] = {
    ...pilih,
    timeout: setTimeout(() => {
      reply(`⏰ Waktu habis!\nJawaban: *${pilih.jawaban}*`)
      delete global.tebakHewan[m.chat]
    }, 60000)
  }
}
db.data.users[m.sender].limit -= 1
break


case 'ww':
case 'werewolf': {

let jimp = require("jimp")
const resize = async (image, width, height) => {
 const read = await jimp.read(image);
 const data = await read.resize(width, height).getBufferAsync(jimp.MIME_JPEG);
 return data;
};

let {
 emoji_role,
 sesi,
 playerOnGame,
 playerOnRoom,
 playerExit,
 dataPlayer,
 dataPlayerById,
 getPlayerById,
 getPlayerById2,
 killWerewolf,
 killww,
 dreamySeer,
 sorcerer,
 protectGuardian,
 roleShuffle,
 roleChanger,
 roleAmount,
 roleGenerator,
 addTimer,
 startGame,
 playerHidup,
 playerMati,
 vote,
 voteResult,
 clearAllVote,
 getWinner,
 win,
 pagi,
 malam,
 skill,
 voteStart,
 voteDone,
 voting,
 run,
 run_vote,
 run_malam,
 run_pagi
} = require('./lib/werewolf.js')

// [ Thumbnail ] 
let thumb =
 "https://user-images.githubusercontent.com/72728486/235316834-f9f84ba0-8df3-4444-81d8-db5270995e6d.jpg";

 const {
 sender,
 chat
 } = m;
 mell.werewolf = mell.werewolf ? mell.werewolf : {};
 const ww = mell.werewolf ? mell.werewolf : {};
 const data = ww[chat];
 const value = args[0];
 const target = args[1];

 // [ Membuat Room ]
 if (value === "create") {
 if (chat in ww) return reply("Group masih dalam sesi permainan");
 if (playerOnGame(sender, ww) === true)
 return reply("Kamu masih dalam sesi game");
 ww[chat] = {
 room: chat,
 owner: sender,
 status: false,
 iswin: null,
 cooldown: null,
 day: 0,
 time: "malem",
 player: [],
 dead: [],
 voting: false,
 seer: false,
 guardian: [],
 };
 await reply("Room berhasil dibuat, ketik *.ww join* untuk bergabung");

 // [ Join sesi permainan ]
 } else if (value === "join") {
 if (!ww[chat]) return reply("Belum ada sesi permainan");
 if (ww[chat].status === true)
 return reply("Sesi permainan sudah dimulai");
 if (ww[chat].player.length > 16)
 return reply("Maaf jumlah player telah penuh");
 if (playerOnRoom(sender, chat, ww) === true)
 return reply("Kamu sudah join dalam room ini");
 if (playerOnGame(sender, ww) === true)
 return reply("Kamu masih dalam sesi game");
 let data = {
 id: sender,
 number: ww[chat].player.length + 1,
 sesi: chat,
 status: false,
 role: false,
 effect: [],
 vote: 0,
 isdead: false,
 isvote: false,
 };
 ww[chat].player.push(data);
 let player = [];
 let text = `\n*⌂ W E R E W O L F - P L A Y E R*\n\n`;
 for (let i = 0; i < ww[chat].player.length; i++) {
 text += `${ww[chat].player[i].number}) @${ww[chat].player[i].id.replace(
 "@s.whatsapp.net",
 ""
 )}\n`;
 player.push(ww[chat].player[i].id);
 }
 text += "\nJumlah player minimal adalah 5 dan maximal 15";
 mell.sendMessage(
 m.chat, {
 text: text.trim(),
 contextInfo: {
 externalAdReply: {
 title: "W E R E W O L F",
 mediaType: 1,
 renderLargerThumbnail: true,
 thumbnail: await resize(thumb, 300, 175),
 sourceUrl: "",
 mediaUrl: thumb,
 },
 mentionedJid: player,
 },
 }, {
 quoted: m
 }
 );

 // [ Game Play ]
 } else if (value === "start") {
 if (!ww[chat]) return reply("Belum ada sesi permainan");
 if (ww[chat].player.length === 0)
 return reply("Room belum memiliki player");
 if (ww[chat].player.length < 5)
 return reply("Maaf jumlah player belum memenuhi syarat");
 if (playerOnRoom(sender, chat, ww) === false)
 return reply("Kamu belum join dalam room ini");
 if (ww[chat].cooldown > 0) {
 if (ww[chat].time === "voting") {
 clearAllVote(chat, ww);
 addTimer(chat, ww);
 return await run_vote(mell, chat, ww);
 } else if (ww[chat].time === "malem") {
 clearAllVote(chat, ww);
 addTimer(chat, ww);
 return await run_malam(mell, chat, ww);
 } else if (ww[chat].time === "pagi") {
 clearAllVote(chat, ww);
 addTimer(chat, ww);
 return await run_pagi(mell, chat, ww);
 }
 }
 if (ww[chat].status === true)
 return reply("Sesi permainan telah dimulai");
 if (ww[chat].owner !== sender)
 return reply(
 `Hanya @${ww[chat].owner.split("@")[0]} yang dapat memulai permainan`
 );
 let list1 = "";
 let list2 = "";
 let player = [];
 roleGenerator(chat, ww);
 addTimer(chat, ww);
 startGame(chat, ww);
 for (let i = 0; i < ww[chat].player.length; i++) {
 list1 += `(${ww[chat].player[i].number}) @${ww[chat].player[
 i
 ].id.replace("@s.whatsapp.net", "")}\n`;
 player.push(ww[chat].player[i].id);
 }
 for (let i = 0; i < ww[chat].player.length; i++) {
 list2 += `(${ww[chat].player[i].number}) @${ww[chat].player[
 i
 ].id.replace("@s.whatsapp.net", "")} ${
 ww[chat].player[i].role === "werewolf" ||
 ww[chat].player[i].role === "sorcerer"
 ? `[${ww[chat].player[i].role}]`
 : ""
 }\n`;
 player.push(ww[chat].player[i].id);
 }
 for (let i = 0; i < ww[chat].player.length; i++) {
 // [ Werewolf ]
 if (ww[chat].player[i].role === "werewolf") {
 if (ww[chat].player[i].isdead != true) {
 var textt = `Hai ${mell.getName(
 ww[chat].player[i].id
 )}, Kamu telah dipilih untuk memerankan *Werewolf* ${emoji_role(
 "werewolf"
 )} pada permainan kali ini, silahkan pilih salah satu player yang ingin kamu makan pada malam hari ini\n*LIST PLAYER*:\n${list2}\n\nKetik *.wwpc kill nomor* untuk membunuh player`;
 
 let row = [];
 for (let p = 0; p < ww[chat].player.length; p++) {
 row.push({
 title: `Kill Player ${ww[chat].player[p].number}`,
 rowId: `.wwpc kill ${ww[chat].player[p].number}`,
 description: `Untuk membunuh player ${ww[chat].player[p].number}`,
 });
 }
 const sections = [
 { title: "⌂ W E R E W O L F - G A M E", rows: row },
 ];
 const listMessage = {
 text: text,
 footer: `Player Hidup: ${playerHidup(
 sesi(m.chat, ww)
 )} Player Mati: ${playerMati(sesi(m.chat, ww))}`,
 title: "⌂ W E R E W O L F - G A M E\n",
 buttonText: "Clik here!",
 sections,
 mentions: player,
 };
 await mell.sendMessage(ww[chat].player[i].id, listMessage);
 
 await mell.sendMessage(ww[chat].player[i].id, {
 text: textt,
 mentions: player,
 });
 }

 // [ villager ]
 } else if (ww[chat].player[i].role === "warga") {
 if (ww[chat].player[i].isdead != true) {
 let texttt = `*⌂ W E R E W O L F - G A M E*\n\nHai ${mell.getName(
 ww[chat].player[i].id
 )} Peran kamu adalah *Warga Desa* ${emoji_role(
 "warga"
 )}, tetap waspada, mungkin *Werewolf* akan memakanmu malam ini, silakan masuk kerumah masing masing.\n*LIST PLAYER*:\n${list1}`;
 await mell.sendMessage(ww[chat].player[i].id, {
 text: texttt,
 mentions: player,
 });
 }

 // [ Penerawangan ]
 } else if (ww[chat].player[i].role === "seer") {
 if (ww[chat].player[i].isdead != true) {
 let texxt = `Hai ${mell.getName(
 ww[chat].player[i].id
 )} Kamu telah terpilih untuk menjadi *Penerawang* ${emoji_role(
 "seer"
 )}. Dengan sihir yang kamu punya, kamu bisa mengetahui peran pemain pilihanmu.\n*LIST PLAYER*:\n${list1}\n\nKetik *.wwpc dreamy nomor* untuk melihat role player`;
 
 let row = [];
 for (let p = 0; p < ww[chat].player.length; p++) {
 row.push({
 title: `Cek Player ${ww[chat].player[p].number}`,
 rowId: `.ww dreamy ${ww[chat].player[p].number}`,
 description: `Untuk melihat identitas player ${ww[chat].player[p].number}`,
 });
 }
 const sections = [
 { title: "⌂ W E R E W O L F - G A M E", rows: row },
 ];
 const listMessage = {
 text: text,
 footer: `Player Hidup: ${playerHidup(
 sesi(m.chat, ww)
 )} Player Mati: ${playerMati(sesi(m.chat, ww))}`,
 title: "⌂ W E R E W O L F - G A M E\n",
 buttonText: "Clik here!",
 sections,
 mentions: player,
 };
 await mell.sendMessage(ww[chat].player[i].id, listMessage);
 
 await mell.sendMessage(ww[chat].player[i].id, {
 text: texxt,
 mentions: player,
 });
 }
 } else if (ww[chat].player[i].role === "guardian") {
 if (ww[chat].player[i].isdead != true) {
 let teext = `Hai ${mell.getName(
 ww[chat].player[i].id
 )} Kamu terpilih untuk memerankan *Malaikat Pelindung* ${emoji_role(
 "guardian"
 )}, dengan kekuatan yang kamu miliki, kamu bisa melindungi para warga, silahkan pilih salah 1 player yang ingin kamu lindungi\n*LIST PLAYER*:\n${list1}\n\nKetik *.wwpc deff nomor* untuk melindungi player`;
 
 let row = [];
 for (let p = 0; p < ww[chat].player.length; p++) {
 row.push({
 title: `Lindungi Player ${ww[chat].player[p].number}`,
 rowId: `.ww deff ${ww[chat].player[p].number}`,
 description: `Untuk melindungi player ${ww[chat].player[p].number}`,
 });
 }
 const sections = [
 { title: "⌂ W E R E W O L F - G A M E", rows: row },
 ];
 const listMessage = {
 text: text,
 footer: `Player Hidup: ${playerHidup(
 sesi(m.chat, ww)
 )} Player Mati: ${playerMati(sesi(m.chat, ww))}`,
 title: "⌂ W E R E W O L F - G A M E\n",
 buttonText: "Clik here!",
 sections,
 mentions: player,
 };
 await mell.sendMessage(ww[chat].player[i].id, listMessage);
 
 await mell.sendMessage(ww[chat].player[i].id, {
 text: teext,
 mentions: player,
 });
 }

 // [ Sorcerer ]
 } else if (ww[chat].player[i].role === "sorcerer") {
 if (ww[chat].player[i].isdead != true) {
 let textu = `Hai ${mell.getName(
 ww[chat].player[i].id
 )} Kamu terpilih sebagai Penyihir ${emoji_role(
 "sorcerer"
 )}, dengan kekuasaan yang kamu punya, kamu bisa membuka identitas para player, silakan pilih 1 orang yang ingin kamu buka identitasnya\n*LIST PLAYER*:\n${list2}\n\nKetik *.wwpc sorcerer nomor* untuk melihat role player`;
 
 let row = [];
 for (let p = 0; p < ww[chat].player.length; p++) {
 row.push({
 title: `Cek Player ${ww[chat].player[p].number}`,
 rowId: `.ww sorcerer ${ww[chat].player[p].number}`,
 description: `Untuk melihat identitas player ${ww[chat].player[p].number}`,
 });
 }
 const sections = [
 { title: "⌂ W E R E W O L F - G A M E", rows: row },
 ];
 const listMessage = {
 text: text,
 footer: `Player Hidup: ${playerHidup(
 sesi(m.chat, ww)
 )} Player Mati: ${playerMati(sesi(m.chat, ww))}`,
 title: "⌂ W E R E W O L F - G A M E\n",
 buttonText: "Clik here!",
 sections,
 mentions: player,
 };
 await mell.sendMessage(ww[chat].player[i].id, listMessage);
 
 await mell.sendMessage(ww[chat].player[i].id, {
 text: textu,
 mentions: player,
 });
 }
 }
 }
 await mell.sendMessage(m.chat, {
 text: "*⌂ W E R E W O L F - G A M E*\n\nGame telah dimulai, para player akan memerankan perannya masing masing, silahkan cek chat pribadi untuk melihat role kalian. Berhati-hatilah para warga, mungkin malam ini adalah malah terakhir untukmu",
 contextInfo: {
 externalAdReply: {
 title: "W E R E W O L F",
 mediaType: 1,
 renderLargerThumbnail: true,
 thumbnail: await resize(thumb, 300, 175),
 sourceUrl: "",
 mediaUrl: thumb,
 },
 mentionedJid: player,
 },
 });
 await run(mell, chat, ww);
 } else if (value === "vote") {
 if (!ww[chat]) return reply("Belum ada sesi permainan");
 if (ww[chat].status === false)
 return reply("Sesi permainan belum dimulai");
 if (ww[chat].time !== "voting")
 return reply("Sesi voting belum dimulai");
 if (playerOnRoom(sender, chat, ww) === false)
 return reply("Kamu bukan player");
 if (dataPlayer(sender, ww).isdead === true)
 return reply("Kamu sudah mati");
 if (!target || target.length < 1)
 return reply("Masukan nomor player");
 if (isNaN(target)) return reply("Gunakan hanya nomor");
 if (dataPlayer(sender, ww).isvote === true)
 return reply("Kamu sudah melakukan voting");
 b = getPlayerById(chat, sender, parseInt(target), ww);
 if (b.db.isdead === true)
 return reply(`Player ${target} sudah mati.`);
 if (ww[chat].player.length < parseInt(target))
 return reply("Invalid");
 if (getPlayerById(chat, sender, parseInt(target), ww) === false)
 return reply("Player tidak terdaftar!");
 vote(chat, parseInt(target), sender, ww);
 return reply("✅ Vote");
 } else if (value == "exit") {
 if (!ww[chat]) return reply("Tidak ada sesi permainan");
 if (playerOnRoom(sender, chat, ww) === false)
 return reply("Kamu tidak dalam sesi permainan");
 if (ww[chat].status === true)
 return reply("Permainan sudah dimulai, kamu tidak bisa keluar");
 reply(`@${sender.split("@")[0]} Keluar dari permainan`, {
 withTag: true,
 });
 playerExit(chat, sender, ww);
 } else if (value === "delete") {
 if (!ww[chat]) return reply("Tidak ada sesi permainan");
 if (ww[chat].owner !== sender)
 return reply(
 `Hanya @${
 ww[chat].owner.split("@")[0]
 } yang dapat menghapus sesi permainan ini`
 );
 reply("Sesi permainan berhasil dihapus").then(() => {
 delete ww[chat];
 });
 } else if (value === "player") {
 if (!ww[chat]) return reply("Tidak ada sesi permainan");
 if (playerOnRoom(sender, chat, ww) === false)
 return reply("Kamu tidak dalam sesi permainan");
 if (ww[chat].player.length === 0)
 return reply("Sesi permainan belum memiliki player");
 let player = [];
 let text = "\n*⌂ W E R E W O L F - G A M E*\n\nLIST PLAYER:\n";
 for (let i = 0; i < ww[chat].player.length; i++) {
 text += `(${ww[chat].player[i].number}) @${ww[chat].player[i].id.replace(
 "@s.whatsapp.net",
 ""
 )} ${
 ww[chat].player[i].isdead === true
 ? `☠️ ${ww[chat].player[i].role}`
 : ""
 }\n`;
 player.push(ww[chat].player[i].id);
 }
 mell.sendMessage(
 m.chat, {
 text: text,
 contextInfo: {
 externalAdReply: {
 title: "W E R E W O L F",
 mediaType: 1,
 renderLargerThumbnail: true,
 thumbnail: await resize(thumb, 300, 175),
 sourceUrl: "",
 mediaUrl: thumb,
 },
 mentionedJid: player,
 },
 }, {
 quoted: m
 }
 );
 } else {
 let text = `\n*⌂ W E R E W O L F - G A M E*\n\nPermainan Sosial Yang Berlangsung Dalam Beberapa Putaran/ronde. Para Pemain Dituntut Untuk Mencari Seorang Penjahat Yang Ada Dipermainan. Para Pemain Diberi Waktu, Peran, Serta Kemampuannya Masing-masing Untuk Bermain Permainan Ini\n\n*⌂ C O M M A N D*\n`;
 text += ` • ww create\n`;
 text += ` • ww join\n`;
 text += ` • ww start\n`;
 text += ` • ww exit\n`;
 text += ` • ww delete\n`;
 text += ` • ww player\n`;
 text += `\nPermainan ini dapat dimainkan oleh 5 sampai 15 orang.`;
 mell.sendMessage(
 m.chat, {
 text: text.trim(),
 contextInfo: {
 externalAdReply: {
 title: "W E R E W O L F",
 mediaType: 1,
 renderLargerThumbnail: true,
 thumbnail: await resize(thumb, 300, 175),
 sourceUrl: "",
 mediaUrl: thumb,
 },
 },
 }, {
 quoted: m
 }
 );
 }
}
break
//==================================================================
case 'wwpc': {

let {
 emoji_role,
 sesi,
 playerOnGame,
 playerOnRoom,
 playerExit,
 dataPlayer,
 dataPlayerById,
 getPlayerById,
 getPlayerById2,
 killWerewolf,
 killww,
 dreamySeer,
 sorcerer,
 protectGuardian,
 roleShuffle,
 roleChanger,
 roleAmount,
 roleGenerator,
 addTimer,
 startGame,
 playerHidup,
 playerMati,
 vote,
 voteResult,
 clearAllVote,
 getWinner,
 win,
 pagi,
 malam,
 skill,
 voteStart,
 voteDone,
 voting,
 run,
 run_vote,
 run_malam,
 run_pagi
} = require('./lib/werewolf.js')

 const {
 sender,
 chat
 } = m;
 mell.werewolf = mell.werewolf ? mell.werewolf : {};
 const ww = mell.werewolf ? mell.werewolf : {};
 const value = args[0];
 const target = args[1];

 if (playerOnGame(sender, ww) === false)
 return reply("Kamu tidak dalam sesi game");
 if (dataPlayer(sender, ww).status === true)
 return reply(
 "Skill telah digunakan, skill hanya bisa digunakan sekali setiap malam"
 );
 if (dataPlayer(sender, ww).isdead === true)
 return reply("Kamu sudah mati");
 if (!target || target.length < 1) return reply("Masukan nomor player");
 if (isNaN(target)) return reply("Gunakan hanya nomor");
 let byId = getPlayerById2(sender, parseInt(target), ww);
 if (byId.db.isdead === true) return reply("Player sudah mati");
 if (byId.db.id === sender)
 return reply("Tidak bisa menggunakan skill untuk diri sendiri");
 if (byId === false) return reply("Player tidak terdaftar");
 if (value === "kill") {
 if (dataPlayer(sender, ww).role !== "werewolf")
 return reply("Peran ini bukan untuk kamu");
 if (byId.db.role === "sorcerer")
 return reply("Tidak bisa menggunakan skill untuk teman");
 return m
 .reply("Berhasil membunuh player " + parseInt(target))
 .then(() => {
 dataPlayer(sender, ww).status = true;
 killWerewolf(sender, parseInt(target), ww);
 });
 } else if (value === "dreamy") {
 if (dataPlayer(sender, ww).role !== "seer")
 return reply("Peran ini bukan untuk kamu");
 let dreamy = dreamySeer(m.sender, parseInt(target), ww);
 return m
 .reply(`Berhasil membuka identitas player ${target} adalah ${dreamy}`)
 .then(() => {
 dataPlayer(sender, ww).status = true;
 });
 } else if (value === "deff") {
 if (dataPlayer(sender, ww).role !== "guardian")
 return reply("Peran ini bukan untuk kamu");
 return reply(`Berhasil melindungi player ${target}`)
 .then(() => {
 protectGuardian(m.sender, parseInt(target), ww);
 dataPlayer(sender, ww).status = true;
 });
 } else if (value === "sorcerer") {
 if (dataPlayer(sender, ww).role !== "sorcerer")
 return reply("Peran ini bukan untuk kamu");
 let sorker = sorcerer(sesi(m.sender), target);
 return m
 .reply(`Berhasil membuka identitas player ${player} adalah ${sorker}`)
 .then(() => {
 dataPlayer(sender, ww).status = true;
 });
 }
}
break
////////BATAS GAME DAN AI

case 'pollinations': {
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 try {
 if (!args[0]) return reply('Mau Tanya Apa')

 let { data } = await axios.post('https://text.pollinations.ai/openai', {
 messages: [{ role: 'user', content: args.join(' ') }],
 stream: false
 }, {
 headers: {
 'Content-Type': 'application/json',
 'Accept': 'text/event-stream',
 'user-agent': 'Mozilla/5.0 (Linux; Android 14; NX769J Build/UKQ1.230917.001; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/130.0.6723.107 Mobile Safari/537.36'
 }
 })

 reply(data?.choices?.[0]?.message?.content)
 } catch (e) {
 reply(e.message)
 }
  db.data.users[m.sender].limit -= 1
}
break;






case 'gptonline': {
    if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!text) return reply('Mau Tanya Apa')
 
 const gptOnline = {
 getNonceAndAny: async () => {
 const { data } = await axios.get('https://gptonline.ai/id/chatgpt-online/')
 const $ = cheerio.load(data)
 const div = $('.wpaicg-chat-shortcode')
 const nonce = div.attr('data-nonce')
 const botId = div.attr('data-bot-id')
 const postId = div.attr('data-post-id')
 return { nonce, botId, postId }
 },
 chat: async (prompt) => {
 let { nonce, botId, postId } = await gptOnline.getNonceAndAny()
 let form = new FormData()
 form.append('_wpnonce', nonce)
 form.append('post_id', postId)
 form.append('url', 'https://gptonline.ai/id/chatgpt-online/')
 form.append('action', 'wpaicg_chat_shortcode_message')
 form.append('message', prompt)
 form.append('bot_id', botId)
 form.append('chat_bot_identity', 'custom_bot_1040')
 form.append('wpaicg_chat_history', '[]')
 form.append('wpaicg_chat_client_id', 'LCgGOMeIOC')
 const headersList = { headers: { ...form.getHeaders() } }
 let { data } = await axios.post('https://gptonline.ai/id/wp-admin/admin-ajax.php', form, headersList)
 return data
 }
 }
 
 try {
 const response = await gptOnline.chat(text)
 if (response && response.data) {
 reply(response.data)
 }
 } catch (error) {
 reply('Error :v')
 }
  db.data.users[m.sender].limit -= 1
}
break;


//////////////BATAS AI DAN ISLAM\\\\\\\\\\\\
case 'jadwalsholat': {
 if (!text) return reply('Usage: .jadwalsholat <nama kota>')
 
 await mell.sendMessage(m.chat, { react: { text: '⏳', key: m.key } })
 
 try {
 const searchRes = await fetch(`https://cloudku.us.kg/api/murotal/search/kota?q=${encodeURIComponent(text)}`)
 const searchJson = await searchRes.json()
 
 if (searchJson.status !== 'success' || !searchJson.result.data.length) {
 return reply(`❌ Kota "${text}" tidak ditemukan`)
 }
 
 const kotaData = searchJson.result.data[0]
 const id = kotaData.id
 const lokasi = kotaData.lokasi
 
 const today = new Date()
 const yyyy = today.getFullYear()
 const mm = String(today.getMonth() + 1).padStart(2, '0')
 const dd = String(today.getDate()).padStart(2, '0')
 const tanggal = `${yyyy}-${mm}-${dd}`
 
 const jadwalRes = await fetch(`https://cloudku.us.kg/api/murotal/jadwal?id=${id}&time=${tanggal}`)
 const jadwalJson = await jadwalRes.json()
 
 if (jadwalJson.status !== 'success') {
 return reply('❌ Gagal mengambil jadwal sholat')
 }
 
 const { daerah, jadwal } = jadwalJson.result
 
 let pesan = `🕌 Jadwal Sholat untuk ${lokasi} (${daerah})\n📅 ${jadwal.tanggal}\n\n`
 pesan += `Imsak : ${jadwal.imsak}\n`
 pesan += `Subuh : ${jadwal.subuh}\n`
 pesan += `Terbit : ${jadwal.terbit}\n`
 pesan += `Dhuha : ${jadwal.dhuha}\n`
 pesan += `Dzuhur : ${jadwal.dzuhur}\n`
 pesan += `Ashar : ${jadwal.ashar}\n`
 pesan += `Maghrib : ${jadwal.maghrib}\n`
 pesan += `Isya : ${jadwal.isya}`
 
 await mell.sendMessage(m.chat, { text: pesan }, { quoted: m })
 
 } catch (e) {
 console.error(e)
 reply(typeof e === 'string' ? e : 'Terjadi kesalahan saat mengambil data.')
 }
}
break

case 'listsurah': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  try {
    const res = await fetch('https://api.nekorinn.my.id/religious/mp3quran-list');
    const json = await res.json();
    if (!json.status || !json.result || !Array.isArray(json.result)) return reply('Gagal mengambil daftar surah.');

    let teks = '📖 *Daftar Surah Al-Qur\'an*\n\n';

    for (let s of json.result) {
      teks += `🕌 *${s.id}. ${s.name}*\n↳ Slug: ${s.slug}\n↳ Halaman: ${s.start_page} - ${s.end_page}\n\n`;
    }

    await mell.sendMessage(m.chat, { text: teks.trim() }, { quoted: m });
    db.data.users[m.sender].limit -= 1;

  } catch (e) {
    console.log(e);
    reply('❌ Terjadi kesalahan saat mengambil data daftar surah.');
  }

  break;
}

case 'surah': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);

  if (!text.includes('|')) return reply(`Contoh: ${prefix + command} 1|1\nFormat: surah|ayat`);

  let [sura, ayah] = text.split('|');
  if (isNaN(sura) || isNaN(ayah)) return reply('Nomor surah dan ayat harus berupa angka!');

  try {
    let res = await fetch(`https://api.nekorinn.my.id/religious/mp3quran-get?surah=${sura}&ayah=${ayah}`);
    let json = await res.json();
    if (!json.status) return reply('❌ Gagal mengambil audio ayat.');

    await mell.sendMessage(m.chat, {
      audio: { url: json.result.audioUrl },
      mimetype: 'audio/mpeg',
      ptt: false
    }, { quoted: m });

    await mell.sendMessage(m.chat, {
      text: `📖 *${json.result.name}*\n🎧 Ayat ke-${ayah}\n⏱ Durasi: ${json.result.duration}\n🔗 Qari: ${json.result.url}`,
    }, { quoted: m });

    db.data.users[m.sender].limit -= 1;
  } catch (e) {
    console.log(e);
    reply('❌ Terjadi kesalahan saat mengambil audio.');
  }
  break;
}

case 'murotal': {
 if (!args[0]) {
 try {
 let { data } = await axios.get('https://gist.githubusercontent.com/Bell575/382f3dd393f45eaac298d5b845112258/raw/dbcdc554a51e06a13795a2ff1fe15b85f55e8d9d/List%2520Surah')
 return reply(
 `Cara Pakai : murotal [Nomor Surah]\n*Example : .murotal 144*\n\n*List Surah :*\n\n${data}\n\n`
 )
 } catch (e) {
 return reply('Gagal Ambil List Surah')
 }
 }

 try {
 let { data } = await axios.get(`https://cloudku.us.kg/api/murotal/surah?id=${args[0]}`)
 let res = data.result
 if (!res) return reply('Surah Gak Ada')

 let teks =
 `Surah : ${res.name_id}\n\n` +
 `Nomor : ${res.number}\n` +
 `Nama Latin : ${res.name_en}\n` +
 `Nama Arab : ${res.name_long}\n` +
 `Jumlah Ayat : ${res.number_of_verses}\n` +
 `Tempat Turun : ${res.revelation_id} (${res.revelation_en})\n` +
 `Urutan Wahyu : ${res.sequence}\n` +
 `Arti : ${res.translation_id} (${res.translation_en})\n\n` +
 `Tafsir :\n${res.tafsir}`

 await reply(teks)
 await mell.sendMessage(m.chat, {
 audio: { url: res.audio_url },
 mimetype: 'audio/mpeg',
 ptt: true
 }, { quoted: m })

 } catch (e) {
 reply('Failed to fetch surah data. Make sure the surah number is correct')
 }
}
break;



//batas ntah apa






 case 'getcase': {
    if (!text) return reply('Masukkan nama case yang ingin diambil!\nContoh: .getcase halo');

    const fs = require('fs');
    const path = './dikz.js'; // Ubah sesuai lokasi file utama kamu

    try {
        if (!fs.existsSync(path)) return reply('❌ File case tidak ditemukan.');

        const isi = fs.readFileSync(path, 'utf-8');

        // Ambil hanya satu blok case berdasarkan nama
        const regex = new RegExp(`case ['"\`]${text}['"\`]:[\\s\\S]*?break;`, 'i');
        const match = isi.match(regex);

        if (!match) return reply(`❌ Case '${text}' tidak ditemukan.`);

        const hasil = match[0];

        reply(`📦 Isi case *${text}*:\n\n` + hasil);
    } catch (err) {
        console.log('[GETCASE ERROR]', err);
        reply('❌ Gagal mengambil case. Periksa kembali file case.');
    }
}
break;

case 'idgc': {
  if (!m.isGroup) return reply('❌ Fitur ini hanya bisa digunakan di dalam grup!');

  const groupMetadata = await mell.groupMetadata(m.chat);
  const groupName = groupMetadata.subject;
  const groupId = m.chat;
  const participants = groupMetadata.participants || [];
  const memberCount = participants.length;

  const isAdmin = participants.find(p => p.id === m.sender)?.admin ? true : false;
  const role = isAdmin ? 'Admin' : 'Member';

  let teks = `📢 *Info Grup Ini*\n\n`;
  teks += `📛 *Nama Grup:* ${groupName}\n`;
  teks += `🆔 *ID Grup:* ${groupId}\n`;
  teks += `👥 *Jumlah Member:* ${memberCount}\n`;
  teks += `👤 *Status Kamu:* ${role}`;

  reply(teks);
}
break;

case 'cekidch':
case 'idch': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!text) return reply("Masukkan link channelnya!");
  if (!text.includes("https://whatsapp.com/channel/")) return reply("Link tautan tidak valid!");

  let result = text.split('https://whatsapp.com/channel/')[1]
  let res = await mell.newsletterMetadata("invite", result)

  let teks = `
*🆔 ID :* ${res.id}
*📛 Nama :* ${res.name}
*👥 Total Pengikut :* ${res.subscribers}
*📶 Status :* ${res.state}
*✔️ Verified :* ${res.verification == "VERIFIED" ? "Terverifikasi" : "Tidak"}
`.trim()

  const buttons = [
    {
      buttonId: `.copidch ${res.id}`,
      buttonText: { displayText: '📋 Kirim ID Channel' },
      type: 1
    }
  ]

  await mell.sendMessage(m.chat, {
    text: teks,
    footer: "Cek ID Channel WhatsApp",
    buttons: buttons,
    headerType: 1
  }, { quoted: m })

  db.data.users[m.sender].limit -= 1
}
break

case 'copidch': {
  if (!text) return reply("ID tidak ditemukan.")
  return reply(`${text}`)
}
break


case 'buy': {
  const [kategori, kode] = text.trim().split(' ')

  if (!text) {
    return reply(`🛒 *Berikut adalah daftar harga:*

*🌟 PREMIUM*
1. 1 Hari   - Rp1.000
2. 7 Hari   - Rp5.000
3. 30 Hari  - Rp10.000 (ʀᴇᴋᴏᴍᴇɴ ᴘᴀʟɪɴɢ ᴍᴜʀᴀʜ)
4. 90 Hari  - Rp40.000
5. 365 Hari - Rp100.000
➡️ .buy premium 3

*🔓 AKSES FITUR*
1. 1 Hari   - Rp2.000
2. 7 Hari   - Rp5.000
3. 30 Hari  - Rp10.000
4. 90 Hari  - Rp20.000
5. 365 Hari - Rp50.000
➡️ .buy akses 3

*👑 PREMIUM ALL*
(akses premium + fitur lengkap)
1. 1 Hari   - Rp2.000
2. 7 Hari   - Rp10.000
3. 30 Hari  - Rp20.000
4. 90 Hari  - Rp80.000
5. 365 Hari - Rp200.000
➡️ .buy premiumall 3

Silakan ketik salah satu:
• *.buy premium ɴᴏᴍᴏʀ*
• *.buy akses ɴᴏᴍᴏʀ*
• *.buy premiumall ɴᴏᴍᴏʀ*

Terima kasih sudah mendukung bot ini ❤️`)
  }

  const paketPremium = {
    1: { hari: 1, harga: 1000 },
    2: { hari: 7, harga: 5000 },
    3: { hari: 30, harga: 10000 },
    4: { hari: 90, harga: 40000 },
    5: { hari: 365, harga: 100000 }
  }

  const paketAkses = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 7, harga: 5000 },
    3: { hari: 30, harga: 10000 },
    4: { hari: 90, harga: 20000 },
    5: { hari: 365, harga: 50000 }
  }
  
  const paketPremiumall = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 7, harga: 10000 },
    3: { hari: 30, harga: 20000 },
    4: { hari: 90, harga: 80000 },
    5: { hari: 365, harga: 100000 }
  }
  
  const kodeNum = parseInt(kode)

  if (kategori.toLowerCase() === 'premium') {
    if (!paketPremium[kodeNum]) return reply('❌ Paket premium tidak tersedia. Contoh: *.buy premium 3*')
    const { hari, harga } = paketPremium[kodeNum]

    return reply(`✅ *Pembelian Premium ${hari} Hari*\n💳 Harga: Rp${harga}\n\n*Metode Pembayaran:*
• Dana: ${dana}
• Gopay: ${gopay}
• OVO: ${ovo}
• Pulsa: ${pulsa}
ketik qris kalo mau pake qris:
.qris
Kirim bukti transfer ke owner setelah pembayaran.

untuk kirim pembuktian bayar bisa ketik: .done replay bukti bayar nya`)
  }

  if (kategori.toLowerCase() === 'akses') {
    if (!paketAkses[kodeNum]) return reply('❌ Paket akses tidak tersedia. Contoh: *.buy akses 2*')
    const { hari, harga } = paketAkses[kodeNum]

    return reply(`✅ *Pembelian Akses Fitur ${hari} Hari*\n💳 Harga: Rp${harga}\n\n*Metode Pembayaran:*
• Dana: ${dana}
• Gopay: ${gopay}
• OVO: ${ovo}
• Pulsa: ${pulsa}

Kirim bukti transfer ke owner setelah pembayaran.

untuk kirim pembuktian bayar bisa ketik: .done replay bukti bayar nya`)
  }

  if (kategori.toLowerCase() === 'premiumall') {
    if (!paketPremiumall[kodeNum]) return reply('❌ Paket premiumall tidak tersedia. Contoh: *.buy premiumall 3*')
    const { hari, harga } = paketPremium[kodeNum]

    return reply(`✅ *Pembelian Premium All (Full Akses) ${hari} Hari*\n💳 Harga: Rp${harga}\n\n*Metode Pembayaran:*
• Dana: ${dana}
• Gopay: ${gopay}
• OVO: ${ovo}
• Pulsa: ${pulsa}
ketik qris kalo mau pake qris:
.qris

Kirim bukti transfer ke owner setelah pembayaran.

untuk kirim pembuktian bayar bisa ketik: .done replay bukti bayar nya`)
  }

  reply('❌ Format salah!\nContoh: *.buy premium 4* atau *.buy akses 5* atau *.buy premiumall 2*')
}
break;

case 'scdone': {
  if (!isCreator) return reply(mess.Owner)
  if (!text.includes(' ')) return reply(`❌ Format salah!\nContoh: *.done 1 628xxxxxxxxxx*`)

  let [kode, nomor] = text.split(' ')
  if (!nomor) return reply('❌ Nomor tujuan tidak ditemukan!')
  
  let target = nomor.replace(/[^0-9]/g, '') + '@s.whatsapp.net'

  let scList = {
    '1': {
      nama: 'SC zoen-Botz 200 Fitur',
      link: 'https://files.catbox.moe/t5zyzi.zip'
    },
    '2': {
      nama: 'SC zoen-botz 225 fitur',
      link: 'https://files.catbox.moe/8cdfme.zip'
      },
    '3': {
       nama: 'Sc zoen-botz 250 fitur',
       link: 'https://files.catbox.moe/588xgq.zip'  
    },
    // Tambahin SC selanjutnya di sini
  }

  if (!scList[kode]) return reply('❌ Kode SC tidak tersedia!')

  let sc = scList[kode]

  await mell.sendMessage(target, {
    document: { url: sc.link },
    fileName: `${sc.nama}.zip`,
    mimetype: 'application/zip',
    caption: `📦 *Pembelian SC Berhasil*\n\n✅ nama sc: ${sc.nama}\n\nTerima kasih sudah membeli!\nJika ada kendala, hubungi owner ya.`
  }, { quoted: m })

  reply(`✅ SC ${sc.nama} berhasil dikirim ke nomor: ${nomor}`)
}
break

case 'done': {
  if (!m.quoted || m.quoted.mtype !== 'imageMessage') {
    return reply(`❌ Kirim *.done* dengan me-reply *foto bukti pembayaran*!\n\nContoh:\n1. Kirim foto bukti\n2. Balas foto itu dengan: *.done*`)
  }

  // Balas ke user
  reply(`✅ *Bukti pembayaran diterima!*\n\nTunggu proses verifikasi dari admin.\n⏳ Estimasi: 5 - 10 menit.\nJika tidak diproses, silakan hubungi *.owner* manual.`)

  // Ambil buffer foto dari message yang direply
  let quotedImage = await m.quoted.download()

  // Siapkan caption untuk owner
  let forwardCaption = `📥 *Bukti Pembayaran Masuk!*\n\n👤 Dari: wa.me/${m.sender.split('@')[0]}\n📝 Pesan: DONE (Sudah bayar)\n\nSilakan dicek.`

  // Kirim ke owner
  mell.sendMessage(`${global.owner}@s.whatsapp.net`, {
    image: quotedImage,
    caption: forwardCaption
  }, { quoted: m })
}
break;


case 'donebayar': {
  if (!isCreator) return reply(mess.Owner)
  if (!text.includes('|')) return reply('❌ Format salah!\nContoh: .donebayar premiumall|1')
  if (!m.quoted || m.quoted.mtype !== 'imageMessage') return reply('❌ Balas foto bukti pembayaran!')

  const [fitur, kode] = text.split('|').map(v => v.trim())
  const kodeNum = parseInt(kode)

  const paketPremium = {
    1: { hari: 1, harga: 1000 },
    2: { hari: 7, harga: 5000 },
    3: { hari: 30, harga: 10000 },
    4: { hari: 90, harga: 40000 },
    5: { hari: 365, harga: 100000 }
  }

  const paketAkses = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 7, harga: 5000 },
    3: { hari: 30, harga: 10000 },
    4: { hari: 90, harga: 20000 },
    5: { hari: 365, harga: 50000 }
  }

  const paketSewa = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 3, harga: 5000 },
    3: { hari: 7, harga: 10000 },
    4: { hari: 30, harga: 25000 },
    5: { hari: 90, harga: 50000 }
  }

  const paketPremiumall = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 7, harga: 10000 },
    3: { hari: 30, harga: 20000 },
    4: { hari: 90, harga: 80000 },
    5: { hari: 365, harga: 100000 }
  }

  let paket, label
  if (fitur.toLowerCase() === 'premiumall') {
    paket = paketPremiumall[kodeNum]
    label = 'PREMIUMALL'
  } else if (fitur.toLowerCase() === 'premium') {
    paket = paketPremium[kodeNum]
    label = 'PREMIUM'
  } else if (fitur.toLowerCase() === 'akses') {
    paket = paketAkses[kodeNum]
    label = 'AKSES FITUR'
  } else if (fitur.toLowerCase() === 'sewa') {
    paket = paketSewa[kodeNum]
    label = 'SEWA BOT'
  } else {
    return reply('❌ Fitur hanya mendukung: premium | premiumall | akses | sewa')
  }

  if (!paket) return reply(`❌ Paket ${label} dengan kode ${kodeNum} tidak ditemukan.`)

  const expired = new Date(Date.now() + paket.hari * 24 * 60 * 60 * 1000)
    .toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' })

  let pesanDone = `✅ *DONE ${label}*\n📦 Paket ${kodeNum}: ${paket.hari} Hari\n💳 Harga: Rp${paket.harga}\n📆 Expired: ${expired}\n👤 Dari: wa.me/${m.sender.split('@')[0]}`

  // Kirim ke channel
  await mell.sendMessage("120363402186970080@newsletter", {
    image: await m.quoted.download(),
    caption: pesanDone
  }, { quoted: m })

  // Kirim ke chat sekarang juga (konfirmasi)
  await mell.sendMessage(m.chat, {
    image: await m.quoted.download(),
    caption: `✅ Berhasil dikirim ke channel!\n\n${pesanDone}`
  }, { quoted: m })
}
break;
case 'sewa': {
  const durasiList = {
    1: { hari: 1, harga: 2000 },
    2: { hari: 3, harga: 5000 },
    3: { hari: 7, harga: 10000 },
    4: { hari: 30, harga: 25000 },
    5: { hari: 90, harga: 50000 }
  }

  const [kode] = text.trim().split(' ')
  const kodeNum = parseInt(kode)

  if (!text) {
    return reply(`🤖 *SEWA BOT MASUK GRUP*

1. 1 Hari   - Rp2.000
2. 3 Hari   - Rp5.000
3. 7 Hari   - Rp10.000
4. 30 Hari  - Rp30.000
5. 90 Hari  - Rp50.000

📝 *Contoh:* .sewa 3
Setelah transfer, kirim bukti ke owner untuk diproses.

Terima kasih sudah ingin menyewa bot ini! ❤️`)
  }

  if (!durasiList[kodeNum]) return reply('❌ Pilihan sewa tidak tersedia. Coba ketik *.sewa* untuk melihat daftar.')

  const { hari, harga } = durasiList[kodeNum]

  return reply(`✅ *Sewa Bot Selama ${hari} Hari*\n💳 Harga: Rp${harga}\n\n*Metode Pembayaran:*
• Dana: ${dana}
• Gopay: ${gopay}
• OVO: ${ovo}
• Pulsa: ${pulsa}
ketik qris kalo mau pake qris:
.qris

📌 Setelah transfer, kirim bukti pembayaran ke owner.
📌 Bot akan langsung join ke grup Anda setelah diproses.`)
}
break;

case 'buysc': {
  
  if (!text) {
    let list = `🛒 *List SC Zoen-Botz Dijual*\n\n`
    list += `1. *SC Zoen-Botz 200 Fitur* - Rp10.000(gak di rekomendasikan)\n`
    list += `2. *SC Zoen-Botz 225 Fitur* - Rp12.000(lumayan)\n`
    list += `3. *SC Zoen-Botz 250 Fitur* - Rp15.000(PALING REKOMENDASI)\n`
    list += `4. *SC Zoen-Botz 300 Fitur* - Rp17.000(belum siap)\n\n`
    list += `Ketik: *.buysc [nomor]* untuk beli\nContoh: *.buysc 1*`
    return reply(list)
  }

  let nomor = text.trim()
  let listSC = {
    '1': { nama: 'SC Zoen-Botz 200 Fitur', harga: '10.000' },
    '2': { nama: 'SC Zoen-Botz 225 Fitur', harga: '12.000' },
    '3': { nama: 'SC Zoen-Botz 250 Fitur', harga: '15.000' },
    '4': { nama: 'SC Zoen-Botz 300 Fitur', harga: '17.000' },
  }

  if (!listSC[nomor]) return reply('❌ Nomor SC tidak tersedia!')

  let sc = listSC[nomor]
  return reply(`📦 *Pembelian Source Code*\n\n✅ Nama: ${sc.nama}\n💳 Harga: Rp${sc.harga}\n\n*Metode Pembayaran:*\n• Dana: ${dana}\n• Gopay: ${gopay}\n• OVO: ${ovo}\n• Pulsa: ${pulsa}\n\n ketik qris kalo mau pake qris:
.qris\nuntuk mengirim bukti ke owner ketik done dengan replay foto bukti transfer`)
}
break

case 'qris': {
  if (!global.qris) return reply('❌ QRIS belum diatur oleh owner.')

  const qrisImage = { url: global.qris }
  mell.sendMessage(m.chat, {
    image: qrisImage,
    caption: `💳 *QRIS Pembayaran*\n\nSilakan scan QR di atas untuk melakukan pembayaran.\n\nPastikan nominal sesuai agar terverifikasi otomatis.`,
  }, { quoted: m })
  break
}
//BATAAS
case 'welcome':
    if (!isGroup) return reply(mess.group)
    if (!isAdmins && !isBotAdmins) return reply(mess.admin)

    const status = JSON.parse(fs.readFileSync('./welcomeStatus.json'))

    if (args[0] === 'on') {
        if (status.includes(m.chat)) return reply('✅ Welcome sudah aktif.')
        status.push(m.chat)
        fs.writeFileSync('./welcomeStatus.json', JSON.stringify(status, null, 2))
        reply('✅ Welcome berhasil diaktifkan!')
    } else if (args[0] === 'off') {
        if (!status.includes(m.chat)) return reply('❌ Welcome belum aktif.')
        const index = status.indexOf(m.chat)
        status.splice(index, 1)
        fs.writeFileSync('./welcomeStatus.json', JSON.stringify(status, null, 2))
        reply('✅ Welcome berhasil dimatikan!')
    } else {
        reply('⚙️ *Penggunaan:*\n.welcome on\n.welcome off')
    }
    break

 case 'oppai': {
    try {
        const apiUrl = 'https://api.nekorinn.my.id/waifuim/oppai';
        
        // Kirim pesan "loading"
        const processingMsg = await reply('🔍 Mencari gambar oppai...');

        // Ambil gambar dengan axios dan response type stream
        const { data } = await axios.get(apiUrl, {
            responseType: 'arraybuffer'
        });

        // Kirim gambar + tombol "Lanjut Cari"
        await mell.sendMessage(m.chat, {
            image: Buffer.from(data),
            caption: '✨ Random Oppai Image',
            footer: global.botname,
            buttons: [
                {
                    buttonId: '.oppai',
                    buttonText: { displayText: 'Lanjut Cari ➡️' }
                }
            ],
        }, { quoted: m });

    } catch (e) {
        console.error('Error oppai:', e);
        reply('❌ Gagal mengambil gambar. Coba lagi nanti atau gunakan command ulang.');
    }
    break;
}

case 's':
case 'stiker':
case 'sticker': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 if (!quoted) return reply(`Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-29 Seconds`)
if (/image/.test(mime)) {
let media = await quoted.download()
let encmedia = await mell.sendImageAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
} else if (/video/.test(mime)) {
if ((quoted.msg || quoted).seconds > 30) return reply('Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-29 Seconds')
let media = await quoted.download()
let encmedia = await mell.sendVideoAsSticker(m.chat, media, m, { packname: global.packname, author: global.author })
} else {
reply(`Send/Reply Images/Videos/Gifs With Captions ${prefix+command}\nVideo Duration 1-29 Seconds`)
}
 db.data.users[m.sender].limit -= 1
}
break

case 'bot': case 'tes': {
  function runtime(seconds) {
    seconds = Number(seconds);
    let d = Math.floor(seconds / (3600 * 24));
    let h = Math.floor(seconds % (3600 * 24) / 3600);
    let m = Math.floor(seconds % 3600 / 60);
    let s = Math.floor(seconds % 60);
    return `${d} Hari ${h} Jam ${m} Menit ${s} Detik`;
  }
  reply(`🤖 Bot Aktif Selama: ${runtime(process.uptime())}`)
}
break;



case 'ai': {
  if (!text) return reply('❌ Masukkan pertanyaan untuk AI.\nContoh: .askai siapa presiden indonesia sekarang')

  const models = {
    'claude': 'claude-3-opus',
    'claude-haiku': 'claude-3-haiku',
    'gpt': 'gpt-4-0125-preview',
    'gpt3': 'gpt-3.5-turbo',
    'gemini': 'gemini-1.5-pro',
    'mistral': 'mistral-large',
    'command': 'command-r-plus'
  }

  // Ambil model dari arg pertama jika ada
  let [firstWord, ...rest] = text.split(' ')
  let modelKey = firstWord.toLowerCase()
  let prompt = text

  if (models[modelKey]) {
    prompt = rest.join(' ')
  } else {
    modelKey = 'claude'
    prompt = text
  }

  const model = models[modelKey]
  try {
    const { data } = await axios.post('https://whatsthebigdata.com/api/ask-ai/', {
      message: prompt,
      model,
      history: []
    }, {
      headers: {
        'content-type': 'application/json',
        'origin': 'https://whatsthebigdata.com',
        'referer': 'https://whatsthebigdata.com/ai-chat/',
        'user-agent': 'Mozilla/5.0'
      }
    })

    if (data?.text) {
      return reply(`*Model:* ${data.model}\n\n${data.text}`)
    } else {
      return reply('❌ Tidak ada respon dari AI.')
    }
  } catch (e) {
    return reply(`❌ Error: ${e.response?.status === 400 ? 'Prompt dilarang oleh model.' : e.message}`)
  }
}
break

case "deepseek": {
  if (!text) return reply(`Hallo, ada yang bisa saya bantu?`)
  try {
    const content = m.text
    const res = await axios.get(`https://api.siputzx.my.id/api/ai/deepseek-llm-67b-chat`, {
      params: { content }
    })
    let result = res.data.data
    result = result.replace(/\*\*/g, '*')
    reply(`*DeepSeek AI* :\n\n${result}`)
  } catch (err) {
    console.error(err)
    reply(`❌ Terjadi kesalahan:\n${err.message}`)
  }
}
break

case 'claude':
case 'claude3':
case 'claude-haiku': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .claude siapa presiden indonesia sekarang')
  let model = command == 'claude-haiku' ? 'claude-3-haiku' : 'claude-3-opus'
  await askAI(model, text, reply)
}
break

case 'gpt':
case 'gpt4': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .gpt apa itu lubang hitam')
  await askAI('gpt-4-0125-preview', text, reply)
}
break

case 'gpt3': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .gpt3 cara kerja mesin uap')
  await askAI('gpt-3.5-turbo', text, reply)
}
break

case 'gemini': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .gemini cerita motivasi tentang gagal')
  await askAI('gemini-1.5-pro', text, reply)
}
break

case 'mistral': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .mistral sebutkan nama-nama planet')
  await askAI('mistral-large', text, reply)
}
break

case 'command': {
  if (!text) return reply('❌ Masukkan pertanyaan.\nContoh: .command jelaskan sistem saraf manusia')
  await askAI('command-r-plus', text, reply)
}
break


case 'islamicai': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)
  if (!text) return reply('❌ Masukkan pertanyaan islami!\nContoh: .islamicai siapa nabi terakhir')

  try {
    const { data } = await axios.get(`https://api.asagiofficial.idnet.my.id/ai/islamic?text=${encodeURIComponent(text)}`)
    if (!data || !data.result) return reply('❌ Gagal mendapatkan jawaban dari AI Islami.')

    await mell.sendMessage(m.chat, {
      text: `🕌 *Pertanyaan Islami*\n\n📌 *Pertanyaan:* ${text}\n\n📖 *Jawaban:*\n${data.result}`
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (err) {
    console.error(err)
    reply('❌ Terjadi kesalahan saat memproses permintaan.')
  }

  break
}

case 'dikz': {
  if (!text) return reply(`Contoh:\n.dikz aku kangen kamu`);

  let url = `https://api.nekorinn.my.id/ai/chatbot?ai_name=dikz&text=${encodeURIComponent(text)}&logic=bucin`;

  try {
    let res = await fetch(url);
    let json = await res.json();
    if (!json || !json.result) return reply(`❌ Terjadi error saat memproses.`);
    reply(json.result);
  } catch (e) {
    console.log(e);
    reply(`❌ Terjadi error internal.`);
  }
  break;
}

 case 'foto': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!q) return reply('Masukkan teks untuk digenerate gambarnya!\nContoh: .foto cewe cantik di pantai');

  try {
    const axios = require('axios');
    const res = await axios.get(`https://api.nekorinn.my.id/ai-img/capcut-genimage?text=${encodeURIComponent(q)}`, {
      responseType: 'arraybuffer'
    });
    await mell.sendMessage(m.chat, {
      image: res.data,
      caption: `✅ Berhasil generate gambar dengan teks:\n*${q}*`
    }, { quoted: m });

    db.data.users[m.sender].limit -= 1; // kurangi limit
  } catch (err) {
    console.log(err);
    reply('❌ Gagal generate gambar!\nPastikan server aktif atau coba lagi nanti.');
  }
  break;
}



case 'ais':
  if (!q) return reply('Masukkan pertanyaan. Contoh: .ais carikan aku url MediaFire')
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  try {
    let res = await axios.get(`https://api.nekorinn.my.id/ai/copilot?text=${encodeURIComponent(q)}`)
    if (!res.data.status) return reply('Gagal mendapatkan jawaban.')
    reply(res.data.result.text.trim())
    db.data.users[m.sender].limit -= 1
  } catch (err) {
    console.error(err)
    reply('Terjadi kesalahan saat memproses permintaan.')
  }
  break;




 case 'aig': {
  if (!q) return reply('Masukkan teks untuk digenerate gambarnya!')
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit)

  try {
    let { data } = await axios.get(`https://api.nekorinn.my.id/ai-img/sana-ai?text=${encodeURIComponent(q)}`, {
      responseType: 'arraybuffer'
    })

    await mell.sendMessage(m.chat, { image: data, caption: `🧠 AI Image dari teks:\n${q}` }, { quoted: m })

    if (!isPremium) db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('Terjadi kesalahan saat mengambil gambar.')
  }
  break
}





case 'gan': {
  if (!text) return reply(`Kirim perintah dengan teks!\nContoh: ${prefix + command} cewe imut`);

  try {
    const axios = require('axios');
    const api = `https://api.nekorinn.my.id/ai-img/text2anime?text=${encodeURIComponent(text)}&ratio=1%3A1`;

    const res = await axios.get(api, { responseType: 'arraybuffer' });
    await mell.sendMessage(m.chat, {
      image: Buffer.from(res.data),
      caption: '✅ Generated with Nekorinn AI',
    }, { quoted: m });
  } catch (e) {
    console.log(e);
    reply('Terjadi kesalahan saat mengambil gambar.');
  }

  db.data.users[m.sender].limit -= 1
  break;
}




case 'aihtml': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  try {
    let q = text || 'buatkan aku web untuk happy girlfriend day'
    let api = `https://api.asagiofficial.idnet.my.id/ai/genhtml?text=${encodeURIComponent(q)}`
    let { data } = await axios.get(api)
    if (!data.status) return reply('Gagal mengambil HTML.')

    // kirim sebagai file html
    await mell.sendMessage(m.chat, {
      document: Buffer.from(data.result, 'utf-8'),
      fileName: 'result.html',
      mimetype: 'text/html',
      caption: `✅ HTML berhasil dibuat!`
    }, { quoted: m })

    db.data.users[m.sender].limit -= 1
  } catch (e) {
    console.log(e)
    reply('Terjadi kesalahan saat memproses permintaan.')
  }
  break
}


case 'venice': case 'veniceai': {
   if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
if (!text) return reply('Contoh: .venice apa itu AI?');
mell.sendMessage(m.chat, { react: { text: '💗', key: m.key }});
try {
const axios = require('axios');
const { data } = await axios.request({
method: 'POST',
url: 'https://outerface.venice.ai/api/inference/chat',
headers: {
accept: '*/*',
'content-type': 'application/json',
origin: 'https://venice.ai',
referer: 'https://venice.ai/',
'user-agent': 'Mozilla/5.0 (Android 10; Mobile; rv:131.0) Gecko/131.0 Firefox/131.0',
'x-venice-version': 'interface@20250523.214528+393d253'
},
data: JSON.stringify({
requestId: 'nekorinn',
modelId: 'dolphin-3.0-mistral-24b',
prompt: [
{
content: text,
role: 'user'
}
],
systemPrompt: '',
conversationType: 'text',
temperature: 0.8,
webEnabled: true,
topP: 0.9,
isCharacter: false,
clientProcessingTime: 15
})
});
const chunks = data.split('\n').filter(v => v).map(v => JSON.parse(v));
const hasil = chunks.map(v => v.content).join('');
mell.sendMessage(m.chat, { text: hasil }, { quoted: m });
} catch (e) {
console.error(e.message);
mell.sendMessage(m.chat, { text: 'Maaf, tidak ada hasil dari Venice.' }, { quoted: m });
}
 db.data.users[m.sender].limit -= 1
}
break

//////////VIDIO RANDOM\\\\\\\\
case "vidmotivasi": {
let thumbnailUrl = 'https://files.catbox.moe/uyu893.mp4'
  mell.sendMessage(m.chat, {
    video: { url: thumbnailUrl },
    caption: "dari vidio ini kita harus sadar tahu bahwa akan selalu ada orang baik jadikan contoh motovasi bahwa kmu juga bisa untuk membatu orang lain\nada bnyak orang yang bisa kita bantu\n\nkamu tau kan harus melakukan apa"
  }, { quoted: m })
}
break



//////////////VIDIO ANIME\\\\\\\\\\
case 'randombluearchive':
case 'randomimage': {
  await mell.sendMessage(m.chat, {
    react: { text: '⏰', key: m.key }
  });

  try {
    const jumlahGambar = 8;
    for (let i = 0; i < jumlahGambar; i++) {
      let res = await fetch('https://api.siputzx.my.id/api/r/blue-archive');
      let arrayBuffer = await res.arrayBuffer();
      let buffer = Buffer.from(arrayBuffer);

      await mell.sendMessage(m.chat, {
        image: buffer,
        caption: `🎀 Waifu Blue Archive ke-${i + 1}`
      }, { quoted: m });

      await new Promise(resolve => setTimeout(resolve, 500)); // biar ga ke-spam
    }

  } catch (err) {
    console.error('❌ Gagal ambil gambar Blue Archive:', err);
    reply('❌ Gagal memuat gambar!');
  }
}
break;


case 'alya': {
  let videoList = [
    'https://files.catbox.moe/p6851t.mp4',
    'https://files.catbox.moe/m6wp7m.mp4',
    'https://files.catbox.moe/uphauw.mp4',
    'https://files.catbox.moe/b0011r.mp4',
    'https://files.catbox.moe/hpstaz.mp4'
  ]

  let randomVid = videoList[Math.floor(Math.random() * videoList.length)]
  mell.sendMessage(m.chat, {
    video: { url: randomVid },
    caption: '🩷 Nih buat kamu dari Alya~'
  }, { quoted: m })
}
break
//BATAS VIDIO ANIME

//UNTUK AUDIO
case 'laguindo': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 const fs = require('fs')
 const path = './database/laguindo.json'

 if (!fs.existsSync(path)) return reply('❌ Belum ada lagu Indonesia yang ditambahkan!')

 const laguList = JSON.parse(fs.readFileSync(path))
 if (!laguList.length) return reply('❌ Daftar lagu kosong!')

 const pilih = laguList[Math.floor(Math.random() * laguList.length)]

 await mell.sendMessage(m.chat, {
 text: `🎵 *Judul Lagu:*\n${pilih.judul}`
 }, { quoted: m })

 await mell.sendMessage(m.chat, {
 audio: { url: pilih.url },
 mimetype: 'audio/mpeg',
 ptt: false
 }, { quoted: m })

}
db.data.users[m.sender].limit -= 1
break

case 'addlaguindo': {
 const fs = require('fs')
 const path = './database/laguindo.json'

 if (!text.includes('|')) return reply('❌ Format salah!\nContoh: .addlaguindo Judul Lagu|https://link.mp3')

 let [judul, url] = text.split('|').map(v => v.trim())
 if (!judul || !url) return reply('❌ Judul atau URL tidak boleh kosong!')
 if (!url.startsWith('http')) return reply('❌ Link tidak valid!')

 let data = []
 if (fs.existsSync(path)) {
 data = JSON.parse(fs.readFileSync(path))
 }

 data.push({ judul, url })
 fs.writeFileSync(path, JSON.stringify(data, null, 2))

 reply(`✅ Berhasil menambahkan lagu:\n\n📌 *Judul:* ${judul}\n🔗 *Link:* ${url}`)
}
break

case 'listlaguindo': {
 const fs = require('fs')
 const path = './database/laguindo.json'

 if (!fs.existsSync(path)) return reply('❌ Belum ada lagu yang ditambahkan!')

 const data = JSON.parse(fs.readFileSync(path))
 if (!data.length) return reply('❌ Daftar lagu kosong!')

 let teks = `🎵 *Daftar Lagu Indo:*\n\n`
 data.forEach((lagu, i) => {
 teks += `${i + 1}. ${lagu.judul}\n🔗 ${lagu.url}\n\n`
 })

 reply(teks.trim())
}
break

case 'laguing': {
if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
 const fs = require('fs')
 const path = './database/laguing.json'

 if (!fs.existsSync(path)) return reply('❌ Belum ada lagu Inggris yang ditambahkan!')

 const laguList = JSON.parse(fs.readFileSync(path))
 if (!laguList.length) return reply('❌ Daftar lagu Inggris kosong!')

 const pilih = laguList[Math.floor(Math.random() * laguList.length)]

 await mell.sendMessage(m.chat, {
 text: `🎵 *Judul Lagu:* ${pilih.judul}`
 }, { quoted: m })

 await mell.sendMessage(m.chat, {
 audio: { url: pilih.url },
 mimetype: 'audio/mpeg',
 ptt: false
 }, { quoted: m })
}
db.data.users[m.sender].limit -= 1
break

case 'addlaguing': {
 const fs = require('fs')
 const path = './database/laguing.json'

 if (!text.includes('|')) return reply('❌ Format salah!\nContoh: .addlaguing Judul Lagu|https://link.mp3')

 let [judul, url] = text.split('|').map(v => v.trim())
 if (!judul || !url) return reply('❌ Judul atau URL tidak boleh kosong!')
 if (!url.startsWith('http')) return reply('❌ Link tidak valid!')

 let data = []
 if (fs.existsSync(path)) {
 data = JSON.parse(fs.readFileSync(path))
 }

 data.push({ judul, url })
 fs.writeFileSync(path, JSON.stringify(data, null, 2))

 reply(`✅ Berhasil menambahkan lagu Inggris:\n\n📌 *Judul:* ${judul}\n🔗 *Link:* ${url}`)
}
break

case 'listlaguing': {
 const fs = require('fs')
 const path = './database/laguing.json'

 if (!fs.existsSync(path)) return reply('❌ Belum ada lagu yang ditambahkan!')

 const data = JSON.parse(fs.readFileSync(path))
 if (!data.length) return reply('❌ Daftar lagu kosong!')

 let teks = `🎵 *Daftar Lagu Inggris:*\n\n`
 data.forEach((lagu, i) => {
 teks += `${i + 1}. ${lagu.judul}\n🔗 ${lagu.url}\n\n`
 })

 reply(teks.trim())
}
break





//AUDIO DAN LIMIT
case 'topbalance': {
  let users = Object.entries(db.data.users || {})
    .map(([id, data]) => ({ id, balance: data.balance || 0 }))
    .filter(u => u.id.endsWith('@s.whatsapp.net')) // hanya user WA biasa, bukan newsletter

  if (users.length === 0) return reply('❌ Tidak ada data balance.')

  users.sort((a, b) => b.balance - a.balance) // urut dari terbesar

  let top = users.slice(0, 5) // ambil 5 teratas
  let teks = '🏆 *Top Saldo Pengguna:*\n\n' + top.map((u, i) => 
    `${i + 1}. wa.me/${u.id.split('@')[0]} — 💰 *${u.balance.toLocaleString()}*`
  ).join('\n')

  reply(teks)
  break
}

case 'tfbalance': {
  const user = db.data.users[m.sender]
  if (!user) db.data.users[m.sender] = { balance: 0, limit: null }

  // --- Ambil target ---
  let targetId = null
  let jumlah = 0

  if (m.quoted) {
    // Transfer ke orang yang direply
    targetId = m.quoted.sender
    jumlah = parseInt(text.trim() || '0')
  } else if (m.mentionedJid && m.mentionedJid[0]) {
    // Transfer ke @mention
    targetId = m.mentionedJid[0]
    jumlah = parseInt(text.replace(/[^0-9]/g, ''))
  } else if (text.includes('|')) {
    // Format nomor|jumlah
    let [no, j] = text.split('|').map(v => v.trim())
    targetId = no.replace(/\D/g, '') + '@s.whatsapp.net'
    jumlah = parseInt(j)
  } else {
    // Format nomor jumlah (spasi)
    let [no, j] = text.split(' ').map(v => v.trim())
    if (!j) return reply('Format!\n.tfbalance 628xx|1000')
    targetId = no.replace(/\D/g, '') + '@s.whatsapp.net'
    jumlah = parseInt(j)
  }

  if (!targetId || !jumlah) return reply('Format!\n.tfbalance 628xx|1000')
  if (isNaN(jumlah) || jumlah <= 0) return reply('Jumlah harus angka > 0!')
  if (targetId === m.sender) return reply('Gak bisa tf ke diri sendiri!')
  
  // Pastikan data target ada
  if (!db.data.users[targetId]) db.data.users[targetId] = { balance: 0, limit: null }

  // Cek saldo
  if ((db.data.users[m.sender].balance || 0) < jumlah) return reply('Saldo kamu kurang!')

  // Proses transfer
  db.data.users[m.sender].balance -= jumlah
  db.data.users[targetId].balance += jumlah

  reply(`✅ Transfer berhasil!\nDari: wa.me/${m.sender.split('@')[0]}\nKe: wa.me/${targetId.split('@')[0]}\nJumlah: *${jumlah.toLocaleString()}*`)
  break
}

case 'casino': {
  const user = db.data.users[m.sender]
  const taruhan = parseInt(text)
  const cooldownTime = 60 * 60 * 1000 // 1 jam dalam ms
  const now = Date.now()

  // Cek cooldown
  if (user.lastcasino && (now - user.lastcasino) < cooldownTime) {
    const sisa = cooldownTime - (now - user.lastcasino)
    const menit = Math.floor(sisa / 60000)
    const detik = Math.floor((sisa % 60000) / 1000)
    return reply(`🕒 Kamu sudah bermain casino, tunggu *${menit}m ${detik}s* lagi!`)
  }

  if (!taruhan || isNaN(taruhan)) return reply('⚠️ Masukkan jumlah taruhan!\nContoh: .casino 500')
  if (taruhan < 500) return reply('🪙 Minimal taruhan adalah 500 saldo.')
  if (user.balance < taruhan) return reply('❌ Saldo kamu tidak cukup untuk taruhan sebanyak itu.')

  await mell.sendMessage(m.chat, { react: { text: '🎰', key: m.key } })
  
  const simbol = ['🍒', '🍋', '🔔', '🍇', '💎', '7️⃣']
  const randSlot = () => simbol[Math.floor(Math.random() * simbol.length)]

  let slotMsg = await mell.sendMessage(m.chat, {
    text: `🎰 ${randSlot()} | ${randSlot()} | ${randSlot()}\n⏳ Memutar mesin slot...`,
  })

  for (let i = 0; i < 3; i++) {
    await new Promise(r => setTimeout(r, 2000))
    await mell.sendMessage(m.chat, {
      text: `🎰 ${randSlot()} | ${randSlot()} | ${randSlot()}\n⏳ Memutar mesin slot...`,
      edit: slotMsg.key
    })
  }

  const peluangMenang = 0.3 // 30% peluang menang
  const menang = Math.random() < peluangMenang
  let final1, final2, final3

  if (menang) {
    const simbolMenang = randSlot()
    final1 = final2 = final3 = simbolMenang
  } else {
    do {
      final1 = randSlot()
      final2 = randSlot()
      final3 = randSlot()
    } while (final1 === final2 && final2 === final3)
  }

  const hasil = `🎰 ${final1} | ${final2} | ${final3}`

  await new Promise(r => setTimeout(r, 2000))
  const hasilText = menang
    ? `🎉 *KAMU MENANG!*\n${hasil}\n💰 +${taruhan * 3} saldo\n🪙 Taruhan: ${taruhan}`
    : `😢 *Kamu kalah!*\n${hasil}\n🪙 Taruhan: ${taruhan}\n💸 Saldo berkurang...`

  if (menang) {
    user.balance += taruhan * 3
  } else {
    user.balance -= taruhan
  }

  user.lastcasino = now // Simpan waktu terakhir main

  await mell.sendMessage(m.chat, {
    text: hasilText,
    edit: slotMsg.key
  })

  break
}
 case 'claim': {
  const user = db.data.users[m.sender]
  const now = Date.now()
  const timeout = 24 * 60 * 60 * 1000 // 24 jam
  const pilihanHadiah = Array.from({ length: 20 }, (_, i) => (i + 1) * 100) // [100, 200, ..., 2000]
  const hadiah = pilihanHadiah[Math.floor(Math.random() * pilihanHadiah.length)]

  if (user.lastclaim && (now - user.lastclaim) < timeout) {
    let sisa = timeout - (now - user.lastclaim)
    let jam = Math.floor(sisa / (1000 * 60 * 60))
    let menit = Math.floor((sisa % (1000 * 60 * 60)) / (1000 * 60))
    return reply(`⏳ Kamu sudah klaim hari ini.\nCoba lagi dalam ${jam} jam ${menit} menit.`)
  }

  user.lastclaim = now
  addBalance(m.sender, hadiah)

  reply(`🎉 Kamu berhasil klaim harian dan mendapat *${hadiah} saldo!*`)
  break
}


case 'gacha': {
  const user = db.data.users[m.sender]
  const cooldownTime = 60 * 60 * 1000 // 1 jam (ms)
  const now = Date.now()

  if (user.lastgacha && (now - user.lastgacha) < cooldownTime) {
    const sisa = cooldownTime - (now - user.lastgacha)
    const menit = Math.floor(sisa / 60000)
    const detik = Math.floor((sisa % 60000) / 1000)
    return reply(`🕒 Kamu sudah gacha, tunggu *${menit}m ${detik}s* lagi ya!`)
  }

  const hadiah = [
    { teks: '💵 100 Uang Receh', nilai: 100 },
    { teks: '💎 200 Diamond', nilai: 200 },
    { teks: '🪙 300 Koin Emas', nilai: 300 },
    { teks: '🎁 500 Hadiah Spesial', nilai: 500 },
    { teks: '💰 1000 Jackpot!', nilai: 1000 },
    { teks: '🙃 Zonk! Gak dapet apa-apa', nilai: 0 }
  ]

  const animasi = [
    '🎁 Mengetuk kotak...',
    '📦 Mendeteksi isinya...',
    '🔍 Melihat isi perlahan...',
    '😳 Wah ini bikin penasaran...',
    '🔥 Waktunya buka sekarang!'
  ]

  let msg = await mell.sendMessage(m.chat, {
    text: animasi[0],
    quoted: m
  })

  for (let i = 1; i < animasi.length; i++) {
    await sleep(2000)
    await mell.sendMessage(m.chat, {
      text: animasi[i],
      edit: msg.key
    })
  }

  await sleep(2000)
  const result = hadiah[Math.floor(Math.random() * hadiah.length)]

  if (result.nilai > 0) user.balance += result.nilai
  user.lastgacha = now // simpan waktu terakhir gacha

  await mell.sendMessage(m.chat, {
    text: `🎊 Kamu mendapatkan: *${result.teks}*\n${result.nilai > 0 ? `Saldo kamu bertambah *+${result.nilai}*!` : '😅 Coba lagi lain waktu ya!'}`,
    edit: msg.key
  })

  break
}
case 'buylimit': {

  let jumlah = parseInt(args[0])
  if (isNaN(jumlah) || jumlah < 1) return reply(`Contoh: ${prefix + command} 5\n(Harga: 1 limit = 500 balance)`)

  let totalHarga = jumlah * 500
  let saldoUser = cekBalance(m.sender)

  if (saldoUser < totalHarga) return reply(`💸 Balance kamu tidak cukup!\nDiperlukan: Rp ${toRupiah(totalHarga)}\nBalance kamu: Rp ${toRupiah(saldoUser)}`)

  // Kurangi balance & tambah limit
  minBalance(sender, totalHarga)
  addLimit(sender, jumlah)

  reply(`✅ *Berhasil membeli limit!*\n📦 Jumlah: ${jumlah}\n💰 Harga: Rp ${toRupiah(totalHarga)}\n\nSisa Balance: Rp ${toRupiah(cekBalance(sender))}`)
}
break;

case 'limit':
case 'ceklimit':
case 'balance':
case 'cekbalance': {
  let userLimit = cekLimit(sender)
  let userBalance = cekBalance(m.sender)

  reply(`📦 *LIMIT SAAT INI*\nKamu memiliki *${userLimit === Infinity ? 'Unlimited 🔥' : userLimit}*.\n\n💰 *BALANCE SAAT INI*\nBalance kamu: Rp ${toRupiah(userBalance)}`)
}
break

case 'addsticker': {
  if (!isCreator) return reply(mess.Owner)
  if (!text) return reply('Contoh:\n.addsticker dikz (sambil reply ke sticker)')

  if (!m.quoted || !/sticker/i.test(m.quoted.mtype || m.quoted.type)) {
    return reply('❌ Kamu harus reply ke sticker yang ingin disimpan.')
  }

  const nama = text.trim()
  if (!nama) return reply('❌ Nama sticker tidak boleh kosong.')

  const buffer = await mell.downloadMediaMessage(m.quoted).catch(e => null)
  if (!buffer) return reply('⚠️ Gagal mengunduh sticker.')

  const folder = './stickerdb'
  if (!fs.existsSync(folder)) fs.mkdirSync(folder)

  const filename = `${nama}.webp`
  const filepath = `${folder}/${filename}`
  fs.writeFileSync(filepath, buffer)

  let db = {}
  const dbpath = './database/stickerlist.json'
  if (fs.existsSync(dbpath)) db = JSON.parse(fs.readFileSync(dbpath))
  db[nama] = filename
  fs.writeFileSync(dbpath, JSON.stringify(db, null, 2))

  reply(`✅ Sticker berhasil disimpan sebagai: *${nama}*`)
  break
}


case 'delsticker': {
  if (!isCreator) return reply(mess.Owner)
  if (!q) return reply('Contoh:\n.delsticker halo')

  let db = {}
  if (fs.existsSync('./database/stickerlist.json')) {
    db = JSON.parse(fs.readFileSync('./database/stickerlist.json'))
  }

  if (!db[q]) return reply('❌ Nama sticker tidak ditemukan.')

  const file = `./stickerdb/${db[q]}`
  if (fs.existsSync(file)) fs.unlinkSync(file)

  delete db[q]
  fs.writeFileSync('./database/stickerlist.json', JSON.stringify(db, null, 2))

  reply(`🗑️ Sticker *${q}* berhasil dihapus.`)
  break
}

case 'liststicker': {
  let db = {}
  if (fs.existsSync('./database/stickerlist.json')) {
    db = JSON.parse(fs.readFileSync('./database/stickerlist.json'))
  }

  if (Object.keys(db).length === 0) return reply('❌ Belum ada sticker yang disimpan.')

  let teks = '📁 *Daftar Sticker Tersimpan:*\n\n'
  let i = 1
  for (let nama in db) {
    teks += `${i++}. ${nama}\n`
  }
  reply(teks)
  break
}
case 'editsticker': {
  if (!isCreator) return reply(mess.Owner)
  if (!text.includes('|')) return reply('Contoh:\n.editsticker halo|welcome')

  const [lama, baru] = text.split('|').map(a => a.trim())

  let db = {}
  if (fs.existsSync('./database/stickerlist.json')) {
    db = JSON.parse(fs.readFileSync('./database/stickerlist.json'))
  }

  if (!db[lama]) return reply(`❌ Sticker dengan nama *${lama}* tidak ditemukan.`)
  if (db[baru]) return reply(`⚠️ Nama *${baru}* sudah digunakan.`)

  const oldFile = `./stickerdb/${db[lama]}`
  const newFile = `./stickerdb/${baru}.webp`

  if (fs.existsSync(oldFile)) {
    fs.renameSync(oldFile, newFile)
  }

  db[baru] = `${baru}.webp`
  delete db[lama]

  fs.writeFileSync('./database/stickerlist.json', JSON.stringify(db, null, 2))
  reply(`✅ Sticker *${lama}* berhasil diubah menjadi *${baru}*`)
  break
}

case 'xnxxs': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!q) return reply('Masukkan kata kunci pencarian! Contoh: .sxnxx jepang');

  try {
    const axios = require('axios');
    const res = await axios.get(`https://api.nekorinn.my.id/search/xnxx?q=${encodeURIComponent(q)}`);
    const hasil = res.data.result;

    if (!hasil || hasil.length === 0) return reply('❌ Tidak ada hasil ditemukan.');

    let teks = '🔞 *Hasil Pencarian XNXX:*\n\n';
    hasil.slice(0, 10).forEach((v, i) => {
      teks += `🔹 *${i + 1}*. ${v.title}\n`;
      teks += `🔗 Link: ${v.url}\n\n`;
    });

    await reply(teks.trim());
    db.data.users[m.sender].limit -= 1; // Kurangi limit
  } catch (e) {
    console.error(e);
    reply('❌ Terjadi kesalahan saat mengambil data.');
  }
  break;
}
case 'xnxxv': {
  if (!isPremium && db.data.users[m.sender].limit < 1) return reply(mess.limit);
  if (!q) return reply('🔗 Kirimkan URL video dari xnxx yang ingin diunduh!');

  try {
    const url = `https://api.nekorinn.my.id/downloader/xnxx?url=${encodeURIComponent(q)}`;
    const { data } = await axios.get(url);

    if (!data.status || !data.result || !data.result.videos) {
      return reply('❌ Gagal mengambil data video!\nPastikan URL valid dan coba lagi.');
    }

    const { high, low } = data.result.videos;
    const thumb = data.result.thumb;

    // Kirim thumbnail + deskripsi + pilihan
    await mell.sendMessage(m.chat, {
      image: { url: thumb },
      caption: `✅ Video berhasil ditemukan!

📥 Kualitas tersedia:
🔹 High: ${high ? '✅' : '❌'}
🔹 Low : ${low ? '✅' : '❌'}

📎 Link download:
• High: ${high}
• Low : ${low}

⏳ Mengirim video kualitas tinggi...`
    }, { quoted: m });

    await mell.sendMessage(m.chat, {
      video: { url: high || low },
      caption: `🎬 Berikut video dari link yang kamu kirimkan.`
    }, { quoted: m });

    db.data.users[m.sender].limit -= 1;
  } catch (e) {
    console.log(e);
    reply('❌ Terjadi kesalahan saat memproses video!');
  }
  break;
}


// ==================== RESPON TES/BOT ====================
if (["tes", "bot"].includes(budy.toLowerCase())) {
  return reply(`🤖 *${global.namabot}* is now \`ACTIVE\` ✅`);
}

// ==================== RESPON SALAM ====================
if (["assalamualaikum", "assalamu'alaikum"].includes(budy.toLowerCase())) {
  return reply(`WaalaikumSalam ${pushname}`);
}

// ==================== EVAL ASYNC (=>) ====================
if (budy.startsWith('=>')) {
  if (!isCreator) return reply(mess.Owner);
  try {
    let evaled = await eval(`(async () => { return ${budy.slice(3)} })()`);
    if (typeof evaled !== 'string') evaled = require('util').inspect(evaled);
    return reply(evaled);
  } catch (e) {
    return reply(String(e));
  }
}

// ==================== EVAL SYNC (>) ====================
if (budy.startsWith('>')) {
  if (!isCreator) return reply(mess.Owner);
  try {
    let evaled = await eval(budy.slice(2));
    if (typeof evaled !== 'string') evaled = require('util').inspect(evaled);
    return reply(evaled);
  } catch (err) {
    return reply(String(err));
  }
}

// ==================== EXEC CMD ($) ====================
if (budy.startsWith('$')) {
  if (!isCreator) return reply(mess.Owner);
  exec(budy.slice(2), (err, stdout) => {
    if (err) return reply(`${err}`);
    if (stdout) return reply(stdout);
  });
}

}
} catch (err) {
    console.log(util.format(err))
}
}

let file = require.resolve(__filename)
fs.watchFile(file, () => {
    fs.unwatchFile(file)
    console.log(chalk.redBright(`Update ${__filename}`))
    delete require.cache[file]
    require(file)
})

