const {GoogleGenAI} = require("@google/genai");
const GENERATION_MODELS = [
    // "gemini-3.8-flash",
    // "gemini-3.7-flash",
    // "gemini-3.5-flash-lite",
    // "gemini-3.5-flash",
    // "gemini-3.1-flash-lite"
    "gemini-3.5-flash-lite",
    "gemini-4-hydrogen",
    "gemini-3.6-flash",
    "gemini-3.1-flash-lite",
    "gemini-3.8-flash"
];
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

require("dotenv").config();
const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API_KEY});

function isTransientError(err){
    const status = err?.status || err?.code;
    const msg = err?.message || "";
    return status === 503 || 
    status === 429 || msg.includes("503") 
    || msg.includes("UNAVAILABLE") || msg.includes("429");
}

// Generate 768-dimension vector embedding
const generateEmbedding = async(text) => {
    try{
        // api call
        const response = await ai.models.embedContent({
            model: "gemini-embedding-001",
            contents: text,
            config: {
                outputDimensionality: 768
            }
        });

        if(!response){
            throw new Error("Embedding Api Failded");
        }

        const embeddingVector = response.embeddings[0].values;

        if (!embeddingVector || embeddingVector.length !== 768) {
            throw new Error("Invalid embedding dimensions");
        }

        return embeddingVector;
    }catch(err){
        console.log("Server Error in Embedding text", err);
    }
}

// follow-up questions using recent chat 
const followUpQuery = async(chatHistory, question) => {
    try{
        if (!chatHistory || chatHistory.length === 0) return question;
        console.log("Started followUpQuery")
        const historyText = chatHistory
        .map((m) => `${m.role}: ${m.content}`)
        .join("\n");

        const prompt = `Given the conversation history and the user's latest question, 
        rewrite it into a single, standalone search query that contains all necessary 
        context for vector search. Return ONLY the rewritten query text.

        Conversation History:
        ${historyText}

        Follow-up Question: ${question}`;

        // api call
        const response = await ai.models.generateContent({
            model: "gemini-3.8-flash",
            contents: prompt,
            config: {temperature:0.0}
        });

        console.log("Question Generated");

        if(!response){
            console.log("Error while calling Gemini APi in followUp question");
            return;
        }

        return response.text.trim();
    }catch(error){
        console.warn("Error in followUpQuestion:", error.message);
        return question;
    }
}

// New helper for SSE answer with retry+fallback
const generateAnswer = async({ contents, systemInstruction, thinkingLevel="MEDIUM" }) => {
    let lastError;

    for(const model of GENERATION_MODELS){
        for(let attempt = 0; attempt<2; attempt++){
            try{
                
                // only pass thinkinglevel to that model that supports it
                // if (model.startsWith("gemini-3.8") || model.startsWith("gemini-3.7") 
                //     || model.startsWith("gemini-3.5")) {
                //     config.thinkingConfig = { thinkingLevel };
                // }

                const thinkingLevel = model.includes("flash-lite") ? "MINIMAL" : "LOW";

                return await ai.models.generateContentStream({
                    model,
                    contents,
                    config:{
                        systemInstruction,
                        thinkingConfig: {thinkingLevel},
                        httpOptions:{timeout:8000}
                    }
                });
            }catch(err){
                lastError = err;
                if(!isTransientError(err)) throw err;

                // const backoffMs = 1000 * Math.pow(2, attempt); // 1s, 2s, 4s
                // console.warn(`Model ${model} busy (attempt ${attempt + 1}/3). Retrying in ${backoffMs}ms...`);
                // await sleep(backoffMs);

                console.warn(`Model ${model} busy (attempt ${attempt + 1}/2). Failing over quickly...`);
                await sleep(500);
            }
        }
    }

    throw lastError;
}


module.exports = {generateEmbedding,followUpQuery,generateAnswer,ai};