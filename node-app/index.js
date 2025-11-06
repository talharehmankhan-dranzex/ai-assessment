import { delegatingAgent } from "./delegatingAgent.js";

const queries = [
    "What is AI?",
    "Show me a chart of performance",
    "Explain computer vision",
];

for (const q of queries) {
    console.log("\n===============================");
    console.log(`💬 Query: ${q}`);
    const result = await delegatingAgent(q);
    console.log("✅ Response:", result);
}
