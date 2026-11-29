import express from "express";
import cors from "cors";
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const app = express();

app.use(cors());
app.use(express.json());

// PostgreSQL connection
const pool = new Pool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
});

// Test database connection
pool.connect()
  .then((client) => {
    console.log("Connected to PostgreSQL!");
    client.release();
  })
  .catch((error) => {
    console.error("PostgreSQL connection error:", error);
  });

// Test route
app.get("/", (req, res) => {
  res.send("MEKI API is running!");
});

// Contact form route
app.post("/api/contact", async (req, res) => {
  const { fullName, email, message } = req.body;

  if (!fullName || !email || !message) {
    return res.status(400).json({
      message: "All fields are required.",
    });
  }

  try {
    const result = await pool.query(
      `INSERT INTO enquiries (full_name, email, subject, message)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [fullName, email,  subject || null, message]
    );

    res.status(201).json({
      message: "Enquiry received successfully!",
      enquiryId: result.rows[0].id,
    });
  } catch (error) {
    console.error("Database error:", error.message);

    res.status(500).json({
      message: "Unable to save your enquiry.",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});