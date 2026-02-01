import { CopyIcon } from "lucide-react"

import {
	InputGroup,
	InputGroupAddon,
	InputGroupButton,
	InputGroupInput,
} from "@/components/ui/input-group"

export default function InputGroupButtonDemo() {
	return (
		<InputGroup className="max-w-sm">
			<InputGroupInput value="https://example.com" readOnly />
			<InputGroupAddon align="inline-end">
				<InputGroupButton>
					<CopyIcon className="size-4" />
				</InputGroupButton>
			</InputGroupAddon>
		</InputGroup>
	)
}
