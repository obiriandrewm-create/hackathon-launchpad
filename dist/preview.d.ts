import { type CreateOptions } from "./prompts.js";
export interface PreviewResult {
    summary: string;
    fileTree: string;
    externalCalls: string[];
    permissions: string[];
}
export declare function previewProject(options: CreateOptions, templatesDir: string): Promise<PreviewResult>;
//# sourceMappingURL=preview.d.ts.map