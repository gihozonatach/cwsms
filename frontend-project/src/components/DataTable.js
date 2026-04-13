import React from "react";

function DataTable({ columns, rows, onEdit, onDelete }) {
  return (
    <div className="overflow-x-auto rounded bg-white shadow">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-2 text-left text-sm font-semibold text-gray-700">
                {column.label}
              </th>
            ))}
            {(onEdit || onDelete) && <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Actions</th>}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {!rows.length && (
            <tr>
              <td className="px-4 py-3 text-sm text-gray-500" colSpan={columns.length + 1}>
                No data available.
              </td>
            </tr>
          )}
          {rows.map((row, index) => (
            <tr key={row.id || index}>
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-2 text-sm text-gray-700">
                  {row[column.key]}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="px-4 py-2 text-sm">
                  {onEdit && (
                    <button
                      className="mr-2 rounded bg-yellow-500 px-3 py-1 text-white hover:bg-yellow-600"
                      onClick={() => onEdit(row)}
                    >
                      Edit
                    </button>
                  )}
                  {onDelete && (
                    <button
                      className="rounded bg-red-600 px-3 py-1 text-white hover:bg-red-700"
                      onClick={() => onDelete(row)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DataTable;
