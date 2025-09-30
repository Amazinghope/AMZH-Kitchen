import express from "express";
import verifyOtp from "../controllers/verifyOtp.js";
import resendOtp from "../controllers/resendOtp.js";

const router = express.Router()

router.post("/verify-otp", verifyOtp)
router.post("/resend-otp", resendOtp);


export default router