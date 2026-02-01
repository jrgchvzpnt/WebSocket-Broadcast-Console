import { WebSocket, WebSocketServer } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// 0 CONNECTING
// 1 OPEN
// 2 CLOSING
// 3 CLOSED

wss.on("connection", (socket, request) => {
    const ip = request.socket.remoteAddress;
    console.log(`Client connected: ${ip}`);

    socket.on("message", (rawData) => {
        const message = rawData.toString();
        console.log(`Received from ${ip}:`, message);

        wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
                client.send(`Server Broadcast: ${message}`);
            }
        });
    });

    socket.on("error", (err) => {
        console.error(`Error from ${ip}: ${err.message}`);
    });

    socket.on("close", () => {
        console.log(`Client disconnected: ${ip}`);
    });
});

console.log("WebSocket Server is live on ws://localhost:8080");
