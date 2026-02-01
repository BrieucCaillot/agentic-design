"use client"

import * as React from "react"
import { Field as BaseField } from "@base-ui/react/field"

import { cn } from "@/lib/utils"

function Field({
	className,
	...props
}: React.ComponentProps<typeof BaseField.Root>) {
	return (
		<BaseField.Root
			data-slot="field"
			className={cn("grid gap-2", className)}
			{...props}
		/>
	)
}

function FieldLabel({
	className,
	...props
}: React.ComponentProps<typeof BaseField.Label>) {
	return (
		<BaseField.Label
			data-slot="field-label"
			className={cn(
				"flex items-center gap-2 text-sm leading-none font-mono select-none data-[invalid]:text-destructive",
				className
			)}
			{...props}
		/>
	)
}

function FieldControl({
	className,
	...props
}: React.ComponentProps<typeof BaseField.Control>) {
	return (
		<BaseField.Control
			data-slot="field-control"
			className={cn(
				"placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground bg-input file:text-foreground focus-visible:border-ring focus-visible:ring-ring/50 data-[invalid]:ring-destructive/50 data-[invalid]:border-destructive flex h-9 w-full min-w-0 rounded-md border px-3 py-1 text-base font-mono shadow-xs transition-[color,box-shadow,border-color] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-mono focus-visible:ring-[3px] disabled:pointer-events-none disabled:opacity-50 md:text-sm",
				className
			)}
			{...props}
		/>
	)
}

function FieldDescription({
	className,
	...props
}: React.ComponentProps<typeof BaseField.Description>) {
	return (
		<BaseField.Description
			data-slot="field-description"
			className={cn("text-muted-foreground text-sm font-mono", className)}
			{...props}
		/>
	)
}

function FieldError({
	className,
	...props
}: React.ComponentProps<typeof BaseField.Error>) {
	return (
		<BaseField.Error
			data-slot="field-error"
			className={cn("text-destructive text-sm font-mono", className)}
			{...props}
		/>
	)
}

function FieldValidity({
	...props
}: React.ComponentProps<typeof BaseField.Validity>) {
	return <BaseField.Validity data-slot="field-validity" {...props} />
}

export { Field, FieldLabel, FieldControl, FieldDescription, FieldError, FieldValidity }
