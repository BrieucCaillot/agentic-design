"use client"

import * as React from "react"
import { Popover as BasePopover } from "@base-ui/react/popover"

import { cn } from "@/lib/utils"

type HoverCardContextValue = {
	open: boolean
	onOpenChange: (open: boolean) => void
	openDelay: number
	closeDelay: number
}

const HoverCardContext = React.createContext<HoverCardContextValue | null>(null)

function useHoverCardContext() {
	const context = React.useContext(HoverCardContext)
	if (!context) {
		throw new Error("useHoverCardContext must be used within a HoverCard")
	}
	return context
}

type HoverCardProps = {
	children: React.ReactNode
	defaultOpen?: boolean
	open?: boolean
	onOpenChange?: (open: boolean) => void
	openDelay?: number
	closeDelay?: number
}

function HoverCard({
	children,
	defaultOpen = false,
	open: controlledOpen,
	onOpenChange: controlledOnOpenChange,
	openDelay = 200,
	closeDelay = 300,
}: HoverCardProps) {
	const [uncontrolledOpen, setUncontrolledOpen] = React.useState(defaultOpen)

	const open = controlledOpen ?? uncontrolledOpen
	const onOpenChange = controlledOnOpenChange ?? setUncontrolledOpen

	const contextValue = React.useMemo(
		() => ({
			open,
			onOpenChange,
			openDelay,
			closeDelay,
		}),
		[open, onOpenChange, openDelay, closeDelay]
	)

	return (
		<HoverCardContext.Provider value={contextValue}>
			<BasePopover.Root data-slot="hover-card" open={open}>
				{children}
			</BasePopover.Root>
		</HoverCardContext.Provider>
	)
}

function HoverCardTrigger({
	children,
	className,
	...props
}: React.ComponentProps<"span">) {
	const { onOpenChange, openDelay, closeDelay } = useHoverCardContext()
	const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)

	const handleMouseEnter = React.useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}
		timeoutRef.current = setTimeout(() => {
			onOpenChange(true)
		}, openDelay)
	}, [onOpenChange, openDelay])

	const handleMouseLeave = React.useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}
		timeoutRef.current = setTimeout(() => {
			onOpenChange(false)
		}, closeDelay)
	}, [onOpenChange, closeDelay])

	React.useEffect(() => {
		return () => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
			}
		}
	}, [])

	return (
		<BasePopover.Trigger
			data-slot="hover-card-trigger"
			render={<span className={className} {...props} />}
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			{children}
		</BasePopover.Trigger>
	)
}

function HoverCardContent({
	className,
	align = "center",
	sideOffset = 8,
	children,
	...props
}: React.ComponentProps<typeof BasePopover.Popup> & {
	align?: BasePopover.Positioner.Props["align"]
	sideOffset?: BasePopover.Positioner.Props["sideOffset"]
	side?: BasePopover.Positioner.Props["side"]
}) {
	const { onOpenChange, closeDelay } = useHoverCardContext()
	const timeoutRef = React.useRef<NodeJS.Timeout | null>(null)

	const handleMouseEnter = React.useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}
	}, [])

	const handleMouseLeave = React.useCallback(() => {
		if (timeoutRef.current) {
			clearTimeout(timeoutRef.current)
		}
		timeoutRef.current = setTimeout(() => {
			onOpenChange(false)
		}, closeDelay)
	}, [onOpenChange, closeDelay])

	React.useEffect(() => {
		return () => {
			if (timeoutRef.current) {
				clearTimeout(timeoutRef.current)
			}
		}
	}, [])

	return (
		<BasePopover.Portal>
			<BasePopover.Positioner sideOffset={sideOffset} align={align}>
				<BasePopover.Popup
					data-slot="hover-card-content"
					className={cn(
						"bg-popover text-popover-foreground outline-border z-50 w-64 origin-(--transform-origin) rounded-md p-4 shadow-md outline -outline-offset-1 transition-[transform,scale,opacity] data-ending-style:scale-95 data-ending-style:opacity-0 data-starting-style:scale-95 data-starting-style:opacity-0",
						className
					)}
					onMouseEnter={handleMouseEnter}
					onMouseLeave={handleMouseLeave}
					{...props}
				>
					{children}
				</BasePopover.Popup>
			</BasePopover.Positioner>
		</BasePopover.Portal>
	)
}

export { HoverCard, HoverCardTrigger, HoverCardContent }
export type { HoverCardProps }
