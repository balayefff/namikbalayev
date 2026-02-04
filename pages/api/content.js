import { readContent, writeContent } from "../../lib/content";

const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";
const ADMIN_TOKEN = Buffer.from(ADMIN_PASSWORD).toString("base64");

export default async function handler(req, res) {
  if (req.method === "GET") {
    const content = await readContent();
    res.status(200).json(content);
    return;
  }

  if (req.method === "PUT") {
    const authHeader = req.headers.authorization || "";
    const token = authHeader.replace("Bearer ", "");
    if (token !== ADMIN_TOKEN) {
      res.status(401).json({ message: "Unauthorized" });
      return;
    }
    await writeContent(req.body);
    res.status(200).json({ message: "Saved" });
    return;
  }

  res.status(405).json({ message: "Method not allowed" });
}
