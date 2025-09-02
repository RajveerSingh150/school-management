import mysql from "mysql2/promise";
import multer from "multer";
import { createRouter } from "next-connect";

const upload = multer({ dest: "public/schoolImages/" });

const router = createRouter({
  onError(error, req, res) {
    res.status(501).json({ error: `Error: ${error.message}` });
  },
  onNoMatch(req, res) {
    res.status(405).json({ error: `Method '${req.method}' Not Allowed` });
  },
});

router.use(upload.single("image"));

router.post(async (req, res) => {
  try {
    const { name, address, city, state, contact, email_id } = req.body;
    const image = req.file.filename;

    const db = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
    });

    await db.execute(
      "INSERT INTO schools (name, address, city, state, contact, image, email_id) VALUES (?, ?, ?, ?, ?, ?, ?)",
      [name, address, city, state, contact, image, email_id]
    );

    await db.end();

    res.status(200).json({ message: "School added" });
  } catch (err) {
    console.error("Error inserting school:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// 🔹 IMPORTANT: export the router as a default handler
export default router.handler();

export const config = {
  api: {
    bodyParser: false, // required for multer
  },
};
