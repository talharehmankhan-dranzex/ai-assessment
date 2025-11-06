import weaviate from "weaviate-ts-client";
import dotenv from "dotenv";

dotenv.config();

const client = weaviate.client({
    scheme: "http",
    host: "localhost:8080",
});

async function checkData() {
    try {
        const result = await client.graphql
            .get()
            .withClassName("QAEntry")
            .withFields("question answer")
            .withLimit(5)
            .do();

        console.log("✅ Weaviate QAEntry data:\n");
        console.dir(result, { depth: null });
    } catch (err) {
        console.error("❌ Error fetching data:", err);
    }
}

checkData();
