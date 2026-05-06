'use client';

import { cn } from '@/utils/helpers';

import { motion } from 'framer-motion';

export default function Table({ columns, data, onRowClick, className, emptyMessage = 'No data found' }) {
  if (!data || data.length === 0) {
    return (
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="glass p-12 text-center">
        <p className="text-surface-400 text-sm">{emptyMessage}</p>
      </motion.div>
    );
  }

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className={cn('table-scroll glass overflow-hidden', className)}>
      <table className="w-full text-sm text-left">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.03]">
            {columns.map((col) => (
              <th
                key={col.key}
                className={cn(
                  'px-5 py-4 text-xs font-semibold text-surface-300 uppercase tracking-wider whitespace-nowrap',
                  col.className
                )}
                style={col.width ? { width: col.width } : undefined}
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <motion.tbody
          variants={container}
          initial="hidden"
          animate="show"
        >
          {data.map((row, idx) => (
            <motion.tr
              variants={item}
              key={row.id || row._id || idx}
              onClick={() => onRowClick?.(row)}
              className={cn(
                'border-b border-white/5 transition-colors duration-150',
                'hover:bg-white/[0.04]',
                onRowClick && 'cursor-pointer'
              )}
            >
              {columns.map((col) => (
                <td key={col.key} className={cn('px-5 py-4 text-surface-200 whitespace-nowrap', col.cellClassName)}>
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                </td>
              ))}
            </motion.tr>
          ))}
        </motion.tbody>
      </table>
    </div>
  );
}
