import User from "../../models/users/user.js";
import { loginvalidationSchema } from "../../validators/authValidator.js";
import bcrypt from "bcrypt";
import httpStatus from "http-status";
import { sendOtpEmail } from "../../utils/email.js";
import { createAndSaveOtp } from "../../utils/otp.js";
import jwt from 'jsonwebtoken'

const login = async(req, res) =>{
try{
    // validate the req body with loginvalidationschema
    const {error} = loginvalidationSchema.validate(req.body);
    if(error){
        return res.status(httpStatus.BAD_REQUEST).json({
            status: 'Error',
            message: error.details[0].message
        })
    }
    // Collect data from req body
  const {email, password} = req.body;

  //check if user is registered
  const userExists = await User.findOne({
    email: email,
  });

  if(!userExists){
    res.status(httpStatus.NOT_FOUND).json({
    status: "Login Error",
    message: "User Not Found",
     });

     return;
  }

  //check if password is correct
  const isConfirmed = await comparePassword(password, userExists.password) 
  if(!isConfirmed){
   res.status(httpStatus.BAD_REQUEST).json({
        status:"error",
        message: "Credential Not Correct",

    });
    return;
  }

  // credentials valid -> create otp and send email
  const {otp} = await createAndSaveOtp(
    userExists._id,
    Number(process.env.OTP_EXPIRE_MINUTES || 10)
  )

  // send otp via email
  try {
    await sendOtpEmail(userExists.email, otp)

  } catch (mailError) {
    console.log(mailError.message)
   return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
      status: 'error',
      message: 'Failed to send OTP email. Please try again later'
    })
  }

  // create a short-lived temp token to  identify this otp session
  const tempToken = jwt.sign(
    {sub: userExists._id.toString(), type: "otp"},
    process.env.JWT_SECRET,
    {expiresIn: "15m"}
  )
  
  return res.status(httpStatus.OK).json({
    status: "Success",
    message: 'OTP sent successfully',
    tempToken: tempToken,
    // token: (userExists._id, userExists.email, userExists.role),
  });

  async function comparePassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword)
  }
}catch(err){
  return res.status(httpStatus.INTERNAL_SERVER_ERROR).json({
    status: "Error",
    message: err.message,
   })  
}
};

export { login}
