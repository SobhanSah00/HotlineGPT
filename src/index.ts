import express from "express";
import dotenv from "dotenv";

dotenv.config();
const app = express();
app.use(express.urlencoded({ extended: false }));

// Twilio voice webhook
app.post("/voice", (req, res) => {
  const twiml = `
    <?xml version="1.0" encoding="UTF-8"?>
    <Response>
      <Say>Yo, this is your A.I. buddy. Let’s vibe!</Say>
      <Start>
        <Stream url="wss://${req.headers.host}/media" />
      </Start>
    </Response>
  `;
  res.type("text/xml");
  res.send(twiml);
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
