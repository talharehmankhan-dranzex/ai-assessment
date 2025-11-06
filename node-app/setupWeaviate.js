import weaviate from "weaviate-ts-client";
import dotenv from "dotenv";
dotenv.config();

const client = weaviate.client({
    scheme: "http",
    host: "localhost:8080",
});

const className = "QAEntry";

async function waitForWeaviateReady({ retries = 180, intervalMs = 2000 } = {}) {
    const liveUrl = "http://localhost:8080/v1/.well-known/live";
    const readyUrl = "http://localhost:8080/v1/.well-known/ready";

    // Wait for liveness first
    for (let i = 0; i < retries; i++) {
        try {
            const res = await fetch(liveUrl);
            if (res.ok) break;
        } catch (_) { }
        await new Promise((r) => setTimeout(r, intervalMs));
    }

    // Then wait for readiness
    for (let i = 0; i < retries; i++) {
        try {
            const res = await fetch(readyUrl);
            if (res.ok) return true;
        } catch (_) { }
        await new Promise((r) => setTimeout(r, intervalMs));
    }
    throw new Error("Weaviate did not become ready in time");
}

async function run() {
    console.log("⏳ Waiting for Weaviate to be ready ...");
    await waitForWeaviateReady();
    console.log("🧱 Creating schema ...");

    try {
        await client.schema.classDeleter().withClassName(className).do().catch(() => { });

        await client.schema.classCreator().withClass({
            class: className,
            description: "A simple Q&A entry class for semantic search",
            vectorizer: "none",
            properties: [
                { name: "question", dataType: ["text"] },
                { name: "answer", dataType: ["text"] },
            ],
        }).do();

        console.log("✅ Schema created");
        console.log("📦 Inserting objects ...");

        const sampleData = [
            { question: "What is AI?", answer: "Artificial intelligence is the simulation of human intelligence by machines." },
            { question: "What is computer vision?", answer: "A field of AI focused on interpreting visual data." },
        ];

        for (const item of sampleData) {
            await client.data.creator().withClassName(className).withProperties(item).do();
        }

        console.log("✅ Data inserted successfully");
    } catch (err) {
        console.error("❌ Error:", err);
    }
}

run();
