"use client"

import * as React from "react"
import dayjs from "dayjs"
import { CalendarIcon, ChevronsUpDownIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
	Popover,
	PopoverContent,
	PopoverTrigger,
} from "@/components/ui/popover"

export default function DateRangePickerDemo() {
	const [open, setOpen] = React.useState(false)
	const [value, setValue] = React.useState<DateRange | undefined>(undefined)

	const formatRange = () => {
		if (!value?.from) return "Select a date range"
		if (!value.to) return dayjs(value.from).format("DD MMM YYYY")
		return `${dayjs(value.from).format("DD MMM YYYY")} - ${dayjs(value.to).format("DD MMM YYYY")}`
	}

	return (
		<Popover open={open} onOpenChange={setOpen}>
			<PopoverTrigger
				render={(props) => (
					<Button
						{...props}
						variant="outline"
						className="w-[300px] justify-between"
					>
						<div className="flex items-center">
							<CalendarIcon className="mr-2 size-4" />
							<span>{formatRange()}</span>
						</div>
						<ChevronsUpDownIcon className="ml-2 size-4 shrink-0 opacity-50" />
					</Button>
				)}
			/>
			<PopoverContent className="w-auto p-0" sideOffset={4} arrow={false}>
				<Calendar
					className="border-0"
					mode="range"
					showOutsideDays
					numberOfMonths={2}
					selected={value}
					onSelect={setValue}
				/>
			</PopoverContent>
		</Popover>
	)
}
