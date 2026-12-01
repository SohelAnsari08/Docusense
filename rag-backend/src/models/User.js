const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
    firstName:{
        type: String,
        required: true,
        trim:true
    },
    lastName:{
        type: String,
        required: true,
        trim: true
    },
    email:{
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    password:{
        type: String,
        required: true,
    },
    image:{
        type: String,
        default : function(){
            return `https://api.dicebear.com/7.x/initials/svg?seed=${this.firstName} ${this.lastName}`
        }
    },
    documents:[
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Document'
        }
    ]
    
}, {timestamps: true});

module.exports = mongoose.model("User",UserSchema);