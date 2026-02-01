"use client"

import * as React from "react"
import { CalendarIcon } from "lucide-react"
import dayjs from "dayjs"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

type DatePickerProps = {
	value?: Date
	defaultValue?: Date
	onChange?: (date: Date | undefined) => void
	placeholder?: string
	disabled?: boolean
	className?: string
}

function DatePicker({
	value,
	defaultValue,
	onChange,
	placeholder = "Pick a date",
	disabled,
	className,
}: DatePickerProps) {
	const [open, setOpen] = React.useState(false)
	const [internalDate, setInternalDate] = React.useState<Date | undefined>(
		defaultValue
	)

	const date = value !== undefined ? value : internalDate

	const handleSelect = (newDate: Date | undefined) => {
		if (value === undefined) {
			setInternalDate(newDate)
		}
		onChange?.(newDate)
		setOpen(false)
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={
					<Button
						data-slot="date-picker"
						variant="outline"
						disabled={disabled}
						className={cn(
							"w-[240px] justify-start text-left font-mono",
							!date && "text-muted-foreground",
							className
						)}
					>
						<CalendarIcon className="mr-2 size-4" />
						{date ? dayjs(date).format("MMM D, YYYY") : placeholder}
					</Button>
				}
			/>
			<PopoverContent className="w-auto p-0" align="start" arrow={false}>
				<Calendar
					mode="single"
					selected={date}
					onSelect={handleSelect}
					defaultMonth={date}
				/>
			</PopoverContent>
		</Popover>
	)
}

type DateRangePickerProps = {
	value?: DateRange
	defaultValue?: DateRange
	onChange?: (range: DateRange | undefined) => void
	placeholder?: string
	disabled?: boolean
	className?: string
}

function DateRangePicker({
	value,
	defaultValue,
	onChange,
	placeholder = "Pick a date range",
	disabled,
	className,
}: DateRangePickerProps) {
	const [open, setOpen] = React.useState(false)
	const [internalRange, setInternalRange] = React.useState<
		DateRange | undefined
	>(defaultValue)

	const range = value !== undefined ? value : internalRange

	const handleSelect = (newRange: DateRange | undefined) => {
		if (value === undefined) {
			setInternalRange(newRange)
		}
		onChange?.(newRange)
	}

	const formatRange = () => {
		if (!range?.from) return placeholder
		if (!range.to) return dayjs(range.from).format("MMM D, YYYY")
		return `${dayjs(range.from).format("MMM D, YYYY")} - ${dayjs(range.to).format("MMM D, YYYY")}`
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={
					<Button
						data-slot="date-range-picker"
						variant="outline"
						disabled={disabled}
						className={cn(
							"w-[300px] justify-start text-left font-mono",
							!range?.from && "text-muted-foreground",
							className
						)}
					>
						<CalendarIcon className="mr-2 size-4" />
						{formatRange()}
					</Button>
				}
			/>
			<PopoverContent className="w-auto p-0" align="start" arrow={false}>
				<Calendar
					mode="range"
					selected={range}
					onSelect={handleSelect}
					numberOfMonths={2}
					defaultMonth={range?.from}
				/>
			</PopoverContent>
		</Popover>
	)
}

export { DatePicker, DateRangePicker }
export type { DatePickerProps, DateRangePickerProps }
