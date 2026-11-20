import inquirer from "inquirer";
import chalk from "chalk";
import { type PreviewResult } from "./preview.js";

export async function confirmGeneration(preview: PreviewResult): Promise<boolean> {
  console.log(chalk.bold("\n⚠️  FINAL CONFIRMATION"));
  console.log(chalk.gray("─".repeat(50)));
  console.log(chalk.white("This will:"));
  console.log(chalk.gray("  • Write all files shown above to disk"));
  if (preview.externalCalls.length > 0) {
    console.log(chalk.gray("  • Make these external calls:"));
    preview.externalCalls.forEach((call) => console.log(chalk.gray(`    → ${call}`)));
  }
  if (preview.permissions.length > 0) {
    console.log(chalk.gray("  • Request these GitHub permissions:"));
    preview.permissions.forEach((perm) => console.log(chalk.gray(`    → ${perm}`)));
  }
  console.log(chalk.gray("─".repeat(50)));

  const { confirm } = await inquirer.prompt([
    {
      type: "confirm",
      name: "confirm",
      message: "Proceed with generation?",
      default: false,
    },
  ]);

  return confirm;
}