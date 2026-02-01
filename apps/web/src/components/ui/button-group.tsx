"use client"

import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { cn } from "@/lib/utils"

const buttonGroupVariants = cva("inline-flex", {
	variants: {
		orientation: {
			horizontal:
				"flex-row [&>*:first-child]:rounded-r-none [&>*:last-child]:rounded-l-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:not(:first-child)]:-ml-px",
			vertical:
				"flex-col [&>*:first-child]:rounded-b-none [&>*:last-child]:rounded-t-none [&>*:not(:first-child):not(:last-child)]:rounded-none [&>*:not(:first-child)]:-mt-px",
		},
	},
	defaultVariants: {
		orientation: "horizontal",
	},
})

type ButtonGroupProps = React.ComponentProps<"div"> &
	VariantProps<typeof buttonGroupVariants>

function ButtonGroup({
	className,
	orientation,
	...props
}: ButtonGroupProps) {
	return (
		<div
			data-slot="button-group"
			role="group"
			className={cn(buttonGroupVariants({ orientation, className }))}
			{...props}
		/>
	)
}

const buttonGroupSeparatorVariants = cva("bg-border shrink-0", {
	variants: {
		orientation: {
			horizontal: "w-px",
			vertical: "h-px",
		},
	},
	defaultVariants: {
		orientation: "vertical",
	},
})

type ButtonGroupSeparatorProps = React.ComponentProps<"div"> &
	VariantProps<typeof buttonGroupSeparatorVariants>

function ButtonGroupSeparator({
	className,
	orientation,
	...props
}: ButtonGroupSeparatorProps) {
	return (
		<div
			data-slot="button-group-separator"
			className={cn(buttonGroupSeparatorVariants({ orientation, className }))}
			{...props}
		/>
	)
}

type ButtonGroupTextProps = React.ComponentProps<"span">

function ButtonGroupText({
	className,
	...props
}: ButtonGroupTextProps) {
	return (
		<span
			data-slot="button-group-text"
			className={cn(
				"inline-flex items-center justify-center px-3 text-sm font-mono",
				className
			)}
			{...props}
		/>
	)
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText, buttonGroupVariants }
export type { ButtonGroupProps, ButtonGroupSeparatorProps, ButtonGroupTextProps }
