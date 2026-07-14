require("dotenv").config();
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Monkey-patch dns.lookup to bypass faulty router DNS for MongoDB hosts
const originalLookup = dns.lookup;
dns.lookup = function(hostname, options, callback) {
    let opt = options;
    let cb = callback;
    if (typeof options === "function") {
        cb = options;
        opt = {};
    }
    
    if (hostname.endsWith(".mongodb.net")) {
        dns.resolve4(hostname, (err, addresses) => {
            if (err || !addresses.length) {
                return originalLookup(hostname, opt, cb);
            }
            if (opt.all) {
                cb(null, [{ address: addresses[0], family: 4 }]);
            } else {
                cb(null, addresses[0], 4);
            }
        });
    } else {
        originalLookup(hostname, opt, cb);
    }
};

const express = require("express");
const app = express();
const cors = require("cors");
const authRoute = require("./router/auth-router.js");
const courseRoute = require("./router/course-router.js");
const contactRoute = require("./router/contact-router.js");
const adminRoute = require("./router/admin-router.js");
const notificationRoute = require("./router/notification-router.js");
const connectdb = require("./utils/db.js");
const errorMiddleware = require("./middleware/error-middleware.js");
const OpenAI = require("openai");

const corsOptions = {
    origin: "http://localhost:5173",
    methods: "GET,POST,PATCH,DELETE,PUT,HEAD",
    allowedHeaders: ["Authorization", "Content-Type"],
    credentials: true
};

app.use(cors(corsOptions));

app.use(express.json());
app.use("/api/auth", authRoute);
app.use("/api/data", courseRoute);
app.use("/api/form", contactRoute);
app.use("/api/admin", adminRoute);
app.use("/api/user", notificationRoute);
app.use(errorMiddleware);

const groqKey = process.env.GROQ_API_KEY || process.env.GROK_API_KEY;

const aiClient = groqKey
    ? new OpenAI({
          apiKey: groqKey,
          baseURL: "https://api.groq.com/openai/v1",
      })
    : process.env.OPENAI_API_KEY
    ? new OpenAI({
          apiKey: process.env.OPENAI_API_KEY,
      })
    : null;

const aiModel = groqKey ? "llama-3.1-8b-instant" : "gpt-4o-mini";

app.post("/chat", async (req, res) => {
    try {
        const userMessage = req.body.message;

        if (!aiClient) {
            return res.json({ 
                reply: `API Key configure nahi hai! Apni server/.env file mein GROQ_API_KEY (for free Llama 3) ya OPENAI_API_KEY daalein. Lekin main ek demo reply de sakta hoon: Aapne kaha "${userMessage}"` 
            });
        }

        const completion = await aiClient.chat.completions.create({
            model: aiModel,
            messages: [{ role: "user", content: userMessage }],
        });

        res.json({ reply: completion.choices[0].message.content });
    } catch (error) {
        console.error("Error:", error);
        res.json({ 
            reply: `AI API Error: ${error.message || "Something went wrong!"}\n\nTip: Kripya apni .env file mein API Key aur connection check karein.` 
        });
    }
});

app.get("/", (req, res) => {
    res.send("Welcome to the server!");
});

const PORT = 5000;
connectdb().then(() => {
    app.listen(PORT, () => {
        console.log(`server is running on ${PORT}`);
    });
});