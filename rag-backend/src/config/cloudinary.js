const cloudinary = require("cloudinary").v2;

require("dotenv").config();

const connectCloudinary = async() => {
    try{
        cloudinary.config({
            cloud_name: process.env.CLOUD_NAME,
            api_key: process.env.CLOUD_API_KEY,
            api_secret: process.env.CLOUD_API_SECRET,
        });
        console.log("Successfully Connected to Cloudinary");
    }catch(error){
        console.log("Cloudinary connection failed:",error.message);
    }
}

module.exports = connectCloudinary;
