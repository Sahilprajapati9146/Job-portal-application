import express from "express";
import upload from "../middleware/uploadMiddleware.js";
import auth from "../middleware/authMiddleware.js";
import { applyJob, myApplications } from "../controllers/applicationController.js";

const router = express.Router();

router.post("/apply", auth, upload.single("resume"), applyJob);
router.get("/my", auth, myApplications);

export default router;