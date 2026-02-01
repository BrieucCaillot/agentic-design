"use client"

import * as React from "react"
import { Menu as BaseMenu } from "@base-ui/react/menu"
import { CheckIcon, ChevronRightIcon, CircleIcon } from "lucide-react"

import { cn } from "@/lib/utils"

function Menu({ ...props }: React.ComponentProps<typeof BaseMenu.Root>) {
	return <BaseMenu.Root data-slot="menu" {...props} />
}

function MenuPortal({
	...props
}: React.ComponentProps<typeof BaseMenu.Portal>) {
	return <BaseMenu.Portal data-slot="menu-portal" {...props} />
}

function MenuTrigger({
	...props
}: React.ComponentProps<typeof BaseMenu.Trigger>) {
	return <BaseMenu.Trigger data-slot="menu-trigger" {...props} />
}

function MenuPositioner({
	...props
}: React.ComponentProps<typeof BaseMenu.Positioner>) {
	return <BaseMenu.Positioner data-slot="menu-positioner" {...props} />
}

function MenuPopup({
	className,
	sideOffset = 4,
	align = "center",
	side = "bottom",
	...props
}: React.ComponentProps<typeof BaseMenu.Popup> & {
	align?: BaseMenu.Positioner.Props["align"]
	sideOffset?: BaseMenu.Positioner.Props["sideOffset"]
	side?: BaseMenu.Positioner.Props["side"]
}) {
	return (
		<MenuPortal>
			<MenuPositioner
				className="max-h-(--available-height)"
				sideOffset={sideOffset}
				side={side}
				align={align}
			>
				<BaseMenu.Popup
					data-slot="menu-popup"
					className={cn(
						"bg-popover text-popover-foreground z-50 min-w-48 origin-(--transform-origin) overflow-hidden rounded-md border p-1 shadow-md transition-all data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
						className
					)}
					{...props}
				/>
			</MenuPositioner>
		</MenuPortal>
	)
}

function MenuGroup({ ...props }: React.ComponentProps<typeof BaseMenu.Group>) {
	return <BaseMenu.Group data-slot="menu-group" {...props} />
}

function MenuItem({
	className,
	inset,
	variant = "default",
	...props
}: React.ComponentProps<typeof BaseMenu.Item> & {
	inset?: boolean
	variant?: "default" | "destructive"
}) {
	return (
		<BaseMenu.Item
			data-slot="menu-item"
			data-inset={inset}
			data-variant={variant}
			className={cn(
				"focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive-foreground data-[variant=destructive]:*:[svg]:text-destructive! focus:data-[variant=destructive]:*:[svg]:text-destructive-foreground! [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm font-mono outline-hidden transition-all select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg]:transition-all [&_svg:not([class*='size-'])]:size-4",
				className
			)}
			{...props}
		/>
	)
}

function MenuShortcut({ className, ...props }: React.ComponentProps<"span">) {
	return (
		<span
			data-slot="menu-shortcut"
			className={cn(
				"text-muted-foreground ml-auto text-xs tracking-widest",
				className
			)}
			{...props}
		/>
	)
}

function MenuSeparator({
	className,
	...props
}: React.ComponentProps<typeof BaseMenu.Separator>) {
	return (
		<BaseMenu.Separator
			data-slot="menu-separator"
			className={cn("bg-border -mx-1 my-1 h-px", className)}
			{...props}
		/>
	)
}

function MenuGroupLabel({
	className,
	inset,
	...props
}: React.ComponentProps<typeof BaseMenu.GroupLabel> & {
	inset?: boolean
}) {
	return (
		<BaseMenu.GroupLabel
			data-slot="menu-group-label"
			data-inset={inset}
			className={cn(
				"px-2 py-1.5 text-xs font-mono data-inset:pl-8",
				className
			)}
			{...props}
		/>
	)
}

function MenuCheckboxItem({
	className,
	children,
	checked,
	...props
}: React.ComponentProps<typeof BaseMenu.CheckboxItem>) {
	return (
		<BaseMenu.CheckboxItem
			data-slot="menu-checkbox-item"
			className={cn(
				"focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm font-mono outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				className
			)}
			checked={checked}
			{...props}
		>
			<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
				<BaseMenu.CheckboxItemIndicator>
					<CheckIcon className="size-4" />
				</BaseMenu.CheckboxItemIndicator>
			</span>
			{children}
		</BaseMenu.CheckboxItem>
	)
}

function MenuRadioGroup({
	...props
}: React.ComponentProps<typeof BaseMenu.RadioGroup>) {
	return <BaseMenu.RadioGroup data-slot="menu-radio-group" {...props} />
}

function MenuRadioItem({
	className,
	children,
	...props
}: React.ComponentProps<typeof BaseMenu.RadioItem>) {
	return (
		<BaseMenu.RadioItem
			data-slot="menu-radio-item"
			className={cn(
				"focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm font-mono outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				className
			)}
			{...props}
		>
			<span className="pointer-events-none absolute left-2 flex size-3.5 items-center justify-center">
				<BaseMenu.RadioItemIndicator>
					<CircleIcon className="size-2 fill-current" />
				</BaseMenu.RadioItemIndicator>
			</span>
			{children}
		</BaseMenu.RadioItem>
	)
}

function MenuSub({
	...props
}: React.ComponentProps<typeof BaseMenu.SubmenuRoot>) {
	return <BaseMenu.SubmenuRoot data-slot="menu-sub" {...props} />
}

function MenuSubTrigger({
	className,
	inset,
	children,
	...props
}: React.ComponentProps<typeof BaseMenu.SubmenuTrigger> & {
	inset?: boolean
}) {
	return (
		<BaseMenu.SubmenuTrigger
			closeDelay={0}
			delay={0}
			data-slot="menu-sub-trigger"
			data-inset={inset}
			className={cn(
				"focus:bg-accent focus:text-accent-foreground data-popup-open:bg-accent data-popup-open:text-accent-foreground flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm font-mono outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 data-inset:pl-8",
				className
			)}
			{...props}
		>
			{children}
			<ChevronRightIcon className="ml-auto size-4" />
		</BaseMenu.SubmenuTrigger>
	)
}

function MenuSubPopup({
	className,
	sideOffset = 0,
	align = "start",
	...props
}: React.ComponentProps<typeof BaseMenu.Popup> & {
	align?: BaseMenu.Positioner.Props["align"]
	sideOffset?: BaseMenu.Positioner.Props["sideOffset"]
}) {
	return (
		<MenuPortal>
			<MenuPositioner
				className="max-h-(--available-height)"
				sideOffset={sideOffset}
				align={align}
			>
				<BaseMenu.Popup
					data-slot="menu-sub-popup"
					className={cn(
						"bg-popover text-popover-foreground z-50 min-w-48 origin-(--transform-origin) overflow-hidden rounded-md border p-1 shadow-md transition-all data-ending-style:scale-98 data-ending-style:opacity-0 data-starting-style:scale-98 data-starting-style:opacity-0",
						className
					)}
					{...props}
				/>
			</MenuPositioner>
		</MenuPortal>
	)
}

export {
	Menu,
	MenuPortal,
	MenuTrigger,
	MenuPopup,
	MenuGroup,
	MenuGroupLabel,
	MenuItem,
	MenuCheckboxItem,
	MenuRadioGroup,
	MenuRadioItem,
	MenuSeparator,
	MenuShortcut,
	MenuSub,
	MenuSubTrigger,
	MenuSubPopup,
}
