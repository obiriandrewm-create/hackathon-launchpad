import { z } from "zod";
export declare const FrameworkSchema: z.ZodEnum<["react-vite-ts"]>;
export declare const DeployTargetSchema: z.ZodEnum<["vercel"]>;
export declare const VisibilitySchema: z.ZodEnum<["public", "private"]>;
export declare const AnalyticsSchema: z.ZodEnum<["plausible", "ga", "none"]>;
export declare const CreateOptionsSchema: z.ZodObject<{
    projectName: z.ZodString;
    framework: z.ZodDefault<z.ZodEnum<["react-vite-ts"]>>;
    deployTarget: z.ZodDefault<z.ZodEnum<["vercel"]>>;
    visibility: z.ZodOptional<z.ZodEnum<["public", "private"]>>;
    track: z.ZodOptional<z.ZodString>;
    analytics: z.ZodDefault<z.ZodEnum<["plausible", "ga", "none"]>>;
    github: z.ZodDefault<z.ZodBoolean>;
    deploy: z.ZodDefault<z.ZodBoolean>;
    dryRun: z.ZodDefault<z.ZodBoolean>;
    yes: z.ZodDefault<z.ZodBoolean>;
    template: z.ZodOptional<z.ZodString>;
}, "strip", z.ZodTypeAny, {
    projectName: string;
    framework: "react-vite-ts";
    deployTarget: "vercel";
    analytics: "plausible" | "ga" | "none";
    github: boolean;
    deploy: boolean;
    dryRun: boolean;
    yes: boolean;
    visibility?: "public" | "private" | undefined;
    track?: string | undefined;
    template?: string | undefined;
}, {
    projectName: string;
    framework?: "react-vite-ts" | undefined;
    deployTarget?: "vercel" | undefined;
    visibility?: "public" | "private" | undefined;
    track?: string | undefined;
    analytics?: "plausible" | "ga" | "none" | undefined;
    github?: boolean | undefined;
    deploy?: boolean | undefined;
    dryRun?: boolean | undefined;
    yes?: boolean | undefined;
    template?: string | undefined;
}>;
export type CreateOptions = z.infer<typeof CreateOptionsSchema>;
export declare function validateOptions(projectName?: string, options?: Partial<CreateOptions>): Promise<CreateOptions>;
//# sourceMappingURL=prompts.d.ts.map