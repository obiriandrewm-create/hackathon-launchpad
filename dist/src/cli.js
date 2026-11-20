import path from "path";
import { fileURLToPath } from "url";
import chalk from "chalk";
import ora from "ora";
import { generateProject } from "./template-engine.js";
import { githubIntegration } from "./github-integration.js";
import { previewProject } from "./preview.js";
import { confirmGeneration } from "./confirm.js";
import { validateOptions } from "./prompts.js";
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const TEMPLATES_DIR = path.resolve(__dirname, "../../templates");
export async function createHackathon(projectName, options = {}) {
    const spinner = ora("Initializing Hackathon Launchpad...").start();
    try {
        // Validate and normalize options
        const validatedOptions = await validateOptions(projectName, options);
        spinner.succeed("Options validated");
        // Show preview
        const preview = await previewProject(validatedOptions);
        console.log("\n" + preview.summary);
        if (validatedOptions.dryRun) {
            console.log(chalk.cyan("\n🔍  Dry run complete — no files written, no network calls made."));
            return;
        }
        // Confirm before writing
        if (!validatedOptions.yes) {
            const confirmed = await confirmGeneration(preview);
            if (!confirmed) {
                console.log(chalk.yellow("\n⏸  Cancelled by user."));
                return;
            }
        }
        // Generate project
        spinner.text = "Generating project...";
        spinner.start();
        const result = await generateProject(validatedOptions, TEMPLATES_DIR);
        spinner.succeed(`Project generated at ${chalk.cyan(result.projectPath)}`);
        // GitHub integration (opt-in)
        if (validatedOptions.github) {
            spinner.text = "Setting up GitHub repository...";
            spinner.start();
            await githubIntegration(result.projectPath, validatedOptions);
            spinner.succeed("GitHub repository created and pushed");
        }
        // Deploy scaffold (opt-in)
        if (validatedOptions.deploy) {
            spinner.text = "Scaffolding deploy configuration...";
            spinner.start();
            // Deploy scaffolding handled in template generation
            spinner.succeed("Deploy configuration scaffolded");
        }
        // Next steps
        console.log(chalk.green("\n✨  Hackathon project ready!"));
        console.log(chalk.gray("─".repeat(50)));
        console.log(chalk.bold("Next steps:"));
        console.log(`  cd ${path.basename(result.projectPath)}`);
        console.log("  npm install");
        console.log("  npm run dev          # Start development server");
        console.log("  npm run demo         # Presentation mode");
        console.log("  npm run build        # Production build");
        console.log("  npm run test         # Run tests");
        if (validatedOptions.github) {
            console.log(chalk.cyan("\n📦  GitHub repo created — check Actions tab for CI status"));
        }
        if (validatedOptions.deploy) {
            console.log(chalk.cyan("\n🚀  Deploy config scaffolded — push to trigger deployment"));
        }
    }
    catch (error) {
        spinner.fail("Failed to create hackathon project");
        throw error;
    }
}
//# sourceMappingURL=cli.js.map