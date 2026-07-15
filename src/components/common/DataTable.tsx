import type { ReactNode } from "react";
import "./DataTable.css";

export interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  mono?: boolean; // render this column's value in monospace (ids, prices, VINs, plates)
}

export default function DataTable<T>({
  columns,
  data,
  loading,
  emptyMessage = "No records yet.",
  onEdit,
  onDelete,
}: {
  columns: Column<T>[];
  data: T[];
  loading: boolean;
  emptyMessage?: string;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
}) {
  if (loading) {
    return <div className="data-table__state">Loading data…</div>;
  }

  if (data.length === 0) {
    return <div className="data-table__state">{emptyMessage}</div>;
  }

  return (
    <div className="data-table__wrap">
      <table className="data-table">
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.header}>{col.header}</th>
            ))}
            {(onEdit || onDelete) && <th className="data-table__actions-col">Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => (
                <td key={col.header} className={col.mono ? "mono" : undefined}>
                  {col.render(row)}
                </td>
              ))}
              {(onEdit || onDelete) && (
                <td className="data-table__actions-col">
                  <div className="data-table__actions">
                    {onEdit && (
                      <button className="btn btn--ghost" onClick={() => onEdit(row)}>
                        Edit
                      </button>
                    )}
                    {onDelete && (
                      <button className="btn btn--danger-ghost" onClick={() => onDelete(row)}>
                        Delete
                      </button>
                    )}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}