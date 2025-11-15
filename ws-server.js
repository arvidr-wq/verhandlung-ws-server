// ws-server.js
// Einfacher WebSocket-Server für das Verhandlungsspiel

const http = require("http");
const WebSocket = require("ws");

// Render gibt den Port über die Umgebungsvariable PORT vor
const PORT = process.env.PORT || 5174;

// HTTP-Server (für Health-Checks etc.)
const server = http.createServer((req, res) => {
  res.writeHead(200);
  res.end("Verhandlung WS-Server läuft.\n");
});

// WebSocket-Server oben draufsetzen
const wss = new WebSocket.Server({ server });

console.log("[WS] Server startet...");

wss.on("connection", (ws) => {
  console.log("[WS] Client verbunden.");

  ws.on("message", (message) => {
    // Nachricht an alle anderen Clients weiterleiten (Broadcast)
    for (const client of wss.clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    }
  });

  ws.on("close", () => {
    console.log("[WS] Client getrennt.");
  });
});

// Server starten
server.listen(PORT, () => {
  console.log(`[WS] Server hört auf Port ${PORT}`);
});
