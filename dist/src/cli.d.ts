import { type CreateOptions } from "./prompts.js";
export type CreateHackathonOptions = CreateOptions & {
    projectName?: string;
    yes?: boolean;
    dryRun?: boolean;
    github?: boolean;
    deploy?: boolean;
};
export declare function createHackathon(projectName?: string, options?: Partial<CreateHackathonOptions>): Promise<void>;
//# sourceMappingURL=cli.d.ts.map