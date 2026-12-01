const User = require("../models/User");
const OTP = require("../models/OTP");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const otpGenerator = require('otp-generator');

require("dotenv").config();

const generateToken = (userId) => {
    return jwt.sign({id:userId}, process.env.JWT_SECRET,{
        expiresIn:"7d",
    });
};

const cookieOptions = {
  expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
};

// send OTP
exports.sendOTP = async(req,res) => {
    try{
        const {email} = req.body;

        // validation for email
        if(!email){
            return res.status(400).json({
                success: false,
                message: "Email is required.",
            });
        } 

        const user = await User.findOne({email});
        // check user already exist or not
        if(user){
            return res.status(401).json({
                success: false,
                message: 'User already registered'
            })
        }

        let otp = otpGenerator.generate(6,{
            upperCaseAlphabets: false,
            lowerCaseAlphabets: false,
            specialChars: false
        })

        // create document
        await OTP.create({email,otp});

        return res.status(200).json({
            success: true,
            message: "OTP sent successfully. Please check your email",
        })

    }catch(error){
        console.error("Send OTP Error:", error);
        return res.status(500).json({
            success: false,
            message: "Could not send OTP. Please try again.",
            error: error.message,
        });
    }
}

// signUp
exports.signUp = async(req,res) => {
    try{
        const {firstName,lastName,email,password,confirmPassword,otp} = req.body;

        if(!firstName || !lastName || !email || !password || !confirmPassword || !otp){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        // password validation
        if(password!==confirmPassword){
            return res.status(400).json({
                success: false,
                message: "Password and confirmPassword does not match"
            })
        }
        
        const existUser = await User.findOne({email});
        if(existUser){
            return res.status(400).json({
                success: false,
                message: "User already exist with this email"
            });
        }

        if(password.length<6){
            return res.status(400).json({
                success: false,
                message: "password must be at least of 6 character"
            })
        }

        const recentOtp = await OTP.findOne({email,otp}).sort({createdAt:-1})
       

        // validate OTP
        if (!recentOtp) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired or was not requested.",
            });
        }

        if(otp !== recentOtp.otp){
            return res.status(400).json({
                success: false,
                message: "OTP is inValid"
            })
        }

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password,salt);

        // create user
        const user = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })

        // delete used OTP for this email 
        await OTP.deleteMany({email});

        // generate token
        const token = generateToken(user._id);

        return res.status(200)
        .cookie("token",token, cookieOptions)
        .json({
            success: true,
            message: "Account Registered Successfully",
            token,
            user:{
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                image: user.image
            }
        })

    }catch(error){
        console.log("Sign Up error", error.message);
        return res.status(500).json({
            success: false,
            message: "Server error during registration",
            error: error.message,
        });
    }
}

// login
exports.login = async(req,res) => {
    try{
        const {email,password} = req.body;

        if(!email || !password){
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            });
        }

        const user = await User.findOne({email});

        if(!user){
            return res.status(401).json({
                success: false,
                message: "User not registered"
            });
        }

        const isMatch = await bcrypt.compare(password,user.password);
        if(!isMatch){
            return res.status(401).json({
                success: false,
                message: "Password is Incorrect"
            })
        }

        const token = generateToken(user._id);

        return res.status(200)
        .cookie("token",token,cookieOptions)
        .json({
            success: true,
            message: "Logged in successfully",
            token,
            user:{
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                email: user.email,
                image: user.image,
            },
        });

    }catch(error){
        console.log("Error during login:",error);
        return res.status(500).json({
            success: false,
            message: "Server error,Login failed",
            error: error.message
        });
    }
}

// user Logout
exports.logOut = async(req,res) => {
    try{
        res.cookie("token",null,{
            expires: new Date(Date.now()),
            httpOnly: true,
        })

        return res.status(200).json({
            success: true,
            message: "Logged out successfully"
        })
    }catch(error){
        console.log("Server error during logout", error);
        return res.status(500).json({
            success: false,
            message: "Server error during logout.",
            error: error.message,
        });
    }
}

// get current logged in user profile
exports.getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    console.log("Server error fetching user profile",error);
    return res.status(500).json({
      success: false,
      message: "Server error fetching user profile",
      error: error.message,
    });
  }
};