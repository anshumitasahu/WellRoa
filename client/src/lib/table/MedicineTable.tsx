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
        header: "Expiry Date",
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
        header: "Remaining"
    },
    {
        accessorKey: "usage",
        header: "Use Case"
    }
]