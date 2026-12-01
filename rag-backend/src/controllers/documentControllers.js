const mongoose = require("mongoose");
const Document = require("../models/Document");
const User = require("../models/User");
const DocumentChunk = require("../models/DocumentChunk");
const ChatMessages = require("../models/ChatMessages");
const { PDFParse } = require("pdf-parse");
const { RecursiveCharacterTextSplitter } = require("@langchain/textsplitters");
const {generateEmbedding} = require("../services/geminiService");
const {uploadPdfToCloud,deletePdfFromCloud} = require("../utils/cloudinary");

// PDF Ingestion
exports.uploadDocument = async(req,res) => {
    let document=null;
    let cloudUpload = null;
    // from auth middleware
    const userId = req.user.id;
    try{
        const file = req.file;

        if(!file){
            return res.status(400).json({
                success: false,
                message: "Please Upload a PDF file"
            });
        }

        // check if the user exist or not
        const user = await User.findById(userId);

        if(!user){
            return res.status(404).json({
                success: false,
                message: "User does not exist",
            });
        }

        // upload PDF file to cloudinary
        cloudUpload = await uploadPdfToCloud(file.buffer,file.originalname);

        // create a Document Entry
        document = await Document.create({
            userId: userId,
            title: file.originalname,
            fileSize: file.size,
            fileUrl: cloudUpload.secure_url,
            filePublicId: cloudUpload.public_id,
            status: "processing"
        });

        // Parse PDF page by page
        const parser = new PDFParse({
            data: file.buffer
        });

        const pageRecords = [];

        try {
            const pdfData = await parser.getText();
            console.log("Total pages:", pdfData.pages.length);
            for (const page of pdfData.pages) {

                console.log(
                    `Page ${page.num}: ${page.text.length} characters`
                );

                pageRecords.push({
                    pageNumber: page.num,
                    text: page.text
                });
            }
        } finally {
            await parser.destroy();
        }

        // Chunk text 700 characters with 100 character overlap preserves context
        const splitter = new RecursiveCharacterTextSplitter({
            chunkSize: 700,
            chunkOverlap: 100,
        }); 

        const textChunks = [];
        for (const page of pageRecords) {
            if (!page.text.trim()) continue;
            const subChunks = await splitter.splitText(page.text);
            for (const chunk of subChunks) {
                textChunks.push({
                    pageNumber: page.pageNumber,
                    text: chunk,
                });
            }
        }

        if(textChunks.length === 0){
            document.status = "failed";
            await document.save();
            
            if (cloudUpload?.public_id) {
                await deletePdfFromCloud(cloudUpload.public_id);
            }

            return res.status(400).json({
                success: false,
                message:"No readable text found in PDF"
            });
        }

        // generate embedding and construct chunk documents
        const chunkDocs= [];
        for(let i=0; i<textChunks.length; i++){
            const embeddingVector = await  generateEmbedding(textChunks[i].text);

            chunkDocs.push({
                documentId:document._id,
                userId,
                chunkIndex: i,
                pageNumber: textChunks[i].pageNumber,
                text: textChunks[i].text,
                embedding: embeddingVector, // 768 floats
            });

            // Small throttling delay to stay within Gemini free rate limits (15 RPM)
            await new Promise((resolve) => setTimeout(resolve, 100));
        }

        // insert chunks to mongoDB
        await DocumentChunk.insertMany(chunkDocs);

        // update document status
        document.status = 'completed';
        document.totalChunks = chunkDocs.length;
        await document.save();

        // update User Schema push the document
        await User.findByIdAndUpdate(userId,{
            $push:{documents:document._id}
        })

        res.status(200).json({
            success: true,
            message: " Successfully Uploaded the pdf",
            document
        });

    }catch(error){
        console.log("Ingestion Error",error);

        // if any error occurs delete it from cloud
        if (cloudUpload?.public_id) {
            console.log("Error here");
            await deletePdfFromCloud(cloudUpload.public_id).catch(() => {});
        }

        if (document) {
            await Promise.all([
                Document.findByIdAndDelete(document._id),
                DocumentChunk.deleteMany({ documentId: document._id }),
                User.findByIdAndUpdate(userId, {
                    $pull: { documents: document._id }
                })
            ]).catch(() => {});
        }

        res.status(500).json({
            success: false,
            message: "Failed to Uploaded the pdf",
            error: error.message,
        });
    }
}

// Fetch User Documents for sidebar
exports.getUserDocument = async(req,res) => {
    try{
        const userId = req.user.id;

        const documents = await Document.find({
            userId,
            status: {$ne:"failed"}
        })
        .sort({updatedAt:-1})
        .select("-__v");

        return res.status(200).json({
            success: true,
            message: "Successfully fetch user document",
            documents,
        })

    }catch(error){
        console.log("Error while getting user document",error);
        return res.status(500).json({
            success: false,
            message:"Error while fetching User documents",
            error: error.message
        });
    }
}

// Documents chat history
exports.getDocumentChatHistory = async(req,res) => {
    try{
        const {documentId} = req.params;
        const userId = req.user.id;

        const document = await Document.findOne({_id: documentId, userId});

        if(!document){
            return res.status(400).json({
                success: false,
                message:"Document not found"
            })
        }

        const messages = await ChatMessages.find({documentId,userId})
                        .sort({createdAt:1})
                        .select("-__v");
        
        return res.status(200).json({
            success: true,
            message: "Successfully get all chat History",
            document,
            messages
        })

    }catch(error){
        console.log("Error in getting chathistory of document: ",error);
        return res.status(500).json({
            success: false,
            message:"Error in getting chathistory of document",
            error: error.message
        })
    }
}

// Delete Document
exports.deleteDocument = async(req, res) => {
    try{
        const {documentId} = req.params;
        const userId = req.user.id;
        console.log("DocumentId:",documentId);
        if(!mongoose.Types.ObjectId.isValid(documentId)){
            return res.status(400).json({
                success: false,
                message: "Invalid document ID"
            });
        }

        // delete the document
        const document = await Document.findOneAndDelete({_id:documentId,userId});
        if(!document){
            return res.status(400).json({
                success: false,
                message:"Document not found"
            })
        }

        // Now delete all document chunk, chatHistory, and from user document array
        await Promise.all([
            DocumentChunk.deleteMany({documentId}),
            ChatMessages.deleteMany({documentId}),
            User.findByIdAndUpdate(userId, {$pull: {documents: documentId}})
        ]);

        if (document.filePublicId) {
            await deletePdfFromCloud(document.filePublicId).catch((err) => {
                console.log("Cloudinary deletion failed:", err);
            });
        }

        return res.status(200).json({
            success: true,
            message:"Successfully Deleted the document"
        })

    }catch(error){
        console.log("Error during deleting document: ",error);
        return res.status(500).json({
            success: false,
            message:`Error during deleting document`,
            error: error.message
        })
    }
}
