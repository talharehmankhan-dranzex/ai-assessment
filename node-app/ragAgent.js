import weaviate from "weaviate-ts-client";
import dotenv from "dotenv";

dotenv.config();

const client = weaviate.client({
    scheme: "http",
    host: "localhost:8080",
});

export async function ragAgent(query) {
    try {
        console.log(`🔍 RAG Agent: Searching for "${query}"`);

        const result = await client.graphql
            .get()
            .withClassName("QAEntry")
            .withBm25({ query })
            .withFields("question answer")
            .withLimit(2)
            .do();

        const entries = result?.data?.Get?.QAEntry || [];
        if (entries.length === 0) {
            return { answer: "No relevant entries found.", references: ["none"] };
        }

        const best = entries[0];
        return {
            answer: best.answer,
            references: entries.map((e) => e.question),
        };
    } catch (err) {
        console.error("❌ RAG Agent error:", err.message);
        return { answer: "Error during retrieval.", references: [] };
    }
}
