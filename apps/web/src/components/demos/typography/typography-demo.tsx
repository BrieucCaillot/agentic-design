import {
	TypographyH1,
	TypographyH2,
	TypographyH3,
	TypographyH4,
	TypographyP,
	TypographyBlockquote,
	TypographyList,
} from "@/components/ui/typography"

export default function TypographyDemo() {
	return (
		<div className="space-y-4">
			<TypographyH1>Heading 1</TypographyH1>
			<TypographyH2>Heading 2</TypographyH2>
			<TypographyH3>Heading 3</TypographyH3>
			<TypographyH4>Heading 4</TypographyH4>
			<TypographyP>
				This is a paragraph of text demonstrating the typography component.
			</TypographyP>
			<TypographyBlockquote>
				This is a blockquote for highlighting important information.
			</TypographyBlockquote>
			<TypographyList>
				<li>First item</li>
				<li>Second item</li>
				<li>Third item</li>
			</TypographyList>
		</div>
	)
}
