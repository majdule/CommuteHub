import express from 'express'
import cors from 'cors'
import helmet from 'helmet'
import { createServer } from 'http'
import routes from './routes'
import { initSocket } from './socket'
import { devAuth } from './middleware/devAuth'

const app = express()
const httpServer = createServer(app)
const io = initSocket(httpServer)

app.use(helmet())
app.use(cors({ origin: process.env.CORS_ORIGIN || 'http://localhost:5173' }))
app.use(express.json())

if (process.env.DEV_SKIP_AUTH === 'true') {
  console.warn('⚠ DEV MODE: Authentication bypassed')
  app.use((req, res, next) => devAuth(req, res, next).catch(next))
}

app.use('/api', routes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})



const PORT = parseInt(process.env.PORT || '3001', 10)
httpServer.listen(PORT, () => {
  console.log(`CommuteHub backend running on port ${PORT}`)
})

export { app, io }
