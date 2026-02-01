"use client"

import * as React from "react"
import { Fieldset as BaseFieldset } from "@base-ui/react/fieldset"

import { cn } from "@/lib/utils"

function Fieldset({
	className,
	...props
}: React.ComponentProps<typeof BaseFieldset.Root>) {
	return (
		<BaseFieldset.Root
			data-slot="fieldset"
			className={cn("grid gap-4 border-none p-0 m-0", className)}
			{...props}
		/>
	)
}

function FieldsetLegend({
	className,
	...props
}: React.ComponentProps<typeof BaseFieldset.Legend>) {
	return (
		<BaseFieldset.Legend
			data-slot="fieldset-legend"
			className={cn(
				"text-foreground text-base font-semibold font-mono leading-none",
				className
			)}
			{...props}
		/>
	)
}

export { Fieldset, FieldsetLegend }
