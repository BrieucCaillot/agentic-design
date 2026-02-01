import { FileIcon } from "lucide-react"

import {
	Item,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item"

export default function ItemDemo() {
	return (
		<Item>
			<ItemMedia variant="icon">
				<FileIcon className="size-4" />
			</ItemMedia>
			<ItemContent>
				<ItemTitle>Document.pdf</ItemTitle>
				<ItemDescription>2.4 MB</ItemDescription>
			</ItemContent>
		</Item>
	)
}
