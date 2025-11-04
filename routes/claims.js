import express from "express";
import Claim from "../models/Claim.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// POST /api/claims - with file upload support
router.post("/", upload.array('attachments', 5), async (req, res) => {
  try {
    console.log("📩 Received claim data:", req.body);
    console.log("📎 Files received:", req.files);

    // Prepare attachments data
    const attachments = req.files ? req.files.map(file => ({
      filename: file.originalname,
      url: `/uploads/${file.filename}`,
      mimetype: file.mimetype
    })) : [];

    const claimData = {
      ...req.body,
      attachments: attachments,
      status: 'pending'
    };

    const newClaim = new Claim(claimData);
    await newClaim.save();
    
    console.log("✅ Claim saved to MongoDB with files");
    res.status(201).json({ 
      message: "Claim submitted successfully!",
      claimId: newClaim.claimId 
    });
  } catch (err) {
    console.error("❌ Error saving claim:", err);
    res.status(500).json({ error: "Server error while saving claim" });
  }
});

// GET /api/claims - get all claims
router.get("/", async (req, res) => {
  try {
    const claims = await Claim.find().sort({ createdAt: -1 });
    res.json(claims);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch claims" });
  }
});

export default router;