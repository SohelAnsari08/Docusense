const mongoose = require("mongoose");

const DocumentChunkSchema = new mongoose.Schema({
    documentId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true,
        index: true
    },
    userId:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    text: { 
        type: String, 
        required: true 
    },
    chunkIndex: { 
        type: Number, 
        required: true 
    },
    pageNumber: { 
        type: Number, 
        default: 1 
    },
    embedding: {
        type: [Number], // 768-dimensional vector
        required: true
    }
},{timestamps:true});

// Compound index for cascade deletions and user-scoped lookups
DocumentChunkSchema.index({ documentId: 1, userId: 1 });

module.exports = mongoose.model("DocumentChunk", DocumentChunkSchema);
