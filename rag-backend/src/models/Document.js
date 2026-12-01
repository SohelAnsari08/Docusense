const mongoose = require("mongoose");

const DocumentSchema = new mongoose.Schema({
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index: true
    },
    title: { 
        type: String, 
        required: true 
    },
    fileUrl: { 
        type: String, 
        required:true
    },
    filePublicId:{
        type:String
    },
    fileSize:{
        type: Number,
        required: true
    },
    mimeType:{
        type: String,
        default: "application/pdf"
    },
    status: {
        type: String,
        enum: ['processing', 'completed', 'failed'],
        default: 'processing'
    },
    totalChunks: { 
        type: Number, 
        default: 0 
    },
}, { timestamps: true }); // timestamps automatically add createdAT and updatedAT

// Compound index to speed up fetching user document lists sorted by latest update
DocumentSchema.index({ userId: 1, updatedAt: -1 });

module.exports = mongoose.model("Document", DocumentSchema);