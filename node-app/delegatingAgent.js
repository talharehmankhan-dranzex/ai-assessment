export async function delegatingAgent(state) {
    const input = state?.input || state;

    let query = input;
    if (typeof query !== "string") {
        console.warn("⚠️ Received non-string input, normalizing...");
        query = JSON.stringify(input);
    }

    console.log("🧠 Delegating Agent received:", query);

    if (query.toLowerCase().includes("chart")) {
        console.log("📊 Routing to chartTool...");
        return { next: "chartTool", input: query };
    }

    console.log("🔍 Routing to ragAgent...");
    // ✅ Send the cleaned query string to RAG agent
    return { next: "ragAgent", input: query };
}
