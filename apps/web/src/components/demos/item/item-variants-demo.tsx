import { FileIcon } from "lucide-react"

import {
	Item,
	ItemContent,
	ItemDescription,
	ItemMedia,
	ItemTitle,
} from "@/components/ui/item"

export default function ItemVariantsDemo() {
	return (
		<div className="space-y-2 w-full max-w-sm">
			<Item variant="default">
				<ItemMedia variant="icon">
					<FileIcon className="size-4" />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Default variant</ItemTitle>
					<ItemDescription>No border or background</ItemDescription>
				</ItemContent>
			</Item>
			<Item variant="outline">
				<ItemMedia variant="icon">
					<FileIcon className="size-4" />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Outline variant</ItemTitle>
					<ItemDescription>With border</ItemDescription>
				</ItemContent>
			</Item>
			<Item variant="muted">
				<ItemMedia variant="icon">
					<FileIcon className="size-4" />
				</ItemMedia>
				<ItemContent>
					<ItemTitle>Muted variant</ItemTitle>
					<ItemDescription>With background</ItemDescription>
				</ItemContent>
			</Item>
		</div>
	)
}
