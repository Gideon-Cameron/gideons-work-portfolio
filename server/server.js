
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import ImageKit from "@imagekit/nodejs";

dotenv.config();

const app = express();
const PORT = 3001;

// Allow requests from our local React application
app.use(cors({
  origin: "http://localhost:5173"
}));

// Initialize ImageKit
const imagekit = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

// Generate secure upload authentication parameters
app.get("/api/imagekit-auth", (req, res) => {
  try {
    const authenticationParameters =
      imagekit.helper.getAuthenticationParameters();

    res.json({
      ...authenticationParameters,
      publicKey: process.env.IMAGEKIT_PUBLIC_KEY
    });

  } catch (error) {
    console.error("ImageKit authentication error:", error);
    res.status(500).json({
      error: "Could not generate authentication parameters."
    });
  }
});

app.listen(PORT, () => {
  console.log(`ImageKit server running at http://localhost:${PORT}`);
});
