import { Plus } from "lucide-react";
import { useGetHealthProfile } from "../../utils/GetHealthProfile";
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";
import { columns } from "../../lib/table/HealthProfile";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function TableHealthProfile() {
    const [globalFilter, setGlobalFilter] = useState("");
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

    const navigate = useNavigate();

    const { data: HealthProfileResponse } = useGetHealthProfile();

    const HealthProfile = HealthProfileResponse?.data ?? []

    const table = useReactTable({
        data: HealthProfile,
        columns,
        state: {
            globalFilter,
            pagination
        },
        onGlobalFilterChange: setGlobalFilter,
        onPaginationChange: setPagination,
        getCoreRowModel: getCoreRowModel(),
        getFilteredRowModel: getFilteredRowModel(),
        getPaginationRowModel: getPaginationRowModel(),
    })
    return (
        <div className="p-4">
            <h1 className="text-lg font-semibold">Members</h1>

            <div className="flex justify-between items-center mt-4">
                <input
                    type="text"
                    className="outline-0 border border-[#dfe6d7] p-2 rounded-md text-sm"
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    placeholder="Search Members"
                />
                <button
                    className="flex items-center bg-[#d7ecd9] p-2 rounded-md gap-2"
                    onClick={() => navigate("/createHealthProfile")}
                >
                    <Plus size={16} />
                    <p className="text-sm">Add Members</p>
                </button>
            </div>

            <div className="mt-8">
                <table className="w-full border-separate border-spacing-0">
                    <thead>
                        {table.getHeaderGroups().map(group => (
                            <tr
                                key={group.id}
                                className="text-md text-left text-[#122100]"
                            >
                                {group.headers.map(headers => (
                                    <th
                                        key={headers.id}
                                        className="p-3 bg-[#d7ecd9]"
                                    >
                                        {flexRender(headers.column.columnDef.header, headers.getContext())}

                                    </th>
                                ))}
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr
                                key={row.id}
                                className="text-sm hover:bg-[#f2f8ed]"
                                onClick={() => navigate('/healthProfile/id')}
                            >
                                {row.getVisibleCells().map(cell => (
                                    <td
                                        key={cell.id}
                                        className="p-3 border-b-2 border-[#f2f7ec]"
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}