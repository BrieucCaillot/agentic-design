import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"

export default function SpinnerButtonDemo() {
	return (
		<Button disabled>
			<Spinner />
			Loading...
		</Button>
	)
}
