import { execa } from "execa";
import chalk from "chalk";
export async function githubIntegration(projectPath, options) {
    const repoName = options.projectName;
    const visibility = options.visibility || "public";
    // Check if gh is authenticated
    try {
        await execa("gh", ["auth", "status"], { cwd: projectPath });
    }
    catch {
        throw new Error("GitHub CLI not authenticated. Run 'gh auth login' first.");
    }
    // Create repository
    console.log(chalk.cyan(`Creating GitHub repository: ${repoName} (${visibility})...`));
    await execa("gh", ["repo", "create", repoName, `--${visibility}`, "--clone=false"], {
        cwd: projectPath,
    });
    // Initialize git if not already
    try {
        await execa("git", ["rev-parse", "--git-dir"], { cwd: projectPath });
    }
    catch {
        await execa("git", ["init"], { cwd: projectPath });
        await execa("git", ["branch", "-M", "main"], { cwd: projectPath });
    }
    // Add remote
    const remoteUrl = `https://github.com/${await getGitHubUsername()}/${repoName}.git`;
    try {
        await execa("git", ["remote", "add", "origin", remoteUrl], { cwd: projectPath });
    }
    catch {
        await execa("git", ["remote", "set-url", "origin", remoteUrl], { cwd: projectPath });
    }
    // Stage and commit
    await execa("git", ["add", "."], { cwd: projectPath });
    await execa("git", ["commit", "-m", "feat: initial scaffold from Hackathon Launchpad"], {
        cwd: projectPath,
    });
    // Push
    console.log(chalk.cyan("Pushing to GitHub..."));
    await execa("git", ["push", "-u", "origin", "main"], { cwd: projectPath });
    // Enable Actions
    console.log(chalk.cyan("Enabling GitHub Actions..."));
    await execa("gh", ["api", "-X PUT", `/repos/{owner}/${repoName}/actions/permissions`, "-f", "enabled=true"], {
        cwd: projectPath,
    });
    // Set default workflow permissions to read-only (least privilege)
    await execa("gh", ["api", "-X PUT", `/repos/{owner}/${repoName}/actions/permissions/workflow`, "-f", "default_workflow_permissions=read", "-f", "can_approve_pull_request_reviews=false"], {
        cwd: projectPath,
    });
    // Branch protection (optional, can be added later)
    // await setupBranchProtection(repoName);
}
async function getGitHubUsername() {
    const result = await execa("gh", ["api", "user", "-q", ".login"]);
    return (result.stdout ?? "").trim();
}
//# sourceMappingURL=github-integration.js.map