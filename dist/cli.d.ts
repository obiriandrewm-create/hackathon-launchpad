import { type CreateOptions } from "./prompts.js";
export interface CreateHackathonOptions extends CreateOptions {
    projectName?: string;
    yes?: boolean;
    dryRun?: boolean;
    github?: boolean;
    deploy?: boolean;
}
export declare function createHackathon(projectName?: string, options?: CreateHackathonOptions): Promise<void>;
//# sourceMappingURL=cli.d.ts.map