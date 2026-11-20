"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.previewProject = void 0;
const path_1 = __importDefault(require("path"));
const url_1 = require("url");
const __dirname = path_1.default.dirname((0, url_1.fileURLToPath)(import.meta.url));
const TEMPLATES_DIR = path_1.default.resolve(__dirname, "../../templates");
async function previewProject(options, templatesDir) {
    const blocks = getTemplateBlocks(options);
    const files = new Set();
    for (const block of blocks) {
        const blockFiles = getBlockFiles(block, options);
        blockFiles.forEach((f) => files.add(f));
    }
    // Add base files
    files.add("package.json");
    files.add("README.md");
    files.add(".gitignore");
    files.add("tsconfig.json");
    files.add("vite.config.ts");
    files.add("index.html");
    const fileTree = buildFileTree(Array.from(files).sort());
    const externalCalls = getExternalCalls(options);
    const permissions = getPermissions(options);
    const summary = `
${"═".repeat(60)}
${"📋  HACKATHON LAUNCHPAD — GENERATION PREVIEW"}
${"═".repeat(60)}

${"📦  Project:"} ${options.projectName}
${"🔧  Framework:"} ${options.framework}
${"🚀  Deploy:"} ${options.deployTarget}${options.deploy ? " (will scaffold)" : " (config only)"}
${"📁  GitHub:"} ${options.github ? `${options.visibility || "prompt"} (will create repo + push)` : "skipped"}
${"📊  Analytics:"} ${options.analytics}
${"🏷️  Track:"} ${options.track || "none"}

${"📄  Files to generate:"} ${files.size}
${"🔗  External calls:"} ${externalCalls.length > 0 ? externalCalls.join(", ") : "none"}
${"🔐  Permissions needed:"} ${permissions.length > 0 ? permissions.join(", ") : "none"}

${"─".repeat(60)}
${fileTree}
${"═".repeat(60)}
`;
    return { summary, fileTree, externalCalls, permissions };
}
exports.previewProject = previewProject;
function getTemplateBlocks(options) {
    const required = ["ci", "demo-page", "github-flow"];
    const optional = [];
    if (options.deploy)
        optional.push("deploy-vercel");
    if (options.analytics && options.analytics !== "none")
        optional.push(`analytics-${options.analytics}`);
    if (options.track)
        optional.push("judging-checklist");
    optional.push("retrospective");
    return [...required, ...optional];
}
function getBlockFiles(blockName, options) {
    const files = {
        "ci": [".github/workflows/ci.yml"],
        "demo-page": [
            "src/components/DemoPage.tsx",
            "src/components/ProblemStatement.tsx",
            "src/components/StackShowcase.tsx",
            "src/components/TeamSection.tsx",
            "src/components/JudgingChecklist.tsx",
            "src/components/MediaPlaceholders.tsx",
            "src/components/PresentationMode.tsx",
            "src/styles/tokens.css",
            "src/styles/globals.css",
            "src/hooks/usePresentation.ts",
        ],
        "github-flow": [".github/workflows/ci.yml", ".github/dependabot.yml"],
        "deploy-vercel": ["vercel.json", ".github/workflows/deploy.yml"],
        "analytics-plausible": ["src/components/Analytics.tsx"],
        "analytics-ga": ["src/components/Analytics.tsx"],
        "judging-checklist": ["JUDGING_CHECKLIST.md"],
        "retrospective": ["RETROSPECTIVE.md"],
    };
    return files[blockName] || [];
}
function buildFileTree(files) {
    const tree = {};
    for (const file of files) {
        const parts = file.split("/");
        let node = tree;
        for (let i = 0; i < parts.length; i++) {
            const part = parts[i];
            if (i === parts.length - 1) {
                node[part] = null;
            }
            else {
                node[part] = node[part] || {};
                node = node[part];
            }
        }
    }
    return renderTree(tree, "");
}
function renderTree(node, prefix) {
    const entries = Object.entries(node);
    let output = "";
    for (let i = 0; i < entries.length; i++) {
        const [name, children] = entries[i];
        const isLast = i === entries.length - 1;
        const connector = isLast ? "└── " : "├── ";
        const childPrefix = prefix + (isLast ? "    " : "│   ");
        if (children === null) {
            output += `${prefix}${connector}${name}\n`;
        }
        else {
            output += `${prefix}${connector}${name}/\n`;
            output += renderTree(children, childPrefix);
        }
    }
    return output;
}
function getExternalCalls(options) {
    const calls = [];
    if (options.github)
        calls.push("gh repo create", "git push", "gh api (Actions enable)");
    if (options.deploy && options.deployTarget === "vercel")
        calls.push("vercel CLI (via GitHub Actions)");
    if (options.analytics === "plausible")
        calls.push("Plausible API (if configured)");
    if (options.analytics === "ga")
        calls.push("Google Analytics API (if configured)");
    return calls;
}
function getPermissions(options) {
    const perms = [];
    if (options.github)
        perms.push("repo", "workflow");
    return perms;
}
//# sourceMappingURL=preview.js.map