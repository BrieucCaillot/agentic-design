# PRD: Missing shadcn/ui Components

## Introduction

Add the 9 missing shadcn/ui components to achieve feature parity with the official component library. Each component will be adapted to match existing codebase patterns: using `@base-ui/react` primitives, `cva` for variants, `data-slot` attributes, and the established Tailwind styling conventions (e.g., `font-mono`, design tokens).

**Missing Components:**
1. Button Group
2. Input Group
3. Date Picker
4. Sidebar
5. Hover Card
6. Spinner
7. Empty
8. Typography
9. Item

## Goals

- Add all 9 missing components from shadcn/ui
- Match existing codebase patterns and styling conventions
- Compose from existing components where applicable (e.g., Date Picker uses Calendar + Popover)
- Maintain TypeScript type safety with proper exports
- Support accessibility features consistent with existing components

## User Stories

### US-001: Create Spinner Component
**Description:** As a developer, I want a Spinner component to indicate loading states throughout the application.

**Acceptance Criteria:**
- [ ] Create `spinner.tsx` in `apps/web/src/components/ui/`
- [ ] Use `LoaderIcon` from `lucide-react` with `animate-spin` animation
- [ ] Include `role="status"` and `aria-label="Loading"` for accessibility
- [ ] Default size `size-4`, accept className for customization
- [ ] Export `Spinner` component
- [ ] npm run typecheck passes

---

### US-002: Create Typography Components
**Description:** As a developer, I want Typography components to apply consistent text styling across the application.

**Acceptance Criteria:**
- [ ] Create `typography.tsx` in `apps/web/src/components/ui/`
- [ ] Create components: `TypographyH1`, `TypographyH2`, `TypographyH3`, `TypographyH4`, `TypographyP`, `TypographyBlockquote`, `TypographyInlineCode`, `TypographyLead`, `TypographyLarge`, `TypographySmall`, `TypographyMuted`, `TypographyList`
- [ ] Use Tailwind utilities matching codebase patterns (e.g., `font-mono` where appropriate)
- [ ] Include `scroll-m-20` for heading anchor support
- [ ] Accept `className` prop on all components for customization
- [ ] Export all typography components
- [ ] npm run typecheck passes

---

### US-003: Create Empty State Component
**Description:** As a developer, I want an Empty component to display placeholder UI when no data is available.

**Acceptance Criteria:**
- [ ] Create `empty.tsx` in `apps/web/src/components/ui/`
- [ ] Create sub-components: `Empty`, `EmptyHeader`, `EmptyMedia`, `EmptyTitle`, `EmptyDescription`, `EmptyContent`
- [ ] `EmptyMedia` supports `variant` prop: `"default"` | `"icon"`
- [ ] Use `data-slot` attributes for each sub-component
- [ ] Support outline variant via `border border-dashed` class
- [ ] Accept `className` prop on all sub-components
- [ ] Export all Empty sub-components
- [ ] npm run typecheck passes

---

### US-004: Create Item Component
**Description:** As a developer, I want an Item component for displaying content with media, title, description, and actions in a flexible layout.

**Acceptance Criteria:**
- [ ] Create `item.tsx` in `apps/web/src/components/ui/`
- [ ] Create sub-components: `Item`, `ItemContent`, `ItemTitle`, `ItemDescription`, `ItemActions`, `ItemMedia`, `ItemGroup`, `ItemHeader`, `ItemFooter`, `ItemSeparator`
- [ ] `Item` supports `variant` prop: `"default"` | `"outline"` | `"muted"` using `cva`
- [ ] `Item` supports `size` prop: `"default"` | `"sm"` | `"xs"` using `cva`
- [ ] `ItemMedia` supports `variant` prop: `"default"` | `"icon"` | `"image"`
- [ ] Use `data-slot` attributes for each sub-component
- [ ] Support `asChild` pattern via render prop for link rendering
- [ ] Export all Item sub-components
- [ ] npm run typecheck passes

---

### US-005: Create Button Group Component
**Description:** As a developer, I want a ButtonGroup component to visually group related buttons with consistent styling.

