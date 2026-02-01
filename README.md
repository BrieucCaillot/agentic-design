# Agentic Design

A collection of components that you can copy and paste into your project. Built with [Base UI](https://base-ui.com/) and [Tailwind CSS](https://tailwindcss.com/). Easy to customize. Free and open source.

![Agentic Design](./apps/web/public/og.jpg)

## Documentation

Visit [agentic-design.dev/docs](https://agentic-design.dev/docs) for documentation and examples.

## Project Structure

This is a **pnpm monorepo** managed with [Turborepo](https://turbo.build/).

```
agentic-design/
├── apps/
│   └── web/                    # Main Next.js documentation website
│       ├── public/
│       │   ├── r/              # Built registry JSON files (served as API)
│       │   ├── docs/           # Generated markdown files for LLMs
│       │   ├── llms.txt        # LLM documentation index
│       │   └── llms-full.txt   # Full LLM documentation
│       ├── src/
│       │   ├── app/            # Next.js app router pages
│       │   ├── components/     # React components
│       │   │   ├── ui/         # UI components (the registry components)
│       │   │   └── demos/      # Demo components for documentation
│       │   ├── content/        # MDX documentation files
│       │   │   ├── components/ # Component documentation
│       │   │   └── getting-started/
│       │   ├── __registry__/   # Generated registry content
│       │   └── scripts/        # Build scripts
│       ├── registry.json       # Component registry definition
│       └── components.json     # shadcn configuration
├── turbo.json                  # Turborepo configuration
├── pnpm-workspace.yaml         # pnpm workspace definition
└── package.json                # Root package.json
```

## How the Registry Works

### Overview

Agentic Design uses [shadcn's registry system](https://ui.shadcn.com/docs/registry) to distribute components. Users can install components using:

```bash
npx shadcn@latest add @agentic-design/button
```

### Registry Definition

The `registry.json` file defines all available components with their:
- **name**: Component identifier
- **type**: `registry:ui`, `registry:lib`, or `registry:style`
- **dependencies**: npm packages required
- **registryDependencies**: Other registry components required (e.g., `@agentic-design/button`)
- **files**: Source files with their paths

### Registry Build Process

Run the registry build:

```bash
pnpm build:registry
```

This executes `scripts/build-registry.ts` which:
1. Runs `npx shadcn build` to generate component JSON files
2. Processes paths (transforms `src/components/ui/` to `ui/`)
3. Outputs JSON files to `public/r/`

Each component gets its own JSON file (e.g., `public/r/button.json`) containing:
- Component metadata
- File contents (base64 encoded or inline)
- Dependencies

### User Installation

Users configure their `components.json`:

```json
{
  "registries": {
    "@agentic-design": "https://agentic-design.dev/r/{name}.json"
  }
}
```

Then install components:

```bash
npx shadcn@latest add @agentic-design/button
```

## Page Generation

### MDX Documentation

Component documentation lives in `src/content/components/*.mdx`. Each file uses custom MDX components:

- `<Title content="Button" />` - Page title
- `<Description content="..." />` - Page description
- `<ComponentPreview name="button-demo" />` - Interactive demo
- `<ComponentInstallation>` - Installation instructions
- `<ComponentSource name="button" />` - Source code display
- `<ComponentAnatomy>` - Component structure

### Generated Content

Several scripts generate content during build:

1. **`generate:demos`** - Creates `src/__registry__/demos.tsx` with demo component imports
2. **`generate:contents`** - Creates `src/__registry__/contents.tsx` with MDX content mappings
3. **`generate:llms`** - Creates LLM-friendly documentation:
   - `public/llms.txt` - Index with links to individual docs
   - `public/llms-full.txt` - Complete documentation in one file
   - `public/docs/*.md` - Individual markdown files per page
4. **`generate:globals-css`** - Generates global CSS from theme configuration

### Build Pipeline

The full build runs:

```bash
pnpm prebuild  # Runs all generation scripts
pnpm build     # Next.js build
```

## Development

### Prerequisites

- Node.js >= 20
- pnpm >= 10.26.1

### Setup

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev:web
```

### Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev:web` | Start dev server on port 3000 |
| `pnpm build` | Build all packages |
| `pnpm build:registry` | Build component registry |
| `pnpm generate:demos` | Generate demo registry |
| `pnpm generate:contents` | Generate content registry |
| `pnpm generate:llms` | Generate LLM documentation |
| `pnpm lint` | Run ESLint |
| `pnpm format` | Format with Prettier |

### Adding a New Component

1. Create the component in `src/components/ui/`
2. Add entry to `registry.json`
3. Create documentation in `src/content/components/`
4. Create demo in `src/components/demos/`
5. Run `pnpm prebuild` to regenerate registries

## AI Integration

### MCP Support

Users can initialize MCP for AI-assisted development:

```bash
npx shadcn@latest mcp init
```

This gives AI tools full context of the Agentic Design registry.

### LLM Documentation

The generated `llms.txt` and `llms-full.txt` files provide AI-friendly documentation that can be consumed by language models for better code assistance.

## License

Licensed under the [MIT license](./LICENSE).
# agentic-design
