import type { ColumnDef } from "@tanstack/react-table";
import type { Medicines } from "../../types/types";

export const columns: ColumnDef<Medicines>[] = [
    {
        accessorKey: "id",
        header: "ID"
    },
    {
        accessorKey: "name",
        header: "Name"
    },
    {
        accessorKey: "genericName",
        header: "Generic Name"
    },
    {
        accessorKey: "dateOfExpiry",
        header: "Expiry",
        cell: ({ getValue }) => {
            return new Date(getValue<string>()).toLocaleDateString("en-GB", {
                day: "2-digit",
                month: "short",
                year: "numeric",
            });
        },
    },
    {
        accessorKey: "remainingQuantity",
        header: "Remaining",
        cell: ({row}) => (
            <div>
                {row.original.remainingQuantity}/{row.original.initialQuantity}
            </div>
        )
    },
    {
        accessorKey: "usage",
        header: "Use Case"
    },
    {
        accessorKey: "ongoingMedicines",
        header: "Used by",
        cell: ({ row }) => {
            const medicines = row.original.ongoingMedicines

            return medicines.map((meds) => (
                meds.healthProfile?.name
            ))
        }
    }
]