**Acceptance Criteria:**
- [ ] Create `button-group.tsx` in `apps/web/src/components/ui/`
- [ ] Create components: `ButtonGroup`, `ButtonGroupSeparator`, `ButtonGroupText`
- [ ] `ButtonGroup` supports `orientation` prop: `"horizontal"` | `"vertical"` (default: `"horizontal"`)
- [ ] Apply `role="group"` for accessibility
- [ ] Style children buttons to have connected borders (first/last child border-radius handling)
- [ ] `ButtonGroupSeparator` renders a visual divider between buttons
- [ ] `ButtonGroupText` supports `asChild` prop
- [ ] Use `data-slot` attributes for each component
- [ ] Export all ButtonGroup components
- [ ] npm run typecheck passes

---

### US-006: Create Input Group Component
**Description:** As a developer, I want an InputGroup component to combine inputs with addons, buttons, and helper content.

**Acceptance Criteria:**
- [ ] Create `input-group.tsx` in `apps/web/src/components/ui/`
- [ ] Create components: `InputGroup`, `InputGroupInput`, `InputGroupTextarea`, `InputGroupAddon`, `InputGroupButton`, `InputGroupText`
- [ ] `InputGroupAddon` supports `align` prop: `"inline-start"` | `"inline-end"` | `"block-start"` | `"block-end"` (default: `"inline-start"`)
- [ ] `InputGroupButton` supports `size` prop: `"xs"` | `"icon-xs"` | `"sm"` | `"icon-sm"` (default: `"xs"`)
- [ ] `InputGroupButton` supports `variant` prop matching Button variants (default: `"ghost"`)
- [ ] Use `data-slot="input-group-control"` on input/textarea for focus state handling
- [ ] Style to show unified border around the group with proper focus states
- [ ] Use `data-slot` attributes for each component
- [ ] Export all InputGroup components
- [ ] npm run typecheck passes

---

### US-007: Create Hover Card Component
**Description:** As a developer, I want a HoverCard component to preview content when hovering over a trigger element.

**Acceptance Criteria:**
- [ ] Create `hover-card.tsx` in `apps/web/src/components/ui/`
- [ ] Use `@base-ui/react` HoverCard primitives (or Popover with hover trigger)
- [ ] Create components: `HoverCard`, `HoverCardTrigger`, `HoverCardContent`
- [ ] `HoverCard` supports `openDelay` and `closeDelay` props
- [ ] `HoverCardContent` supports `side` and `align` props for positioning
- [ ] Style content similarly to PopoverContent (rounded, shadow, border)
- [ ] Use `data-slot` attributes for each component
- [ ] Export all HoverCard components
- [ ] npm run typecheck passes

---

### US-008: Create Date Picker Component
**Description:** As a developer, I want a DatePicker component that composes Calendar and Popover for date selection.

**Acceptance Criteria:**
- [ ] Create `date-picker.tsx` in `apps/web/src/components/ui/`
- [ ] Compose using existing `Calendar` and `Popover` components from codebase
- [ ] Create `DatePicker` component with controlled (`value`/`onChange`) and uncontrolled (`defaultValue`) modes
- [ ] Display selected date in trigger button using `date-fns` formatting
- [ ] Show placeholder text when no date selected
- [ ] Include calendar icon in trigger button
- [ ] Support `disabled` prop
- [ ] Close popover on date selection
- [ ] Use `data-slot` attributes
- [ ] Export `DatePicker` component
- [ ] npm run typecheck passes

---

### US-009: Create Date Range Picker Component
**Description:** As a developer, I want a DateRangePicker component for selecting date ranges.

**Acceptance Criteria:**
- [ ] Add `DateRangePicker` to `date-picker.tsx`
- [ ] Compose using existing `Calendar` (with `mode="range"`) and `Popover` components
- [ ] Support controlled (`value`/`onChange`) and uncontrolled (`defaultValue`) modes with `DateRange` type
- [ ] Display range as "Start - End" in trigger button
- [ ] Show `numberOfMonths={2}` in calendar for range selection
- [ ] Use `data-slot` attributes
- [ ] Export `DateRangePicker` component
- [ ] npm run typecheck passes

