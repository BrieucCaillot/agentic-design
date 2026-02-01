"use client"

import { Input as BaseInput } from "@base-ui/react/input"
import { cva, type VariantProps } from "class-variance-authority"
import * as React from "react"

import { Button, type ButtonProps } from "@/components/ui/button"
import { cn } from "@/lib/utils"

function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
	return (
		<div
			data-slot="input-group"
			className={cn(
				"flex w-full rounded-md border shadow-xs focus-within:ring-[3px] focus-within:ring-ring/50 focus-within:border-ring has-[[data-disabled]]:opacity-50 has-[[data-disabled]]:pointer-events-none",
				className
			)}
			{...props}
		/>
	)
}

function InputGroupInput({
	className,
	...props
}: React.ComponentProps<typeof BaseInput>) {
	return (
		<BaseInput
			data-slot="input-group-control"
			className={cn(
				"placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground bg-input file:text-foreground flex h-9 w-full min-w-0 flex-1 border-0 bg-transparent px-3 py-1 text-base font-mono shadow-none outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-mono focus-visible:ring-0 md:text-sm",
				className
			)}
			{...props}
		/>
	)
}

function InputGroupTextarea({
	className,
	...props
}: React.ComponentProps<"textarea">) {
	return (
		<textarea
			data-slot="input-group-control"
			className={cn(
				"placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground flex min-h-[80px] w-full min-w-0 flex-1 resize-none border-0 bg-transparent px-3 py-2 text-base font-mono shadow-none outline-none focus-visible:ring-0 md:text-sm",
				className
			)}
			{...props}
		/>
	)
}

const inputGroupAddonVariants = cva(
	"flex shrink-0 items-center justify-center text-muted-foreground",
	{
		variants: {
			align: {
				"inline-start": "order-first ps-3",
				"inline-end": "order-last pe-3",
				"block-start": "",
				"block-end": "",
			},
		},
		defaultVariants: {
			align: "inline-start",
		},
	}
)

type InputGroupAddonProps = React.ComponentProps<"div"> &
	VariantProps<typeof inputGroupAddonVariants>

function InputGroupAddon({
	className,
	align,
	...props
}: InputGroupAddonProps) {
	return (
		<div
			data-slot="input-group-addon"
			className={cn(inputGroupAddonVariants({ align, className }))}
			{...props}
		/>
	)
}

const inputGroupButtonSizeMap = {
	xs: "sm",
	"icon-xs": "icon-sm",
	sm: "sm",
	"icon-sm": "icon-sm",
} as const

type InputGroupButtonSize = "xs" | "icon-xs" | "sm" | "icon-sm"

type InputGroupButtonProps = Omit<ButtonProps, "size"> & {
	size?: InputGroupButtonSize
}

function InputGroupButton({
	className,
	size = "xs",
	variant = "ghost",
	...props
}: InputGroupButtonProps) {
	const mappedSize = inputGroupButtonSizeMap[size]
	return (
		<Button
			data-slot="input-group-button"
			size={mappedSize}
			variant={variant}
			className={cn("shrink-0 rounded-none", className)}
			{...props}
		/>
	)
}

type InputGroupTextProps = React.ComponentProps<"span">

function InputGroupText({
	className,
	...props
}: InputGroupTextProps) {
	return (
		<span
			data-slot="input-group-text"
			className={cn("text-sm font-mono text-muted-foreground", className)}
			{...props}
		/>
	)
}

export {
	InputGroup,
	InputGroupInput,
	InputGroupTextarea,
	InputGroupAddon,
	InputGroupButton,
	InputGroupText,
}
export type {
	InputGroupAddonProps,
	InputGroupButtonProps,
	InputGroupButtonSize,
	InputGroupTextProps,
}
