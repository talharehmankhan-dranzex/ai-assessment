export async function chartTool(inputData) {
    console.log("📊 Chart.js Tool called with input:", inputData);

    return {
        type: "chart",
        config: {
            type: "bar",
            data: {
                labels: ["A", "B", "C"],
                datasets: [{ label: "Example Dataset", data: [10, 20, 30] }],
            },
            options: { responsive: true },
        },
    };
}
