const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_TOKEN = Buffer.from(ADMIN_PASSWORD).toString("base64");

export default function handler(req, res) {
  if (req.method !== "POST") {
    res.status(405).json({ message: "Method not allowed" });
    return;
  }

  const { password } = req.body || {};
  if (password !== ADMIN_PASSWORD) {
    res.status(401).json({ message: "Unauthorized" });
    return;
  }

  res.status(200).json({ token: ADMIN_TOKEN });
}
