import { SearchIcon } from "lucide-react"

import {
	InputGroup,
	InputGroupAddon,
	InputGroupInput,
} from "@/components/ui/input-group"

export default function InputGroupDemo() {
	return (
		<InputGroup className="max-w-sm">
			<InputGroupAddon>
				<SearchIcon className="size-4" />
			</InputGroupAddon>
			<InputGroupInput placeholder="Search..." />
		</InputGroup>
	)
}
