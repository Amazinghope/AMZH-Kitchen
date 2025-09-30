import jwt from "jsonwebtoken";
import httpStatus from "http-status";
import { createAndSaveOtp } from "../utils/otp.js";
import User from "../models/users/user.js";
import { sendOtpEmail } from "../utils/email.js";
import OtpToken from "../models/OTP/otpToken.js";

const resendOtp = async (req, res) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        message: "Authorization header with 'Bearer token' is missing or invalid.",
      });
    }

    const token = authHeader.split(" ")[1];
    let payload;

    try {
      payload = jwt.verify(token, process.env.JWT_SECRET);
      if (payload.type !== "otp") {
        return res.status(httpStatus.UNAUTHORIZED).json({
          message: "Invalid token type for resending OTP",
        });
      }
    } catch (error) {
      return res.status(httpStatus.UNAUTHORIZED).json({
        message: "Invalid or expired temp token",
      });
    }

    const user = await User.findById(payload.sub);
    if (!user) {
      return res.status(httpStatus.NOT_FOUND).json({
        status: "error",
        message: "User not found",
      });
    }

    // Optional: prevent spamming resend
    const lastOtp = await OtpToken.findOne({ userId: user._id }).sort({ createdAt: -1 });
    if (lastOtp && Date.now() - lastOtp.createdAt.getTime() < 30 * 1000) {
      return res.status(httpStatus.TOO_MANY_REQUESTS).json({
        message: "Please wait before requesting a new OTP",
      });
    }

    // Invalidate old unused OTPs
    await OtpToken.updateMany({ userId: user._id, used: false }, { $set: { used: true } });

    // Create new OTP
    const { otp } = await createAndSaveOtp(
      user._id,
      Number(process.env.OTP_EXPIRE_MINUTES || 10)
    );

    // Send OTP
    try {
      await sendOtpEmail(user.email, otp);
    } catch (mailError) {
      return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
        status: "error",
        message: "Failed to send OTP email. Please try again later",
      });
    }

    return res.status(httpStatus.OK).json({
      status: "success",
      message: "New OTP sent successfully",
    });
  } catch (error) {
    return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: "error",
      message: error.message,
    });
  }
};

export default resendOtp;

// import jwt from "jsonwebtoken";
// import httpStatus from "http-status";
// import { createAndSaveOtp } from "../utils/otp.js";
// import User from "../models/users/user.js";
// import { sendOtpEmail } from "../utils/email.js";

// const resendOtp = async (req, res) => {
//   try {
//     const authHeader = req.headers.authorization;
//     if (!authHeader || !authHeader.startsWith("Bearer ")) {
//       return res.status(httpStatus.UNAUTHORIZED).json({
//         message:
//           "Authorization header with 'Bearer token is missing or invalid.",
//       });
//     }
//     const token = authHeader.split(" ")[1];

//     let payload;

//     try {
//       payload = jwt.verify(token, process.env.JWT_SECRET);
//     } catch (error) {
//       return res.status(httpStatus.UNAUTHORIZED).json({
//         message: "Invalid or expired temp token",
//       });
//     }

//     const user = await User.findById(payload.sub)
//     if(!user){
//         return res.status(httpStatus.NOT_FOUND).json({
//         status: "error",
//         message: "User not found",
//       });

//     }

//     const {otp} = await createAndSaveOtp(
//         user._id,
//         Number(process.env.OTP_EXPIRE_MINUTES || 10)
//     )

//     try {
//         await sendOtpEmail(user.email, otp)
//     } catch (mailError) {
//          return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//         status: "error",
//         message: "Failed to send OTP email. Please try again later",
//       });
//         };
//          return res.status(httpStatus.OK).json({
//       status: "success",
//       message: "New OTP sent successfully",
//     });

//   } catch (error) {
//     return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
//       status: "error",
//       message: error.message,
//     });

//   }

// };
// export default resendOtp
