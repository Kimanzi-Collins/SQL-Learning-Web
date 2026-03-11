import { motion } from 'framer-motion';
import type { TableData } from '../data/sqlCommands';

interface VisualTableProps {
  data: TableData;
  accentColor?: string;
  label?: string;
}

export default function VisualTable({ data, accentColor = '#6366f1', label }: VisualTableProps) {
  const { tableName, columns, rows, highlight, deleted, added } = data;

  if (columns.length === 0 && rows.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="rounded-xl border-2 border-dashed border-gray-600 p-8 text-center"
      >
        {label && (
          <div className="text-xs font-semibold text-gray-400 mb-2 uppercase tracking-wider">{label}</div>
        )}
        <div className="text-lg font-semibold text-gray-400">{tableName}</div>
        <div className="text-sm text-gray-500 mt-1">No data / Table removed</div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="rounded-xl overflow-hidden border border-gray-700/50 shadow-lg"
    >
      {label && (
        <div className="text-xs font-semibold text-gray-400 px-4 pt-3 uppercase tracking-wider">{label}</div>
      )}
      <div
        className="px-4 py-2.5 text-sm font-bold flex items-center gap-2"
        style={{ backgroundColor: `${accentColor}15`, color: accentColor }}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
        {tableName}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-700/50" style={{ backgroundColor: `${accentColor}08` }}>
              {columns.map((col, i) => (
                <th
                  key={i}
                  className="px-4 py-2.5 text-left text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                  style={{
                    color: highlight?.includes(i) ? accentColor : '#9ca3af',
                    backgroundColor: highlight?.includes(i) ? `${accentColor}10` : 'transparent',
                  }}
                >
                  {col}
                  {highlight?.includes(i) && (
                    <span className="ml-1 text-[10px]">●</span>
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-6 text-center text-gray-500 italic">
                  Empty table — no rows
                </td>
              </tr>
            ) : (
              rows.map((row, rowIdx) => {
                const isAdded = added?.includes(rowIdx);
                const isDeleted = deleted?.includes(rowIdx);
                const isHighlighted = highlight?.includes(rowIdx);

                return (
                  <motion.tr
                    key={rowIdx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: rowIdx * 0.05 }}
                    className="border-b border-gray-800/50 transition-colors"
                    style={{
                      backgroundColor: isAdded
                        ? '#10b98110'
                        : isDeleted
                        ? '#ef444410'
                        : isHighlighted
                        ? `${accentColor}08`
                        : 'transparent',
                    }}
                  >
                    {row.map((cell, cellIdx) => (
                      <td
                        key={cellIdx}
                        className="px-4 py-2.5 whitespace-nowrap"
                        style={{
                          color: cell === null ? '#6b7280' : '#e5e7eb',
                        }}
                      >
                        <div className="flex items-center gap-1.5">
                          {isAdded && cellIdx === 0 && (
                            <span className="text-emerald-400 text-xs">+</span>
                          )}
                          {isDeleted && cellIdx === 0 && (
                            <span className="text-red-400 text-xs">−</span>
                          )}
                          {cell === null ? (
                            <span className="italic text-gray-600 bg-gray-800 px-1.5 py-0.5 rounded text-xs">NULL</span>
                          ) : (
                            String(cell)
                          )}
                        </div>
                      </td>
                    ))}
                  </motion.tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
      {rows.length > 0 && (
        <div className="px-4 py-1.5 text-xs text-gray-500 border-t border-gray-800/50 bg-gray-900/50">
          {rows.length} row{rows.length !== 1 ? 's' : ''} returned
        </div>
      )}
    </motion.div>
  );
}
