import express from "express";
import Database from "better-sqlite3";

const PORT = process.env.PORT || 5057;
const DB_PATH = process.env.DB_PATH || "/var/www/ds/var/contact-db.sqlite";

const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.exec(`CREATE TABLE IF NOT EXISTS contact_requests (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  created_at TEXT NOT NULL DEFAULT (datetime('now')),
  first_name TEXT,
  last_name TEXT,
  email TEXT,
  subject TEXT,
  message TEXT,
  ip TEXT,
  ua TEXT
);`);

const app = express();
app.use(express.json({ limit: "256kb" }));

app.post("/contact", (req, res) => {
    const { firstName, lastName, email, subject, message } = req.body || {};
    if (!email || !message) {
        return res.status(400).json({ ok: false, error: "email and message are required" });
    }
    const stmt = db.prepare(`INSERT INTO contact_requests (first_name, last_name, email, subject, message, ip, ua)
    VALUES (?, ?, ?, ?, ?, ?, ?)`);
    stmt.run(
        String(firstName || ""),
        String(lastName || ""),
        String(email || ""),
        String(subject || ""),
        String(message || ""),
        req.headers["x-forwarded-for"] || req.socket.remoteAddress || "",
        req.headers["user-agent"] || ""
    );
    return res.json({ ok: true });
});

app.get("/health", (_req, res) => res.json({ ok: true }));

app.listen(PORT, () => {
    console.log(`contact-api listening on ${PORT}`);
});
