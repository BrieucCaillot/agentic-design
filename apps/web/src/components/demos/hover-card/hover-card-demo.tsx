import { CalendarIcon } from "lucide-react"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
	HoverCard,
	HoverCardContent,
	HoverCardTrigger,
} from "@/components/ui/hover-card"

export default function HoverCardDemo() {
	return (
		<HoverCard>
			<HoverCardTrigger className="underline cursor-pointer">
				@shadcn
			</HoverCardTrigger>
			<HoverCardContent className="w-80">
				<div className="flex gap-4">
					<Avatar>
						<AvatarImage src="https://github.com/shadcn.png" />
						<AvatarFallback>SC</AvatarFallback>
					</Avatar>
					<div className="space-y-1">
						<h4 className="text-sm font-semibold">@shadcn</h4>
						<p className="text-sm text-muted-foreground">
							The creator of shadcn/ui and other open source projects.
						</p>
						<div className="flex items-center pt-2">
							<CalendarIcon className="mr-2 size-4 opacity-70" />
							<span className="text-xs text-muted-foreground">
								Joined December 2021
							</span>
						</div>
					</div>
				</div>
			</HoverCardContent>
		</HoverCard>
	)
}
