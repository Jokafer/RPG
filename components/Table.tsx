import { ReactNode } from "react";

export const Table = ({
  headers,
  rows,
  footer
}: {
  headers: string[];
  rows: ReactNode;
  footer?: ReactNode;
}) => (
  <div className="overflow-hidden rounded-2xl border border-white/10">
    <table className="min-w-full text-sm">
      <thead className="bg-white/5 text-left text-xs uppercase text-muted">
        <tr>
          {headers.map((header) => (
            <th key={header} className="px-4 py-3 font-medium">
              {header}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-white/10">{rows}</tbody>
      {footer ? <tfoot className="bg-white/5">{footer}</tfoot> : null}
    </table>
  </div>
);
