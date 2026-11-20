import { Command } from "commander";
import { createHackathon } from "../src/cli.js";
const program = new Command();
program
    .name("create-hackathon")
    .description("Hackathon Launchpad — scaffold a hackathon-ready project in minutes")
    .version("0.0.0-dev")
    .argument("[project-name]", "Project name (optional, will prompt if omitted)")
    .option("-y, --yes", "Skip all prompts and use defaults", false)
    .option("--dry-run", "Preview file tree and actions without writing", false)
    .option("--github", "Create GitHub repo and push (opt-in)", false)
    .option("--deploy", "Scaffold deploy config (opt-in)", false)
    .option("--framework <name>", "Framework adapter (react-vite-ts)", "react-vite-ts")
    .option("--deploy-target <target>", "Deploy target (vercel)", "vercel")
    .option("--visibility <public|private>", "GitHub repo visibility (prompts if not set)")
    .option("--track <name>", "Hackathon track for judging criteria")
    .option("--analytics <plausible|ga|none>", "Analytics provider", "none")
    .option("--no-analytics", "Disable analytics (default)")
    .option("--template <path>", "Custom template path (local only, no network)")
    .action(async (projectName, options) => {
    try {
        await createHackathon(projectName, options);
    }
    catch (error) {
        console.error("❌  Error:", error instanceof Error ? error.message : String(error));
        process.exit(1);
    }
});
program.parse();
//# sourceMappingURL=create-hackathon.js.map