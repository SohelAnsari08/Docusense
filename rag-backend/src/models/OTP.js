const mongoose = require("mongoose");
const mailSender  = require("../utils/mailSender");

const OTPSchema = new mongoose.Schema({
    email:{
        type: String,
        required: true,
        trim: true
    },
    otp:{
        type: String,
        required: true,
        trim: true,
    },
    createdAt:{
        type: Date,
        default: Date.now,
        expires: 300,
    }
});

async function sendVerificaitionEmail(email,otp) {
    try{
        const mailResponse = await mailSender(email,"Verification Email",
            `<div style="font-family: Arial, sans-serif; max-width: 500px; margin: 0 auto; padding: 20px; border: 1px solid #e0e0e0; border-radius: 8px;">
                <h2 style="color: #333; text-align: center;">Verify Your Account</h2>
                <p>Thank you for registering. Use the verification code below to complete your sign-up:</p>
                <div style="background-color: #f4f6f8; padding: 15px; border-radius: 6px; text-align: center; margin: 20px 0;">
                <span style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #1a73e8;">${otp}</span>
                </div>
                <p style="color: #666; font-size: 14px;">This code is valid for <strong>5 minutes</strong>. If you did not request this, please ignore this email.</p>
            </div>`
        )

        console.log("Email sent successfully", mailResponse.response);
    }catch(error){
        console.error("Error occurred while sending verification email:", error);
        throw error;
    }
}

OTPSchema.pre("save", async function(){
    try{
        await sendVerificaitionEmail(this.email,this.otp);
    }catch(error){
        console.log("Error occurred while sending mail: ", error);
        throw error;
    }
});

module.exports = mongoose.model("OTP",OTPSchema);