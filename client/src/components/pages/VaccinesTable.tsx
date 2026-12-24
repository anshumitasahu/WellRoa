import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { Vaccine, VaccineQueryResponse } from "../../types/types"
import { API_ROUTES } from "../../lib/api"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { flexRender, getCoreRowModel, getFilteredRowModel, getPaginationRowModel, useReactTable, type ColumnDef } from "@tanstack/react-table"
import { ArrowLeft } from "lucide-react"

export const useGetVaccine = () => {
  return useQuery({
    queryKey: ["get-vaccines"],
    queryFn: async () => {
      const res = await axios.get<VaccineQueryResponse>(API_ROUTES.VACCINES.GET, {
        withCredentials: true
      });
      return res.data
    }
  })
}

export default function VaccinesTable() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 })

  const navigate = useNavigate();
  const { data, isLoading, isError } = useGetVaccine();

  const vaccine = data?.data ?? []

  const columns: ColumnDef<Vaccine>[] = [
    {
      accessorKey: "name",
      header: "Name"
    },
    {
      accessorKey: "takingFor",
      header: "Cause",
    },
    {
      id: "healthProfile",
      header: "To be Taken By",
      cell: ({ row }) => {
        const person = row.original.healthProfile
        return person.name
      }
    },
    {
      id: "completed",
      header: "Dose Taken",
      cell: ({ row }) => {
        const doses = row.original.vaccineDoses ?? [];
        const completed = doses.filter((dose) => dose.takenAt !== null).length
        return <div>
          {completed} / {doses.length}
        </div>
      },
    },
    {
      id: "nextDose",
      header: "Next Dose",
      cell: ({ row }) => {
        const doses = row.original.vaccineDoses ?? [];
        const pendingDoses = doses.filter((dose) => dose.takenAt === null);
        const nextDose = pendingDoses[0]

        return nextDose?.scheduledDate
          ? new Date(nextDose.scheduledDate).toLocaleDateString()
          : "—";
      }
    }
  ]

  const table = useReactTable({
    data: vaccine,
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

  if (isLoading) {
    return <p>Loading...</p>
  }

  if (isError) {
    return <p>Error fetching vaccines</p>
  }

  return (
    <div className="p-4">
      <div className="flex gap-3 items-center">
        <ArrowLeft
          size={22}
          onClick={() => navigate("/home")}
        />
        <h1 className="text-lg font-semibold">Vaccine</h1>
      </div>

      <input
        type="text"
        className="outline-0 border border-[#dfe6d7] p-2 rounded-md text-sm mt-4"
        value={globalFilter}
        onChange={(e) => setGlobalFilter(e.target.value)}
        placeholder="Search Members"
      />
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