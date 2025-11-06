import weaviate from "weaviate-ts-client";

const client = weaviate.client({
    scheme: "http",
    host: "localhost:8080",
});

async function checkSchema() {
    try {
        const schema = await client.schema.getter().do();
        console.log("Schema:", JSON.stringify(schema, null, 2));
    } catch (err) {
        console.error("Error fetching collections/schema:", err);
    }
}

await checkSchema();
