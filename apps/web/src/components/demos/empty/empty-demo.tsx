import { InboxIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
	return (
		<Empty>
			<EmptyHeader>
				<EmptyMedia variant="icon">
					<InboxIcon className="size-6" />
				</EmptyMedia>
				<EmptyTitle>No messages</EmptyTitle>
				<EmptyDescription>
					You have no messages in your inbox.
				</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>
				<Button>Compose message</Button>
			</EmptyContent>
		</Empty>
	)
}
