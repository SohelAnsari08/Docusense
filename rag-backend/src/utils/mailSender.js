const nodemailer = require("nodemailer");
require("dotenv").config();

const mailSender = async(email,title,body) => {
    try{
        // create a transporter
        let transporter = nodemailer.createTransport({
            host: process.env.MAIL_HOST,
            port: 587,
            secure: false,
            auth:{
                user:process.env.MAIL_USER,
                pass: process.env.MAIL_PASS
            }
        });

        let info = await transporter.sendMail({
            from:`DocuSense ${process.env.MAIL_HOST}`,
            to:`${email}`,
            subject:`${title}`,
            html: `${body}`
        });

        return info;

    }catch(error){
        console.error("Error in mailSender:",error.message);

        throw error;
    }
}

module.exports = mailSender;