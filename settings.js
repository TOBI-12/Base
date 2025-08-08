

const fs = require('fs')
const chalk = require('chalk')

//Settings
global.owner = "6282280269386"
global.ownername = "IkySoftSpoken"
global.botname= "IkySoftSpoken"
global.botversi = "V1"
global.linkgc = "https://chat.whatsapp.com/IZ4dN1Oa5fsLL50qYGcfYD"
global.idGc = "120363308440213757@g.us"
global.linkSaluran = "https://whatsapp.com/channel/0029Vb6SsrKHbFV9s7AeWu1r"
global.idSaluran = "120363186130999681@newsletter"
global.namaSaluran = global.ownername + " | bot whatsap"
global.simbol = "⬡"
global.packname = "botz Whatsap"
global.author = "by dikz no:62882001935917"

//PAYMET ANJING CAPE JANCOK
global.dana = "083872314573"
global.gopay = "083872314573"
global.pulsa = "gada"
global.ovo = "gada"
global.qris = ''
//Cpanel, wkwk teks nya di atas sama di bawah, yang payment, wkwk
global.domain = 'https://panel.example.com'
global.apikey = 'plta'
global.capikey = 'pltc'

//PAYMET LAIN? LU ISI SENDIRI ANJING
//limit - balance
global.limit = {
    free: "30", 
    premium: "100"
    }
global.balance = {
    free: "100", 
    premium: "1000"
    }
//batae

//message
global.mess = {

    success: ' ʙᴇʀᴇs ',

    admin: '  ᴜɴᴛᴜᴋ ᴀᴅᴍɪɴ ᴅᴏᴀɴɢ',

    botAdmin: '  ᴊᴀᴅɪɪɴ ɢᴡ ᴀᴅᴍɪɴ ᴅᴜʟʜ',

    Owner: '  ᴄᴜᴍᴀ ʙᴜᴀᴛ ᴅɪᴋᴢ ᴀᴊᴀ',

    Group: '  bisa dipake di group aja',

    private: '  ᴀᴋᴜ ᴛᴜɴɢɢᴜ ᴅɪ ᴄʜᴀᴛ ᴘʀɪʙᴀᴅɪ ʏᴀʜ',

    wait: '_*Tunggu Sebentar*_',

    premium:'  ᴜɴᴛᴜᴋ ᴘʀᴇᴍɪᴜᴍ ᴀᴊᴀ ᴋᴀʟᴏ ᴍᴀᴜ ʙᴇʟɪ ᴋᴇᴛɪᴋ:.ᴏᴡɴᴇʀ',

    limit: '  ʟɪᴍɪᴛ ᴀʙɪs ʙɪsᴀ ᴛᴜɴɢɢᴜ ʀɪsᴇᴛ ᴀᴛᴀᴜ ʙɪsᴀ ʙᴇʟɪ ᴋᴇ ᴏᴡɴᴇʀ ʏᴀʜ.',
    
     buka: ' ᴜᴅᴀʜ ɢᴡ ʙᴜᴋᴀ',
     
     tutup: ' ᴜᴅᴀʜ ɢᴡ ᴛᴜᴛᴜᴘ ᴀᴍᴀɴ',
    
              
     akses: ' ᴜɴᴛᴜᴋ ᴘᴋᴇ ғɪᴛᴜʀ ɪɴɪ ʙᴇʟɪ ᴀᴋsᴇs ɴʏᴀ ᴍᴜʀᴀʜ ᴋᴏ ᴜɴᴛᴜᴋ ғɪᴛᴜʀ\nᴀᴅᴅʟɪᴍɪᴛ\nᴀᴅᴅʙᴀʟᴀɴᴄᴇ\nᴍɪɴʟɪᴍɪᴛ\nᴍɪɴʙᴀʟᴀɴᴄᴇ',
    
  error: 'lagi error',  
}
//Thumbnail
global.menu1 = "https://files.catbox.moe/6e2y1k.mp4"
global.menu2 = "https://files.catbox.moe/8d3rdw.mp4"
global.menu3 = "https://files.catbox.moe/x5gy6p.mp4"
global.menu4 = "https://files.catbox.moe/h8vqyd.mp4"
global.menu5 = "https://files.catbox.moe/c94ou7.mp4"
//KALIAN TINGGAL UBAH URL NYA AJA YANG WARNA IJO


let file = require.resolve(__filename)
fs.watchFile(file, () => {
fs.unwatchFile(file)
console.log(chalk.redBright(`Update ${__filename}`))
delete require.cache[file]
require(file)
})