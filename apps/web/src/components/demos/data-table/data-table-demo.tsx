"use client"

import { ColumnDef } from "@tanstack/react-table"

import {
	DataTable,
	DataTableColumnHeader,
	getSelectColumn,
} from "@/components/ui/data-table"

type Payment = {
	id: string
	amount: number
	status: "pending" | "processing" | "success" | "failed"
	email: string
}

const data: Payment[] = [
	{
		id: "m5gr84i9",
		amount: 316,
		status: "success",
		email: "ken99@example.com",
	},
	{
		id: "3u1reuv4",
		amount: 242,
		status: "success",
		email: "abe45@example.com",
	},
	{
		id: "derv1ws0",
		amount: 837,
		status: "processing",
		email: "monserrat44@example.com",
	},
	{
		id: "5kma53ae",
		amount: 874,
		status: "success",
		email: "silas22@example.com",
	},
	{
		id: "bhqecj4p",
		amount: 721,
		status: "failed",
		email: "carmella@example.com",
	},
]

const columns: ColumnDef<Payment>[] = [
	getSelectColumn<Payment>(),
	{
		accessorKey: "status",
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title="Status" />
		),
		cell: ({ row }) => (
			<div className="capitalize">{row.getValue("status")}</div>
		),
	},
	{
		accessorKey: "email",
		header: ({ column }) => (
			<DataTableColumnHeader column={column} title="Email" />
		),
		cell: ({ row }) => <div className="lowercase">{row.getValue("email")}</div>,
	},
	{
		accessorKey: "amount",
		header: ({ column }) => (
			<DataTableColumnHeader
				column={column}
				title="Amount"
				className="text-right"
			/>
		),
		cell: ({ row }) => {
			const amount = parseFloat(row.getValue("amount"))
			const formatted = new Intl.NumberFormat("en-US", {
				style: "currency",
				currency: "USD",
			}).format(amount)
			return <div className="text-right font-medium">{formatted}</div>
		},
	},
]

export default function DataTableDemo() {
	return (
		<DataTable
			columns={columns}
			data={data}
			searchKey="email"
			searchPlaceholder="Filter emails..."
		/>
	)
}
