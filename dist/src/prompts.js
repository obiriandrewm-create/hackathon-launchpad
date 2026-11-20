import { z } from "zod";
import inquirer from "inquirer";
export const FrameworkSchema = z.enum(["react-vite-ts"]);
export const DeployTargetSchema = z.enum(["vercel"]);
export const VisibilitySchema = z.enum(["public", "private"]);
export const AnalyticsSchema = z.enum(["plausible", "ga", "none"]);
export const CreateOptionsSchema = z.object({
    projectName: z.string().min(1).max(214).regex(/^[a-z0-9-]+$/),
    framework: FrameworkSchema.default("react-vite-ts"),
    deployTarget: DeployTargetSchema.default("vercel"),
    visibility: VisibilitySchema.optional(),
    track: z.string().optional(),
    analytics: AnalyticsSchema.default("none"),
    github: z.boolean().default(false),
    deploy: z.boolean().default(false),
    dryRun: z.boolean().default(false),
    yes: z.boolean().default(false),
    template: z.string().optional(),
});
const FRAMEWORK_CHOICES = [
    { name: "React + Vite + TypeScript (recommended)", value: "react-vite-ts", description: "Fast, typed, modern" },
];
const DEPLOY_CHOICES = [
    { name: "Vercel", value: "vercel", description: "Zero-config, edge network" },
];
const VISIBILITY_CHOICES = [
    { name: "Public (required for most hackathons)", value: "public" },
    { name: "Private", value: "private" },
];
const ANALYTICS_CHOICES = [
    { name: "None (default)", value: "none" },
    { name: "Plausible", value: "plausible", description: "Privacy-friendly, lightweight" },
    { name: "Google Analytics", value: "ga", description: "Full-featured, requires GA4 property" },
];
export async function validateOptions(projectName, options = {}) {
    // Collect missing options via prompts
    const answers = { ...options };
    if (!projectName) {
        const { name } = await inquirer.prompt([
            {
                type: "input",
                name: "name",
                message: "Project name (kebab-case, will be repo name):",
                validate: (input) => /^[a-z0-9-]+$/.test(input) || "Use kebab-case (lowercase, numbers, hyphens only)",
            },
        ]);
        answers.projectName = name;
    }
    else {
        answers.projectName = projectName;
    }
    if (!options.framework) {
        const { framework } = await inquirer.prompt([
            {
                type: "list",
                name: "framework",
                message: "Framework:",
                choices: FRAMEWORK_CHOICES,
                default: "react-vite-ts",
            },
        ]);
        answers.framework = framework;
    }
    if (!options.deployTarget) {
        const { deployTarget } = await inquirer.prompt([
            {
                type: "list",
                name: "deployTarget",
                message: "Deploy target:",
                choices: DEPLOY_CHOICES,
                default: "vercel",
            },
        ]);
        answers.deployTarget = deployTarget;
    }
    if (options.github && !options.visibility) {
        const { visibility } = await inquirer.prompt([
            {
                type: "list",
                name: "visibility",
                message: "GitHub repository visibility:",
                choices: VISIBILITY_CHOICES,
                default: "public",
            },
        ]);
        answers.visibility = visibility;
    }
    if (!options.track) {
        const { track } = await inquirer.prompt([
            {
                type: "input",
                name: "track",
                message: "Hackathon track (optional, for judging criteria):",
                default: "",
            },
        ]);
        if (track)
            answers.track = track;
    }
    if (!options.analytics && !options.deploy && options.github) {
        const { analytics } = await inquirer.prompt([
            {
                type: "list",
                name: "analytics",
                message: "Analytics provider (optional):",
                choices: ANALYTICS_CHOICES,
                default: "none",
            },
        ]);
        if (analytics !== "none")
            answers.analytics = analytics;
    }
    // Validate with Zod
    const result = CreateOptionsSchema.safeParse(answers);
    if (!result.success) {
        const errors = result.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("\n");
        throw new Error(`Invalid options:\n${errors}`);
    }
    return result.data;
}
//# sourceMappingURL=prompts.js.map