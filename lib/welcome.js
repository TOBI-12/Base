const fs = require('fs')

const welcomePath = './welcome.json'

if (!fs.existsSync(welcomePath)) fs.writeFileSync(welcomePath, '{}')

let welcomeData = JSON.parse(fs.readFileSync(welcomePath))

function saveWelcome() {

    fs.writeFileSync(welcomePath, JSON.stringify(welcomeData, null, 2))

}

function setWelcome(groupId, message) {

    welcomeData[groupId] = welcomeData[groupId] || { active: false, text: '' }

    welcomeData[groupId].text = message

    saveWelcome()

}

function toggleWelcome(groupId, status) {

    welcomeData[groupId] = welcomeData[groupId] || { active: false, text: '' }

    welcomeData[groupId].active = status

    saveWelcome()

}

function isWelcomeOn(groupId) {

    return welcomeData[groupId] ? welcomeData[groupId].active : false

}

function getWelcomeMessage(groupId) {

    return welcomeData[groupId] ? welcomeData[groupId].text : ''

}

module.exports = { setWelcome, toggleWelcome, isWelcomeOn, getWelcomeMessage }