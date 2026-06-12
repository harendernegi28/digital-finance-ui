import React from 'react';

/**
 * Table — data table. Pass `columns` (array of {key,label,align,numeric,render}) and `rows`.
 * `render(row)` returns cell content; omit to print row[col.key].
 */
export function Table({ columns = [], rows = [], hover = true, compact = false, getRowKey, className = '', ...rest }) {
  const tClasses = [
    'hn-table',
    hover ? 'hn-table--hover' : '',
    compact ? 'hn-table--compact' : '',
  ].filter(Boolean).join(' ');
  return (
    <div className={['hn-table-wrap', className].filter(Boolean).join(' ')} {...rest}>
      <table className={tClasses}>
        <thead>
          <tr>
            {columns.map(col => (
              <th key={col.key} className={col.numeric ? 'hn-table__num' : ''} style={col.width ? { width: col.width } : undefined}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={getRowKey ? getRowKey(row, i) : i}>
              {columns.map(col => (
                <td key={col.key} className={col.numeric ? 'hn-table__num' : ''}>
                  {col.render ? col.render(row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
