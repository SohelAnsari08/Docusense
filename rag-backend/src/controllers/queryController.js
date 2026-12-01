const mongoose = require("mongoose");
const Document = require("../models/Document");
const DocumentChunk = require("../models/DocumentChunk");
const ChatMessages = require("../models/ChatMessages");
const {generateEmbedding,followUpQuery,generateAnswer,ai} = require("../services/geminiService");

// extraction pipeline
exports.askQuestion = async(req,res) => {
    const {documentId,question} = req.body;
    const userId = req.user.id;

    if(!documentId || !question){
        return res.status(400).json({
            success: false,
            message: "Both DocumentId and questions are required"
        });
    }

    if(!mongoose.Types.ObjectId.isValid(documentId)){
        return res.status(400).json({
            success: false,
            message: "Invalid document ID"
        });
    }

    try{
        console.log("started");
        // authorizatio does document belong to user or document exist
        const [document,recentMessagesDesc] = await Promise.all([
            Document.findOne({_id:documentId,userId}),
            ChatMessages.find({documentId,userId}).sort({createdAt:-1}).limit(4)
        ])

        if(!document){
            return res.status(404).json({
                success: false,
                message: "Document not found or unauthorized access"
            });
        }

        // fetch last four messages to support contextual follow ups
        const recentMessages = recentMessagesDesc.reverse();
        console.log("RecentMessage")
        const standaloneQuery = await followUpQuery(recentMessages,question);
        console.log("StandAloneQuery:",standaloneQuery);
        const queryVector = await generateEmbedding(standaloneQuery);
        console.log("Query Vectoer generated");
        // Run mongoDB Atlas vector search
        const matchedChunks = await DocumentChunk.aggregate([
        {
            $vectorSearch: {
            index: "vector_search_index",
            path: "embedding",
            queryVector: queryVector,
            numCandidates: 60,
            limit: 7,
            filter: {
                $and: [
                { userId: { $eq: new mongoose.Types.ObjectId(userId) } },
                { documentId: { $eq: new mongoose.Types.ObjectId(documentId) } }
                ]
            }
            }
        },
        {
            $project: {
            _id: 0,
            text: 1,
            pageNumber: 1,
            score: { $meta: "vectorSearchScore" }
            }
        }
        ]);
        //
        console.log("matchedChunks Generated");
        const relatedChunks = matchedChunks.filter( (c) => c.score >= 0.65 );

        // Build Citations and context snippet string
        const citations = relatedChunks.map((c) => ({
            pageNumber: c.pageNumber,
            score: c.score,
            snippet: c.text.slice(0, 120) + "..."
        }));

        const contextText = relatedChunks.length > 0
        ? relatedChunks.map((c) => `[Page ${c.pageNumber}]: ${c.text}`).join("\n\n---\n\n")
        : "No direct relevant text found in the document.";

        // create an entry in chatMessages of user question
        // await ChatMessages.create({
        //     documentId,
        //     userId,
        //     role: "user",
        //     content: question
        // });

        // Setup Server-Sent Events (SSE) headers for real-time streaming
        res.setHeader("Content-Type", "text/event-stream");
        res.setHeader("Cache-Control", "no-cache");
        res.setHeader("Connection", "keep-alive");
        res.setHeader("X-Accel-Buffering", "no");
        res.flushHeaders();

        let clientDisconnected = false;
        req.on("close", () => {
            clientDisconnected = true;
        });

        res.write(`data: ${JSON.stringify({ type: "citations", citations })}\n\n`);

        // prompt for the gemini
        const systemInstruction = `You are a helpful, accurate document assistant.
        Your task is to answer the user's question strictly using ONLY the provided Document Context.

        Rules:
        - Base every claim solely on the provided context snippets. Do not use outside 
        knowledge, extrapolate, or guess.
        - Always cite the exact page number inline like [Page X] whenever you 
        reference a fact.
        - If multiple pages support a point, cite all of them (e.g., [Page 2, Page 5]).
        - If the provided context does not contain enough information to answer 
        the question, respond ONLY with: "The provided document does not contain 
        this information."
        - Format your response clearly using Markdown (bullet points or short paragraphs) 
        for readability.`;

        const userPrompt = `Document Context:
        ${contextText}

        ---

        User Question: ${question}`;

        // Format previous turns for the Gemini SDK
        const contents = [
            ...recentMessages.map((m) => ({
                role: m.role === "user" ? "user" : "model",
                parts: [{ text: m.content }]
            })),
            { 
                role: "user", 
                parts: [{ text: userPrompt }]
            }
        ];

        const streamResult = await generateAnswer({
            contents,
            systemInstruction,
            thinkingLevel: "LOW"
        });

        console.log("Answer generated from GEMINI");

        let completeReply = "";
        for await (const chunk of streamResult) {
            if(clientDisconnected) break;
            const token = chunk.text;
            if (token) {
                completeReply += token;
                res.write(`data: ${JSON.stringify({ type: "token", content: token })}\n\n`);
            }
        }


        if(!clientDisconnected){
            // insert into ChatMessages
            await ChatMessages.insertMany([
                { documentId, userId, role: "user", content: question },
                { documentId, userId, role: "assistant", content: completeReply, citations }
            ]);

            // update document
            await Document.findByIdAndUpdate(documentId, { updatedAt: new Date() });
        }

        
        // Signal end of SSE stream
        if(!clientDisconnected){
            res.write("data: [DONE]\n\n");
            res.end();
        }

    }catch(error){
        console.log("Retrieval Pipeline Error",error.message);

        const isBusy = error?.status === 503 || 
        error?.message?.includes("503") || 
        error?.message?.includes("UNAVAILABLE");
        const friendlyMessage = isBusy
        ? "The AI model is experiencing high traffic right now. Please try again in a few seconds."
        : "Something went wrong while generating the answer.";

        if (!res.headersSent) {
            res.status(isBusy ? 503 : 500).json({ success: false, message: friendlyMessage });
        } else {
            res.write(`data: ${JSON.stringify({ type: "error", message: friendlyMessage })}\n\n`);
            res.end();
        }
    }
}


