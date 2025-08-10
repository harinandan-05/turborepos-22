import { WebSocketServer } from "ws";

const wss = new WebSocketServer({port:8080})

wss.on('connection',(ws: WebSocket) => {
    console.log("new client connected")
})

wss.on('message' ,(message:WebSocket) => {
    console.log(`recived message: ${message}`)
})

wss.on('close', () => {
    console.log("client disconnected")
})

console.log('WebSocket server started on port 8080');