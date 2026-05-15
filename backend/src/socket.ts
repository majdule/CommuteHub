import { Server as HTTPServer } from 'http'
import { Server } from 'socket.io'

let io: Server

export function initSocket(httpServer: HTTPServer) {
  io = new Server(httpServer, {
    cors: {
      origin: process.env.CORS_ORIGIN || 'http://localhost:5173',
      methods: ['GET', 'POST', 'PUT', 'DELETE'],
    },
  })

  io.on('connection', (socket) => {
    console.log('Client connected:', socket.id)

    socket.on('join:ride', (rideId: string) => {
      socket.join(`ride:${rideId}`)
    })

    socket.on('leave:ride', (rideId: string) => {
      socket.leave(`ride:${rideId}`)
    })

    socket.on('disconnect', () => {
      console.log('Client disconnected:', socket.id)
    })
  })

  return io
}

export function getIO(): Server {
  if (!io) throw new Error('Socket.io not initialized')
  return io
}
