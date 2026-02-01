import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const itemVariants = cva("flex items-center gap-3", {
	variants: {
		variant: {
			default: "",
			outline: "rounded-md border p-3",
			muted: "rounded-md bg-muted/50 p-3",
		},
		size: {
			default: "py-2",
			sm: "py-1.5",
			xs: "py-1",
		},
	},
	defaultVariants: {
		variant: "default",
		size: "default",
	},
})

type ItemProps = React.ComponentProps<"div"> &
	VariantProps<typeof itemVariants> & {
		render?: React.ReactElement<{ className?: string; "data-slot"?: string }>
	}

function Item({ className, variant, size, render, ...props }: ItemProps) {
	const combinedClassName = cn(itemVariants({ variant, size, className }))

	if (render) {
		return React.cloneElement(render, {
			...props,
			className: combinedClassName,
			"data-slot": "item",
		} as React.HTMLAttributes<HTMLElement>)
	}

	return (
		<div
			data-slot="item"
			className={combinedClassName}
			{...props}
		/>
	)
}

const itemMediaVariants = cva(
	"flex shrink-0 items-center justify-center text-muted-foreground",
	{
		variants: {
			variant: {
				default: "size-10",
				icon: "size-8 [&_svg]:size-4",
				image: "size-10 overflow-hidden rounded-md",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

type ItemMediaProps = React.ComponentProps<"div"> &
	VariantProps<typeof itemMediaVariants>

function ItemMedia({ className, variant, ...props }: ItemMediaProps) {
	return (
		<div
			data-slot="item-media"
			className={cn(itemMediaVariants({ variant, className }))}
			{...props}
		/>
	)
}

function ItemContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-content"
			className={cn("flex min-w-0 flex-1 flex-col gap-0.5", className)}
			{...props}
		/>
	)
}

function ItemTitle({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-title"
			className={cn("truncate text-sm font-medium", className)}
			{...props}
		/>
	)
}

function ItemDescription({
	className,
	...props
}: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-description"
			className={cn("truncate text-sm text-muted-foreground", className)}
			{...props}
		/>
	)
}

function ItemActions({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-actions"
			className={cn("flex shrink-0 items-center gap-1", className)}
			{...props}
		/>
	)
}

function ItemGroup({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-group"
			className={cn("flex flex-col", className)}
			{...props}
		/>
	)
}

function ItemHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-header"
			className={cn("flex items-center gap-2 px-3 py-2", className)}
			{...props}
		/>
	)
}

function ItemFooter({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-footer"
			className={cn("flex items-center gap-2 px-3 py-2", className)}
			{...props}
		/>
	)
}

function ItemSeparator({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="item-separator"
			className={cn("bg-border h-px w-full", className)}
			{...props}
		/>
	)
}

export {
	Item,
	itemVariants,
	ItemMedia,
	ItemContent,
	ItemTitle,
	ItemDescription,
	ItemActions,
	ItemGroup,
	ItemHeader,
	ItemFooter,
	ItemSeparator,
}
export type { ItemProps, ItemMediaProps }
