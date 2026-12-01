const mongoose = require("mongoose");

const dbConnect = async () => {
    mongoose.connect(process.env.MONGODB_URL)
    .then( () => console.log("Database connected successfully"))
    .catch( (err) => {
        console.log("DB connection failed:",err.message);
        process.exit(1);
    })
}

module.exports = dbConnect;