const express = require('express')
const mineflayer = require('mineflayer')

const app = express()
let bot = null

app.get('/', (req, res) => {
  res.send(`
    <h1>Minecraft AFK Bot (Trayuio)</h1>
    <p>Status: ${bot ? "✅ Running" : "❌ Stopped"}</p>
    <form action="/start" method="get">
      <button type="submit">Start Bot</button>
    </form>
    <form action="/stop" method="get">
      <button type="submit">Stop Bot</button>
    </form>
  `)
})

app.get('/start', (req, res) => {
  if (bot) return res.send("⚠️ Bot already running. <a href='/'>Back</a>")

  bot = mineflayer.createBot({
    host: "NightmeresSmp.aternos.me",
    port: 21541,
    username: "Trayuio",
    version: "1.21.1"
  })

  bot.on('spawn', () => {
    console.log("✅ Bot joined NightmeresSmp as Trayuio!")

    // Random walking
    setInterval(() => {
      if (!bot) return
      const directions = ['forward', 'back', 'left', 'right']
      const dir = directions[Math.floor(Math.random() * directions.length)]
      bot.setControlState(dir, true)
      setTimeout(() => bot.setControlState(dir, false), 1000 + Math.random() * 2000)
      if (Math.random() > 0.7) {
        bot.setControlState('jump', true)
        setTimeout(() => bot.setControlState('jump', false), 500)
      }
    }, 5000)

    // Random head movement
    setInterval(() => {
      if (!bot) return
      const yaw = Math.random() * Math.PI * 2
      const pitch = (Math.random() - 0.5) * Math.PI / 2
      bot.look(yaw, pitch, true)
    }, 8000)
  })

  bot.on('end', () => {
    console.log("❌ Bot disconnected.")
    bot = null
  })

  res.send("✅ Bot started! <a href='/'>Back</a>")
})

app.get('/stop', (req, res) => {
  if (!bot) return res.send("⚠️ No bot running. <a href='/'>Back</a>")
  bot.quit("Stopped by user")
  bot = null
  res.send("🛑 Bot stopped. <a href='/'>Back</a>")
})

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`🌍 Open your Replit web preview to control your bot`)
})
