import { StateGraph, Annotation } from "@langchain/langgraph";
import { delegatingAgent } from "./delegatingAgent.js";
import { ragAgent } from "./ragAgent.js";
import { chartTool } from "./chartTool.js";

async function main() {
    console.log("\n🧭 Building LangGraph agent hierarchy...");

    // 🧩 Define graph state schema
    const GraphState = Annotation.Root({
        input: Annotation("string"),
        result: Annotation("any"),
    });

    const graph = new StateGraph(GraphState);

    // 🧠 Delegator node
    graph.addNode("delegator", async (state) => {
        let query = state.input;
        if (typeof query !== "string") {
            console.warn("⚠️ Received non-string input, normalizing...");
            query = JSON.stringify(query);
        }

        console.log(`🧠 Delegating Agent received: ${query}`);

        // Basic routing logic
        if (query.toLowerCase().includes("chart")) {
            console.log("📊 Routing to chartTool...");
            return { route: "chartTool" };
        } else {
            console.log("🔍 Routing to ragAgent...");
            return { route: "ragAgent" };
        }
    });

    // 🔍 RAG agent
    graph.addNode("ragAgent", async (state) => {
        const res = await ragAgent(state.input);
        return { result: res };
    });

    // 📊 Chart generator
    graph.addNode("chartTool", async (state) => {
        const res = await chartTool({ title: state.input || "Chart" });
        return { result: res };
    });

    // ✅ Entry point
    graph.setEntryPoint("delegator");

    // 👇 Conditional routing logic — ensures a valid next step
    graph.addConditionalEdges("delegator", (state, output) => {
        const next = output?.route;
        if (next === "chartTool" || next === "ragAgent") {
            return next;
        }
        console.warn(`⚠️ Unknown route '${next}', defaulting to ragAgent`);
        return "ragAgent";
    });

    console.log("✅ LangGraph setup complete!");

    const compiled = graph.compile();

    // 💬 Test a query
    const userQuery = "What is AI?";
    console.log(`\n💬 Running graph with query: "${userQuery}"`);

    const result = await compiled.invoke({ input: userQuery });

    console.log("\n🧩 Final Result:");
    console.dir(result, { depth: null });
}

main().catch((err) => {
    console.error("❌ Graph execution failed:", err);
});
