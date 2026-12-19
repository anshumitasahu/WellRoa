import { ArrowLeft, EllipsisVertical, Plus, Trash } from "lucide-react";
import { useGetMedicinesQuery } from "../../utils/GetMedicines"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable } from "@tanstack/react-table";
import { columns } from "../../lib/table/MedicineTable"
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { MedicineUpdateQuery } from "../../types/types";
import axios from "axios";
import { API_ROUTES } from "../../lib/api";

export default function MedicineInventory() {
    const [globalFilter, setGlobalFilter] = useState("");
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

    const { data: getMedicinesResponse, isLoading, isError } = useGetMedicinesQuery();
    const medicine = getMedicinesResponse?.data ?? []

    const table = useReactTable({
        data: medicine,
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

    const [remainingQuantity, setRemainingQuantity] = useState<number>(0)
    const [initialQuantity, setInitialQuantity] = useState<number>(1);


    const queryClient = useQueryClient();

    const navigate = useNavigate();

    const updateMeds = useMutation({
        mutationFn: async (data: MedicineUpdateQuery) => {
            const res = await axios.patch<Response>(API_ROUTES.MEDICINE.UPDATE, data, {
                withCredentials: true
            });
            return res.data;
        },
        onSuccess: () => {
            alert("MEDICINE updated successfully");

            queryClient.invalidateQueries({
                queryKey: ["get-Meds"]
            })
        }
    })

    const handleUpdateMedicine = () => {
        updateMeds.mutate({
            remainingQuantity,
            initialQuantity
        })
    }

    if (isLoading) {
        return <p>Loading..</p>
    }

    if (isError) {
        return <p>Error in fetching medicines</p>
    }

    return (
        <div className="p-4">
            <div className="flex gap-3 items-center">
                <ArrowLeft
                    size={22}
                    onClick={() => navigate(-1)}
                />
                <h1 className="text-lg font-semibold">Medicine Inventory</h1>
            </div>
            <div className="flex justify-between items-center mt-4">
                <input
                    className="outline-0 border border-[#dfe6d7] p-2 rounded-md text-sm"
                    type="text"
                    value={globalFilter}
                    onChange={(e) => setGlobalFilter(e.target.value)}
                    placeholder="Search Medicines"
                />
                <button
                    className="flex items-center bg-[#d7ecd9] p-2 rounded-md gap-2"
                    onClick={() => navigate("/createMed")}
                >
                    <Plus size={16} />
                    <p className="text-sm">Add Medicines</p>
                </button>
            </div>
            <div className="mt-8  ">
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
                                <th className="p-3 bg-[#d7ecd9] w-10" />
                                <th className="p-3 bg-[#d7ecd9] w-10" />
                            </tr>
                        ))}
                    </thead>
                    <tbody>
                        {table.getRowModel().rows.map(row => (
                            <tr
                                key={row.id}
                                className="text-sm hover:bg-[#f2f8ed]"
                            >
                                {row.getVisibleCells().map(cell => (
                                    <td
                                        key={cell.id}
                                        className="p-3 border-b-2 border-[#f2f7ec]"
                                    >
                                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                    </td>
                                ))}
                                <td
                                    className="p-3 border-b-2 border-[#f2f7ec] cursor-pointer text-right text-neutral-500 hover:text-black"
                                >
                                    <EllipsisVertical size={16} />
                                </td>
                                <td
                                    className="p-3 border-b-2 border-[#f2f7ec] cursor-pointer text-right text-neutral-500 hover:text-red-500"
                                >
                                    <Trash size={18} />
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="flex justify-between mt-10">
                    <div className="flex items-center gap-2 text-sm">
                        <span>Rows per page:</span>

                        <select
                            value={pagination.pageSize}
                            onChange={e =>
                                table.setPageSize(Number(e.target.value))
                            }
                            className="border border-gray-200 rounded-md p-1 outline-none"
                        >
                            {[5, 10, 20, 50].map(size => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="flex items-center gap-2">

                        <button
                            onClick={() => table.setPageIndex(0)}
                            disabled={!table.getCanPreviousPage()}
                            className="px-2 py-1 border border-neutral-700 text-sm rounded-md disabled:opacity-50"
                        >
                            {"<<"}
                        </button>

                        <button
                            onClick={() => table.previousPage()}
                            disabled={!table.getCanPreviousPage()}
                            className="px-2.5 py-1 border border-neutral-700 text-sm rounded-md disabled:opacity-50"
                        >
                            &lt;
                        </button>

                        <span className="text-xs text-gray-600">
                            Page{" "} {table.getState().pagination.pageIndex + 1} {" "}of{" "} {Math.max(table.getPageCount(), 1)}
                        </span>

                        <button
                            onClick={() => table.nextPage()}
                            disabled={!table.getCanNextPage()}
                            className="px-2.5 py-1 border border-neutral-700 text-sm rounded-md disabled:opacity-50"
                        >
                            &gt;
                        </button>

                        <button
                            onClick={() =>
                                table.setPageIndex(table.getPageCount() - 1)
                            }
                            disabled={!table.getCanNextPage()}
                            className="px-2 py-1 border border-neutral-700 text-sm rounded-md disabled:opacity-50"
                        >
                            {">>"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}