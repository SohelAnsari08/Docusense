const mongoose = require("mongoose");

const ChatMessagesSchema = new mongoose.Schema({
    documentId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Document",
        required: true,
        index: true
    },
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true
    },
    role: {
        type: String,
        enum: ["user", "assistant"],
        required: true
    },
    content: {
        type: String,
        required: true
    },
    citations: [
        {
            pageNumber: Number,
            score: Number,
            snippet: String
        }
    ]
}, { timestamps: true });

ChatMessagesSchema.index({
    documentId: 1,
    userId: 1,
    createdAt: 1
});

module.exports = mongoose.model("ChatMessages", ChatMessagesSchema);