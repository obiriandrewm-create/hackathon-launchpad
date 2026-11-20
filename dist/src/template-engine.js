import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
fileURLToPath(import.meta.url);
export async function generateProject(options, templatesDir) {
    const projectPath = path.resolve(process.cwd(), options.projectName);
    const generatedFiles = [];
    // Ensure project directory exists
    await fs.mkdir(projectPath, { recursive: true });
    // Define template blocks based on options
    const blocks = getTemplateBlocks(options);
    // Generate each block (copy template files)
    for (const block of blocks) {
        const files = await copyBlockTemplates(block, options, templatesDir, projectPath);
        generatedFiles.push(...files);
    }
    // Write package.json for generated project
    const pkgJson = generatePackageJson(options);
    await fs.writeFile(path.join(projectPath, "package.json"), JSON.stringify(pkgJson, null, 2));
    generatedFiles.push("package.json");
    // Write README.md for generated project
    const readme = generateReadme(options);
    await fs.writeFile(path.join(projectPath, "README.md"), readme);
    generatedFiles.push("README.md");
    // Write .gitignore
    const gitignore = generateGitignore();
    await fs.writeFile(path.join(projectPath, ".gitignore"), gitignore);
    generatedFiles.push(".gitignore");
    // Write tsconfig.json
    const tsconfig = generateTsconfig();
    await fs.writeFile(path.join(projectPath, "tsconfig.json"), JSON.stringify(tsconfig, null, 2));
    generatedFiles.push("tsconfig.json");
    // Write vite.config.ts
    const viteConfig = generateViteConfig();
    await fs.writeFile(path.join(projectPath, "vite.config.ts"), viteConfig);
    generatedFiles.push("vite.config.ts");
    // Write index.html
    const indexHtml = generateIndexHtml(options);
    await fs.writeFile(path.join(projectPath, "index.html"), indexHtml);
    generatedFiles.push("index.html");
    // Write demo page source files
    await copyDemoPageSources(templatesDir, projectPath);
    generatedFiles.push("src/main.tsx", "src/vite-env.d.ts", "src/components/DemoPage.tsx", "src/components/ProblemStatement.tsx", "src/components/StackShowcase.tsx", "src/components/TeamSection.tsx", "src/components/JudgingChecklist.tsx", "src/components/MediaPlaceholders.tsx", "src/components/PresentationMode.tsx", "src/styles/tokens.css", "src/styles/globals.css", "src/hooks/usePresentation.ts");
    return { projectPath, files: generatedFiles };
}
async function copyBlockTemplates(blockName, _options, templatesDir, projectPath) {
    const blockPath = path.join(templatesDir, blockName);
    try {
        await fs.cp(blockPath, projectPath, { recursive: true });
        return getBlockFiles(blockName);
    }
    catch {
        // Block doesn't exist as a template directory, skip
        return [];
    }
}
function getTemplateBlocks(options) {
    const required = ["ci", "demo-page", "github-flow"];
    const optional = [];
    if (options.deploy)
        optional.push("deploy-vercel");
    if (options.analytics && options.analytics !== "none")
        optional.push("analytics-" + options.analytics);
    if (options.track)
        optional.push("judging-checklist");
    optional.push("retrospective");
    return [...required, ...optional];
}
function getBlockFiles(blockName) {
    const files = {
        "ci": [".github/workflows/ci.yml"],
        "demo-page": [],
        "github-flow": [".github/workflows/ci.yml", ".github/dependabot.yml"],
        "deploy-vercel": ["vercel.json", ".github/workflows/deploy.yml"],
        "analytics-plausible": ["src/components/Analytics.tsx"],
        "analytics-ga": ["src/components/Analytics.tsx"],
        "judging-checklist": ["JUDGING_CHECKLIST.md"],
        "retrospective": ["RETROSPECTIVE.md"],
    };
    return files[blockName] || [];
}
async function copyDemoPageSources(templatesDir, projectPath) {
    const srcDir = path.join(templatesDir, "demo-page", "src");
    const destDir = path.join(projectPath, "src");
    await fs.cp(srcDir, destDir, { recursive: true });
}
function generatePackageJson(options) {
    const devDeps = {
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
    };
    if (options.deployTarget === "vercel") {
        devDeps["@vercel/node"] = "^3.0.0";
    }
    return {
        name: options.projectName,
        version: "0.0.1",
        private: true,
        type: "module",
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
        devDependencies: devDeps,
    };
}
function generateTsconfig() {
    return {
        compilerOptions: {
            target: "ES2020",
            useDefineForClassFields: true,
            lib: ["ES2020", "DOM", "DOM.Iterable"],
            module: "ESNext",
            skipLibCheck: true,
            moduleResolution: "bundler",
            allowImportingTsExtensions: true,
            resolveJsonModule: true,
            isolatedModules: true,
            noEmit: true,
            jsx: "react-jsx",
            strict: true,
            noUnusedLocals: true,
            noUnusedParameters: true,
            noFallthroughCasesInSwitch: true,
            baseUrl: ".",
            paths: {
                "@/*": ["src/*"],
            },
        },
        include: ["src"],
        references: [{ path: "./tsconfig.node.json" }],
    };
}
function generateViteConfig() {
    return "import { defineConfig } from 'vite'\n" +
        "import react from '@vitejs/plugin-react'\n\n" +
        "export default defineConfig({\n" +
        "  plugins: [react()],\n" +
        "  define: {\n" +
        "    'import.meta.env.VITE_PROJECT_NAME': JSON.stringify(process.env.npm_package_name),\n" +
        "  },\n" +
        "})\n";
}
function generateIndexHtml(options) {
    return "<!DOCTYPE html>\n" +
        "<html lang=\"en\">\n" +
        "  <head>\n" +
        "    <meta charset=\"UTF-8\" />\n" +
        "    <link rel=\"icon\" type=\"image/svg+xml\" href=\"/vite.svg\" />\n" +
        "    <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\" />\n" +
        "    <meta name=\"description\" content=\"Hackathon project demo page\" />\n" +
        "    <title>" + options.projectName + "</title>\n" +
        "  </head>\n" +
        "  <body>\n" +
        "    <a href=\"#main\" class=\"skip-link\">Skip to main content</a>\n" +
        "    <div id=\"root\"></div>\n" +
        "    <script type=\"module\" src=\"/src/main.tsx\"></script>\n" +
        "  </body>\n" +
        "</html>\n";
}
function generateReadme(options) {
    return "# " + options.projectName + "\n\n" +
        "Hackathon project scaffolded with [Hackathon Launchpad](https://github.com/obiriandrewm-create/hackathon-launchpad).\n\n" +
        "## Quick Start\n\n" +
        "\`\`\`bash\nnpm install\nnpm run dev\n\`\`\`\n\n" +
        "## Demo Mode\n\n" +
        "\`\`\`bash\nnpm run demo\n\`\`\`\n\n" +
        "Presentation mode with keyboard navigation, visible focus, and reduced-motion support.\n\n" +
        "## Scripts\n\n" +
        "| Command | Description |\n" +
        "|---------|-------------|\n" +
        "| \`npm run dev\` | Start development server |\n" +
        "| \`npm run build\` | Production build |\n" +
        "| \`npm run preview\` | Preview production build |\n" +
        "| \`npm run test\` | Run tests |\n" +
        "| \`npm run lint\` | Lint code |\n" +
        "| \`npm run format\` | Format with Prettier |\n" +
        "| \`npm run demo\` | Presentation mode |\n\n" +
        "## Project Structure\n\n" +
        "\`\`\`\nsrc/\n├── components/       # React components\n├── styles/           # CSS tokens & globals\n├── hooks/            # Custom React hooks\n└── main.tsx          # App entry\n\`\`\`\n\n" +
        "## Hackathon Features\n\n" +
        "- ✅ Judging checklist (" + (options.track || "general") + ")\n" +
        "- ✅ Retrospective template\n" +
        "- ✅ Presentation mode\n" +
        "- ✅ Accessible, responsive demo page\n" +
        (options.deploy ? "- ✅ Vercel deploy config\n" : "") +
        (options.analytics && options.analytics !== "none" ? "- ✅ " + options.analytics + " analytics\n" : "") +
        "\n" +
        "## Deploy\n\n" +
        (options.deployTarget === "vercel" ? "Configured for Vercel — push to main to deploy." : "Add your preferred deploy target.") +
        "\n\n---\n\nGenerated with ❤️ by Hackathon Launchpad\n";
}
function generateGitignore() {
    return "# Dependencies\n" +
        "node_modules\n" +
        ".pnp\n" +
        ".pnp.js\n\n" +
        "# Build\n" +
        "dist\n" +
        "build\n" +
        "*.local\n\n" +
        "# Environment\n" +
        ".env\n" +
        ".env.local\n" +
        ".env.*.local\n\n" +
        "# IDE\n" +
        ".vscode/*\n" +
        "!.vscode/extensions.json\n" +
        ".idea\n" +
        "*.swp\n" +
        "*.swo\n\n" +
        "# OS\n" +
        ".DS_Store\n" +
        "Thumbs.db\n\n" +
        "# Logs\n" +
        "*.log\n" +
        "npm-debug.log*\n" +
        "yarn-debug.log*\n" +
        "yarn-error.log*\n" +
        "pnpm-debug.log*\n\n" +
        "# Testing\n" +
        "coverage\n\n" +
        "# Misc\n" +
        "*.pem\n" +
        ".vercel\n";
}
//# sourceMappingURL=template-engine.js.map