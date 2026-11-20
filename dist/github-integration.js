"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.githubIntegration = void 0;
const execa_1 = require("execa");
const chalk_1 = __importDefault(require("chalk"));
async function githubIntegration(projectPath, options) {
    const repoName = options.projectName;
    const visibility = options.visibility || "public";
    // Check if gh is authenticated
    try {
        await (0, execa_1.execa)("gh", ["auth", "status"], { cwd: projectPath });
    }
    catch {
        throw new Error("GitHub CLI not authenticated. Run 'gh auth login' first.");
    }
    // Create repository
    console.log(chalk_1.default.cyan(`Creating GitHub repository: ${repoName} (${visibility})...`));
    await (0, execa_1.execa)("gh", ["repo", "create", repoName, `--${visibility}`, "--clone=false"], {
        cwd: projectPath,
    });
    // Initialize git if not already
    try {
        await (0, execa_1.execa)("git", ["rev-parse", "--git-dir"], { cwd: projectPath });
    }
    catch {
        await (0, execa_1.execa)("git", ["init"], { cwd: projectPath });
        await (0, execa_1.execa)("git", ["branch", "-M", "main"], { cwd: projectPath });
    }
    // Add remote
    const remoteUrl = `https://github.com/${await getGitHubUsername()}/${repoName}.git`;
    try {
        await (0, execa_1.execa)("git", ["remote", "add", "origin", remoteUrl], { cwd: projectPath });
    }
    catch {
        await (0, execa_1.execa)("git", ["remote", "set-url", "origin", remoteUrl], { cwd: projectPath });
    }
    // Stage and commit
    await (0, execa_1.execa)("git", ["add", "."], { cwd: projectPath });
    await (0, execa_1.execa)("git", ["commit", "-m", "feat: initial scaffold from Hackathon Launchpad"], {
        cwd: projectPath,
    });
    // Push
    console.log(chalk_1.default.cyan("Pushing to GitHub..."));
    await (0, execa_1.execa)("git", ["push", "-u", "origin", "main"], { cwd: projectPath });
    // Enable Actions
    console.log(chalk_1.default.cyan("Enabling GitHub Actions..."));
    await (0, execa_1.execa)("gh", ["api", "-X PUT", `/repos/{owner}/${repoName}/actions/permissions`, "-f", "enabled=true"], {
        cwd: projectPath,
    });
    // Set default workflow permissions to read-only (least privilege)
    await (0, execa_1.execa)("gh", ["api", "-X PUT", `/repos/{owner}/${repoName}/actions/permissions/workflow`, "-f", "default_workflow_permissions=read", "-f", "can_approve_pull_request_reviews=false"], {
        cwd: projectPath,
    });
    // Branch protection (optional, can be added later)
    // await setupBranchProtection(repoName);
}
exports.githubIntegration = githubIntegration;
async function getGitHubUsername() {
    const { stdout } = await (0, execa_1.execa)("gh", ["api", "user", "-q", ".login"]);
    return stdout.trim();
}
//# sourceMappingURL=github-integration.js.map