---

### US-010: Create Sidebar Component
**Description:** As a developer, I want a Sidebar component for application navigation with collapsible behavior.

**Acceptance Criteria:**
- [ ] Create `sidebar.tsx` in `apps/web/src/components/ui/`
- [ ] Create `SidebarProvider` context component with `defaultOpen`, `open`, `onOpenChange` props
- [ ] Create `Sidebar` component with props:
  - `side`: `"left"` | `"right"` (default: `"left"`)
  - `variant`: `"sidebar"` | `"floating"` | `"inset"` (default: `"sidebar"`)
  - `collapsible`: `"offcanvas"` | `"icon"` | `"none"` (default: `"offcanvas"`)
- [ ] Create structural components: `SidebarHeader`, `SidebarFooter`, `SidebarContent`, `SidebarGroup`, `SidebarGroupLabel`, `SidebarGroupContent`
- [ ] Create menu components: `SidebarMenu`, `SidebarMenuItem`, `SidebarMenuButton`, `SidebarMenuAction`, `SidebarMenuBadge`, `SidebarMenuSub`, `SidebarMenuSubItem`, `SidebarMenuSubButton`
- [ ] Create `SidebarTrigger` button to toggle sidebar
- [ ] Create `SidebarRail` for collapsed state interaction
- [ ] Create `SidebarInset` for main content area
- [ ] Create `useSidebar` hook returning `{ state, open, setOpen, isMobile, toggleSidebar }`
- [ ] Support keyboard shortcut `cmd+b` / `ctrl+b` to toggle
- [ ] Use CSS variables for theming: `--sidebar-background`, `--sidebar-foreground`, `--sidebar-border`, etc.
- [ ] Use `data-slot` attributes for each component
- [ ] Export all Sidebar components and hook
- [ ] npm run typecheck passes

---

### US-011: Add Sidebar CSS Variables to Global Styles
**Description:** As a developer, I need the sidebar CSS variables defined in global styles for proper theming.

**Acceptance Criteria:**
- [ ] Add sidebar CSS variables to the appropriate CSS file (likely `globals.css` or theme file)
- [ ] Include variables: `--sidebar-background`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, `--sidebar-ring`
- [ ] Define both light and dark mode values
- [ ] npm run typecheck passes

## Functional Requirements

- FR-1: All components must use `@base-ui/react` primitives where applicable
- FR-2: All components must use `cva` from `class-variance-authority` for variant styling
- FR-3: All components must include `data-slot` attributes matching existing patterns
- FR-4: All components must accept `className` prop for style customization
- FR-5: All components must be TypeScript with proper type exports
- FR-6: All components must use `cn()` utility for class merging
- FR-7: Date Picker must compose from existing Calendar and Popover components
- FR-8: Sidebar must support both controlled and uncontrolled open state
- FR-9: All interactive components must include appropriate ARIA attributes

## Non-Goals

- No storybook documentation in this phase
- No unit tests in this phase (can be added later)
- No RTL support beyond what's inherited from base components
- No custom themes beyond existing design tokens
- No animations beyond what Tailwind provides (e.g., `animate-spin`)

## Technical Considerations

- **Base library:** Use `@base-ui/react` primitives (already used in codebase)
- **Styling:** Use `cva` for variants, Tailwind utilities, `cn()` for merging
- **State:** Use React hooks for local state, context for Sidebar
- **Dependencies:** May need to add `date-fns` if not present (for Date Picker formatting)
- **File location:** All components go in `apps/web/src/components/ui/`

## Success Metrics

- All 9 components created and exported
- All components pass TypeScript type checking
- Components match visual style of existing components
- Date Picker successfully composes Calendar and Popover

## Open Questions

- Should Sidebar support mobile responsive behavior with sheet/drawer fallback?
- Should Date Picker support time selection in this phase or defer to separate component?
- Should Typography components be individual exports or a single component with `as` prop?
