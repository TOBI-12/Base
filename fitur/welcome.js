const fs = require('fs')

const welcomePath = './database/welcome.json'
let welcomeData = fs.existsSync(welcomePath) ? JSON.parse(fs.readFileSync(welcomePath)) : {}

function saveWelcome() {
    fs.writeFileSync(welcomePath, JSON.stringify(welcomeData))
}

function setWelcome(groupId, teks) {
    welcomeData[groupId] = welcomeData[groupId] || {}
    welcomeData[groupId].text = teks
    saveWelcome()
}

function setWelcomeStatus(groupId, status) {
    welcomeData[groupId] = welcomeData[groupId] || {}
    welcomeData[groupId].status = status
    saveWelcome()
}

function getWelcome(groupId) {
    return welcomeData[groupId] ? welcomeData[groupId] : null
}

module.exports = { setWelcome, setWelcomeStatus, getWelcome }