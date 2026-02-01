import { FolderIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import {
	Empty,
	EmptyContent,
	EmptyDescription,
	EmptyHeader,
	EmptyMedia,
	EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyOutlineDemo() {
	return (
		<Empty className="border border-dashed rounded-lg">
			<EmptyHeader>
				<EmptyMedia>
					<FolderIcon className="size-10" />
				</EmptyMedia>
				<EmptyTitle>No files</EmptyTitle>
				<EmptyDescription>
					Upload files to get started.
				</EmptyDescription>
			</EmptyHeader>
			<EmptyContent>
				<Button variant="outline">Upload files</Button>
			</EmptyContent>
		</Empty>
	)
}
