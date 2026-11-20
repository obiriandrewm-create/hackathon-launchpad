"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateOptions = exports.CreateOptionsSchema = exports.AnalyticsSchema = exports.VisibilitySchema = exports.DeployTargetSchema = exports.FrameworkSchema = void 0;
const zod_1 = require("zod");
const inquirer_1 = __importDefault(require("inquirer"));
exports.FrameworkSchema = zod_1.z.enum(["react-vite-ts"]);
exports.DeployTargetSchema = zod_1.z.enum(["vercel"]);
exports.VisibilitySchema = zod_1.z.enum(["public", "private"]);
exports.AnalyticsSchema = zod_1.z.enum(["plausible", "ga", "none"]);
exports.CreateOptionsSchema = zod_1.z.object({
    projectName: zod_1.z.string().min(1).max(214).regex(/^[a-z0-9-]+$/),
    framework: exports.FrameworkSchema.default("react-vite-ts"),
    deployTarget: exports.DeployTargetSchema.default("vercel"),
    visibility: exports.VisibilitySchema.optional(),
    track: zod_1.z.string().optional(),
    analytics: exports.AnalyticsSchema.default("none"),
    github: zod_1.z.boolean().default(false),
    deploy: zod_1.z.boolean().default(false),
    dryRun: zod_1.z.boolean().default(false),
    yes: zod_1.z.boolean().default(false),
    template: zod_1.z.string().optional(),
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
async function validateOptions(projectName, options = {}) {
    // Collect missing options via prompts
    const answers = { ...options };
    if (!projectName) {
        const { name } = await inquirer_1.default.prompt([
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
        const { framework } = await inquirer_1.default.prompt([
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
        const { deployTarget } = await inquirer_1.default.prompt([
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
        const { visibility } = await inquirer_1.default.prompt([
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
        const { track } = await inquirer_1.default.prompt([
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
        const { analytics } = await inquirer_1.default.prompt([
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
    const result = exports.CreateOptionsSchema.safeParse(answers);
    if (!result.success) {
        const errors = result.error.errors.map((e) => `${e.path.join(".")}: ${e.message}`).join("\n");
        throw new Error(`Invalid options:\n${errors}`);
    }
    return result.data;
}
exports.validateOptions = validateOptions;
//# sourceMappingURL=prompts.js.map