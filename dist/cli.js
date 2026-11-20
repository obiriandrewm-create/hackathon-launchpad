"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createHackathon = void 0;
const path_1 = __importDefault(require("path"));
const url_1 = require("url");
const chalk_1 = __importDefault(require("chalk"));
const ora_1 = __importDefault(require("ora"));
const template_engine_js_1 = require("./template-engine.js");
const github_integration_js_1 = require("./github-integration.js");
const preview_js_1 = require("./preview.js");
const confirm_js_1 = require("./confirm.js");
const prompts_js_1 = require("./prompts.js");
const __dirname = path_1.default.dirname((0, url_1.fileURLToPath)(import.meta.url));
const TEMPLATES_DIR = path_1.default.resolve(__dirname, "../../templates");
async function createHackathon(projectName, options = {}) {
    const spinner = (0, ora_1.default)("Initializing Hackathon Launchpad...").start();
    try {
        // Validate and normalize options
        const validatedOptions = await (0, prompts_js_1.validateOptions)(projectName, options);
        spinner.succeed("Options validated");
        // Show preview
        const preview = await (0, preview_js_1.previewProject)(validatedOptions, TEMPLATES_DIR);
        console.log("\n" + preview.summary);
        if (validatedOptions.dryRun) {
            console.log(chalk_1.default.cyan("\n🔍  Dry run complete — no files written, no network calls made."));
            return;
        }
        // Confirm before writing
        if (!validatedOptions.yes) {
            const confirmed = await (0, confirm_js_1.confirmGeneration)(preview);
            if (!confirmed) {
                console.log(chalk_1.default.yellow("\n⏸  Cancelled by user."));
                return;
            }
        }
        // Generate project
        spinner.text = "Generating project...";
        spinner.start();
        const result = await (0, template_engine_js_1.generateProject)(validatedOptions, TEMPLATES_DIR);
        spinner.succeed(`Project generated at ${chalk_1.default.cyan(result.projectPath)}`);
        // GitHub integration (opt-in)
        if (validatedOptions.github) {
            spinner.text = "Setting up GitHub repository...";
            spinner.start();
            await (0, github_integration_js_1.githubIntegration)(result.projectPath, validatedOptions);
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
        console.log(chalk_1.default.green("\n✨  Hackathon project ready!"));
        console.log(chalk_1.default.gray("─".repeat(50)));
        console.log(chalk_1.default.bold("Next steps:"));
        console.log(`  cd ${path_1.default.basename(result.projectPath)}`);
        console.log("  npm install");
        console.log("  npm run dev          # Start development server");
        console.log("  npm run demo         # Presentation mode");
        console.log("  npm run build        # Production build");
        console.log("  npm run test         # Run tests");
        if (validatedOptions.github) {
            console.log(chalk_1.default.cyan("\n📦  GitHub repo created — check Actions tab for CI status"));
        }
        if (validatedOptions.deploy) {
            console.log(chalk_1.default.cyan("\n🚀  Deploy config scaffolded — push to trigger deployment"));
        }
    }
    catch (error) {
        spinner.fail("Failed to create hackathon project");
        throw error;
    }
}
exports.createHackathon = createHackathon;
//# sourceMappingURL=cli.js.map