"use client"

import {
	HomeIcon,
	InboxIcon,
	CalendarIcon,
	SearchIcon,
	SettingsIcon,
} from "lucide-react"

import {
	Sidebar,
	SidebarContent,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem,
	SidebarProvider,
	SidebarTrigger,
} from "@/components/ui/sidebar"

const items = [
	{ title: "Home", icon: HomeIcon },
	{ title: "Inbox", icon: InboxIcon },
	{ title: "Calendar", icon: CalendarIcon },
	{ title: "Search", icon: SearchIcon },
	{ title: "Settings", icon: SettingsIcon },
]

export default function SidebarDemo() {
	return (
		<div className="relative h-[400px] w-full overflow-hidden rounded-lg border [transform:translateZ(0)]">
			<SidebarProvider className="min-h-full">
				<Sidebar>
					<SidebarHeader>
						<SidebarTrigger />
					</SidebarHeader>
					<SidebarContent>
						<SidebarGroup>
							<SidebarGroupLabel>Application</SidebarGroupLabel>
							<SidebarGroupContent>
								<SidebarMenu>
									{items.map((item) => (
										<SidebarMenuItem key={item.title}>
											<SidebarMenuButton>
												<item.icon />
												<span>{item.title}</span>
											</SidebarMenuButton>
										</SidebarMenuItem>
									))}
								</SidebarMenu>
							</SidebarGroupContent>
						</SidebarGroup>
					</SidebarContent>
				</Sidebar>
				<main className="flex-1 p-4">
					<p className="text-muted-foreground">Main content area</p>
				</main>
			</SidebarProvider>
		</div>
	)
}
