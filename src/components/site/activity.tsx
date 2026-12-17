import { fetchGithubContributions, type Contributions } from "@/lib/heatmap";
import claude from "@/content/claude-activity.json";
import ActivityClient from "./activity-client";

export default async function Activity() {
    const github = await fetchGithubContributions("paolojn");
    // Claude Code numbers come from scripts/claude-activity.py (per-day prompt counts).
    return <ActivityClient github={github} claude={claude as Contributions} />;
}
