import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

function Empty({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="empty"
			className={cn(
				"flex flex-col items-center justify-center gap-4 p-8 text-center",
				className
			)}
			{...props}
		/>
	)
}

function EmptyHeader({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="empty-header"
			className={cn("flex flex-col items-center gap-2", className)}
			{...props}
		/>
	)
}

const emptyMediaVariants = cva(
	"flex items-center justify-center text-muted-foreground",
	{
		variants: {
			variant: {
				default: "size-12",
				icon: "size-10 rounded-full bg-muted p-2.5",
			},
		},
		defaultVariants: {
			variant: "default",
		},
	}
)

type EmptyMediaProps = React.ComponentProps<"div"> &
	VariantProps<typeof emptyMediaVariants>

function EmptyMedia({ className, variant, ...props }: EmptyMediaProps) {
	return (
		<div
			data-slot="empty-media"
			className={cn(emptyMediaVariants({ variant, className }))}
			{...props}
		/>
	)
}

function EmptyTitle({ className, ...props }: React.ComponentProps<"h3">) {
	return (
		<h3
			data-slot="empty-title"
			className={cn("text-lg font-semibold tracking-tight", className)}
			{...props}
		/>
	)
}

function EmptyDescription({
	className,
	...props
}: React.ComponentProps<"p">) {
	return (
		<p
			data-slot="empty-description"
			className={cn("text-muted-foreground text-sm", className)}
			{...props}
		/>
	)
}

function EmptyContent({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="empty-content"
			className={cn("flex flex-col items-center gap-2", className)}
			{...props}
		/>
	)
}

export {
	Empty,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
	EmptyDescription,
	EmptyContent,
}
