/* eslint-disable no-plusplus */
function getRandomUsername () {
  const characters = 'abcdefghijklmnopqrstuvwxyz'
  let randomString = ''
  for (let i = 0; i < 3; i++) {
    const randomIndex = Math.floor(Math.random() * characters.length)
    randomString += characters.charAt(randomIndex)
  }
  return randomString
}

function randomNumberFromInterval (min, max) {
  return (Math.random() * (max - min + 1) + min).toFixed(4)
}

function randomIntegerFromInterval (min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min)
}

export const generateCrashDemoBets = () => {
  const demoBets = []
  const numberOfRecords = randomIntegerFromInterval(50, 100)

  for (let dataCount = 0; dataCount < numberOfRecords; dataCount++) {
    const randomId = Math.floor(Math.random() * 10000000).toString()
    const randomUsername = getRandomUsername()
    const escapeRate = randomNumberFromInterval(1, 3)
    const betAmount = escapeRate < 2 ? randomNumberFromInterval(1, 8) : randomIntegerFromInterval(1, 8)

    const obj = {
      id: randomId,
      user: { userName: `***${randomUsername}` },
      escapeRate,
      autoRate: 2,
      result: null,
      betAmount,
      currencyId: '1',
      winningAmount: (escapeRate * betAmount)
    }

    demoBets.push(obj)
  }
  return { data: demoBets }
}
