import { type CreateOptions } from "./prompts.js";
export interface GeneratedProject {
    projectPath: string;
    files: string[];
}
export declare function generateProject(options: CreateOptions, templatesDir: string): Promise<GeneratedProject>;
//# sourceMappingURL=template-engine.d.ts.map