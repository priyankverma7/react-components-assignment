import React, { useState } from "react";
import type { DataTableProps } from "./DataTable.types";
import { AiOutlineArrowUp, AiOutlineArrowDown } from "react-icons/ai";

export function DataTable<T extends { id: string | number }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");
  const [selectedRows, setSelectedRows] = useState<Set<string | number>>(new Set());

  const sortedData = React.useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      if (a[sortKey] < b[sortKey]) return sortOrder === "asc" ? -1 : 1;
      if (a[sortKey] > b[sortKey]) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });
  }, [data, sortKey, sortOrder]);

  const toggleRow = (id: string | number) => {
    const updated = new Set(selectedRows);
    if (updated.has(id)) updated.delete(id);
    else updated.add(id);
    setSelectedRows(updated);
    onRowSelect?.(data.filter((row) => updated.has(row.id)));
  };

  return (
    <div className="w-full overflow-x-auto border rounded-lg dark:border-gray-700">
      {loading ? (
        <div className="p-4 text-center text-gray-500 dark:text-gray-400">Loading...</div>
      ) : data.length === 0 ? (
        <div className="p-4 text-center text-gray-500 dark:text-gray-400">No data available</div>
      ) : (
        <table className="w-full border-collapse dark:text-gray-200">
          <thead className="bg-gray-100 dark:bg-gray-800">
            <tr>
              {selectable && <th className="p-2 border dark:border-gray-700">Select</th>}
              {columns.map((col) => (
                <th
                  key={String(col.key)}
                  className="p-2 border text-left cursor-pointer dark:border-gray-700"
                  onClick={() => {
                    if (!col.sortable) return;
                    if (sortKey === col.key) {
                      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
                    } else {
                      setSortKey(col.key);
                      setSortOrder("asc");
                    }
                  }}
                >
                  {col.header}
                  {col.sortable && sortKey === col.key && (
                    sortOrder === "asc" ? (
                      <AiOutlineArrowUp className="inline ml-1" />
                    ) : (
                      <AiOutlineArrowDown className="inline ml-1" />
                    )
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {sortedData.map((row) => (
              <tr key={String(row.id)} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                {selectable && (
                  <td className="p-2 border dark:border-gray-700">
                    <input
                      type="checkbox"
                      checked={selectedRows.has(row.id)}
                      onChange={() => toggleRow(row.id)}
                    />
                  </td>
                )}
                {columns.map((col) => (
                  <td key={String(col.key)} className="p-2 border dark:border-gray-700">
                    {String(row[col.key])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
