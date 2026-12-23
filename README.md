# Hackathon Launchpad

CLI tool for scaffolding meta-track hackathon projects. Creates a new hackathon repository with a judging checklist, demo page, presentation mode, and CI configuration — all designed for hackathon organizers and participants.

## What it is

The `create-hackathon` command scaffolds a new hackathon project from a preset template. It walks the user through project name, framework choice (React + Vite + TypeScript), deploy target (Vercel), visibility, hackathon track, and analytics. The output includes a fully structured project directory with a demo page, judging checklist, presentation mode script, GitHub Actions CI, and Vercel deployment configuration. The tool is distributed as an npm package (`@obiriandrewm-create/hackathon-launchpad`) and also as a standalone CLI binary.

## Who it is for

Hackathon organizers who need to quickly bootstrapp a new hackathon project with standardized judging criteria, demo formatting, and CI setup. Developers participating in meta-track hackathons who want a consistent project structure and a ready-to-run demo page.

## How to run

### Using the CLI

```bash
# Install globally or locally
npm install -g @obiriandrewm-create/hackathon-launchpad
# or
npm install @obiriandrewm-create/hackathon-launchpad

# Create a new hackathon project
create-hackathon my-hackathon-project

# Answer the prompts interactively:
#   Project name (kebab-case)
#   Framework: React + Vite + TypeScript (recommended)
#   Deploy target: Vercel
#   Visibility: public (required for most hackathons) or private
#   Hackathon track (optional)
#   Analytics: none (default), plausible, or ga
#   GitHub repo creation: opt-in
#   Deploy configuration: opt-in
```

### Using npx

```bash
npx @obiriandrewm-create/hackathon-launchpad
```

### Development mode

```bash
# From the hackathon-launchpad repository
npm run dev   # ts-node bin/create-hackathon.ts
```

### Build

```bash
npm run build   # tsc
```

### Test

```bash
npm test   # vitest run — currently fails with "No test files found": the
           # harness is wired up but no test files have been written yet
```

Typechecking is the check that actually passes today:

```bash
npx tsc --noEmit
```

Node 18+ is required. The package manager used is pnpm (see package.json).

## File tree

```
hackathon-launchpad/
├── src/
│   ├── cli.ts                  # CLI entry point and command logic
│   ├── confirm.ts              # User confirmation prompt
│   ├── prompts.ts              # Option validation with Zod schemas
│   ├── template-engine.ts      # Template rendering and project generation
│   ├── preview.ts              # Preview generation display
│   ├── github-integration.ts   # GitHub repo creation workflow
│   └── verify.ts               # Project verification
├── bin/
│   └── create-hackathon.js     # Compiled CLI binary
├── templates/
│   ├── ci/github-workflow.yml  # GitHub Actions CI config
│   ├── ci/vercel/deploy.yml    # Vercel deploy config
│   ├── ci/vercel/vercel.json   # Vercel project config
│   ├── demo-page/              # Demo page template (Vue/React)
│   ├── judging-checklist/      # judging checklist markdown
│   ├── retrospective/          # retrospective template
│   └── template-engine.ts      # Base template rendering
├── dist/                       # Compiled output
├── packages/                   # Internal packages (plop schematics)
├── tests/                      # Vitest test suite
├── CONTRACT.md                 # Internal contract/guidance
├── DESIGN.md                   # Design system specification
├── package.json                # Project metadata and dependencies
└── tsconfig.json               # TypeScript configuration
```

## Known limitations

- **Scaffolding tool, not a finished product**: The generated project is a starting point. It includes demo infrastructure but no actual hackathon problem statements, participant materials, or judging data.
- **Template-driven**: All generated content comes from predefined templates. Custom layouts or non-standard project structures are not supported.
- **Opt-in features**: GitHub repository creation and Vercel deploy configuration are opt-in and require additional setup (GitHub token, Vercel account).
- **Single framework**: Currently only supports React + Vite + TypeScript as the framework choice. Other frameworks are not supported.
- **Demo page is static**: The generated demo page is a pre-built HTML/JS template. It does not include a runtime backend or database.