"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmGeneration = void 0;
const inquirer_1 = __importDefault(require("inquirer"));
const chalk_1 = __importDefault(require("chalk"));
async function confirmGeneration(preview) {
    console.log(chalk_1.default.bold("\n⚠️  FINAL CONFIRMATION"));
    console.log(chalk_1.default.gray("─".repeat(50)));
    console.log(chalk_1.default.white("This will:"));
    console.log(chalk_1.default.gray("  • Write all files shown above to disk"));
    if (preview.externalCalls.length > 0) {
        console.log(chalk_1.default.gray("  • Make these external calls:"));
        preview.externalCalls.forEach((call) => console.log(chalk_1.default.gray(`    → ${call}`)));
    }
    if (preview.permissions.length > 0) {
        console.log(chalk_1.default.gray("  • Request these GitHub permissions:"));
        preview.permissions.forEach((perm) => console.log(chalk_1.default.gray(`    → ${perm}`)));
    }
    console.log(chalk_1.default.gray("─".repeat(50)));
    const { confirm } = await inquirer_1.default.prompt([
        {
            type: "confirm",
            name: "confirm",
            message: "Proceed with generation?",
            default: false,
        },
    ]);
    return confirm;
}
exports.confirmGeneration = confirmGeneration;
//# sourceMappingURL=confirm.js.map