import { WebSocketServer } from "ws";

const wss = new WebSocketServer({ noServer: true });

wss.on("connection", (ws) => {
  console.log("🎧 Twilio connected via WebSocket");

  ws.on("message", (msg:string) => {
    const data = JSON.parse(msg);
    if (data.event === "start") console.log("🔊 Stream started");
    if (data.event === "media") {
      // incoming base64-encoded audio
      // this is where we'll send to STT later
    }
    if (data.event === "stop") console.log("🛑 Stream stopped");
  });

  ws.on("close", () => console.log("❌ WebSocket closed"));
});

export default wss;
