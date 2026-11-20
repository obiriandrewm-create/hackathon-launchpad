"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateProject = void 0;
const fs_1 = require("fs");
const path_1 = __importDefault(require("path"));
const url_1 = require("url");
const plop_1 = require("plop");
const __dirname = path_1.default.dirname((0, url_1.fileURLToPath)(import.meta.url));
const TEMPLATES_DIR = path_1.default.resolve(__dirname, "../../templates");
async function generateProject(options, templatesDir) {
    const projectPath = path_1.default.resolve(process.cwd(), options.projectName);
    const generatedFiles = [];
    // Ensure project directory exists
    await fs_1.promises.mkdir(projectPath, { recursive: true });
    // Initialize Plop generator
    const generator = await (0, plop_1.createGenerator)({
        destBasePath: projectPath,
        force: true,
    }, templatesDir);
    // Define template blocks based on options
    const blocks = getTemplateBlocks(options);
    // Generate each block
    for (const block of blocks) {
        const files = await generateBlock(generator, block, options, projectPath);
        generatedFiles.push(...files);
    }
    // Write package.json for generated project
    const pkgJson = generatePackageJson(options);
    await fs_1.promises.writeFile(path_1.default.join(projectPath, "package.json"), JSON.stringify(pkgJson, null, 2));
    generatedFiles.push("package.json");
    // Write README.md for generated project
    const readme = generateReadme(options);
    await fs_1.promises.writeFile(path_1.default.join(projectPath, "README.md"), readme);
    generatedFiles.push("README.md");
    // Write .gitignore
    const gitignore = generateGitignore();
    await fs_1.promises.writeFile(path_1.default.join(projectPath, ".gitignore"), gitignore);
    generatedFiles.push(".gitignore");
    return { projectPath, files: generatedFiles };
}
exports.generateProject = generateProject;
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
async function generateBlock(generator, blockName, options, projectPath) {
    const blockPath = path_1.default.join("templates", blockName);
    // Plop will handle the actual generation
    // For now, return the expected files
    return getBlockFiles(blockName, options);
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
            "index.html",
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
function generatePackageJson(options) {
    const base = {
        name: options.projectName,
        version: "0.0.1",
        private: true,
        scripts: {
            dev: "vite",
            build: "tsc && vite build",
            preview: "vite preview",
            test: "vitest run",
            "test:coverage": "vitest run --coverage",
            lint: "eslint . --ext .ts,.tsx",
            format: "prettier --write .",
            demo: "ts-node src/components/PresentationMode.ts",
        },
        dependencies: {
            react: "^18.3.1",
            "react-dom": "^18.3.1",
        },
        devDependencies: {
            "@types/react": "^18.3.1",
            "@types/react-dom": "^18.3.0",
            "@vitejs/plugin-react": "^4.2.1",
            typescript: "^5.4.5",
            vite: "^5.2.11",
            vitest: "^1.6.0",
            "@vitest/coverage-v8": "^1.6.0",
            eslint: "^8.57.0",
            "@typescript-eslint/eslint-plugin": "^7.11.0",
            "@typescript-eslint/parser": "^7.11.0",
            prettier: "^3.2.5",
            "axe-core": "^4.9.1",
        },
    };
    // Add deploy-specific config
    if (options.deployTarget === "vercel") {
        base.devDependencies["@vercel/node"] = "^3.0.0";
    }
    return base;
}
function generateReadme(options) {
    return `# ${options.projectName}

Hackathon project scaffolded with [Hackathon Launchpad](https://github.com/obiriandrewm-create/hackathon-launchpad).

## Quick Start

\`\`\`bash
npm install
npm run dev
\`\`\`

## Demo Mode

\`\`\`bash
npm run demo
\`\`\`

Presentation mode with keyboard navigation, visible focus, and reduced-motion support.

## Scripts

| Command | Description |
|---------|-------------|
| \`npm run dev\` | Start development server |
| \`npm run build\` | Production build |
| \`npm run preview\` | Preview production build |
| \`npm run test\` | Run tests |
| \`npm run lint\` | Lint code |
| \`npm run format\` | Format with Prettier |
| \`npm run demo\` | Presentation mode |

## Project Structure

\`\`\`
src/
├── components/       # React components
├── styles/           # CSS tokens & globals
├── hooks/            # Custom React hooks
└── main.tsx          # App entry
\`\`\`

## Hackathon Features

- ✅ Judging checklist (${options.track || "general"})
- ✅ Retrospective template
- ✅ Presentation mode
- ✅ Accessible, responsive demo page
${options.deploy ? "- ✅ Vercel deploy config" : ""}
${options.analytics && options.analytics !== "none" ? `- ✅ ${options.analytics} analytics` : ""}

## Deploy

${options.deployTarget === "vercel" ? "Configured for Vercel — push to main to deploy." : "Add your preferred deploy target."}

---

Generated with ❤️ by Hackathon Launchpad
`;
}
function generateGitignore() {
    return `# Dependencies
node_modules
.pnp
.pnp.js

# Build
dist
build
*.local

# Environment
.env
.env.local
.env.*.local

# IDE
.vscode/*
!.vscode/extensions.json
.idea
*.swp
*.swo

# OS
.DS_Store
Thumbs.db

# Logs
*.log
npm-debug.log*
yarn-debug.log*
yarn-error.log*
pnpm-debug.log*

# Testing
coverage

# Misc
*.pem
.vercel
`;
}
//# sourceMappingURL=template-engine.js.map