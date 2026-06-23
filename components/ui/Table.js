import React from 'react';

export default function Table({ columns, data, emptyMessage = 'No data available' }) {
  return (
    <div className="w-full overflow-x-auto rounded-xl border border-border-custom bg-bg-secondary shadow-sm">
      <table className="w-full text-left border-collapse text-xs">
        <thead>
          <tr className="border-b border-border-custom bg-bg-primary/50 text-[10px] uppercase font-bold text-text-secondary tracking-wider">
            {columns.map((col, idx) => (
              <th 
                key={idx} 
                className={`p-3.5 ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                style={{ width: col.width || 'auto' }}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border-custom/50 font-mono text-text-primary">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="p-8 text-center text-text-secondary italic">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr 
                key={rowIdx} 
                className="hover:bg-bg-primary/30 transition-colors"
              >
                {columns.map((col, colIdx) => {
                  const val = row[col.accessor];
                  return (
                    <td 
                      key={colIdx} 
                      className={`p-3.5 ${col.align === 'right' ? 'text-right' : col.align === 'center' ? 'text-center' : 'text-left'}`}
                    >
                      {col.render ? col.render(val, row) : val}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
