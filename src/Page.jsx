import { Render } from "@measured/puck";
import conf from "./Editor";

// Load data from localStorage or use empty data
const loadData = () => {
    try {
        const saved = localStorage.getItem("puck-data");
        if (saved) {
            return JSON.parse(saved);
        }
    } catch (e) {
        console.error("Error loading data:", e);
    }
    return { content: [] };
};

export function Page() {
    const data = loadData();
    return <Render config={conf} data={data} />;
}