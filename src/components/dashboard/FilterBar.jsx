'use client';

import { Search, Filter } from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/utils/helpers';

export default function FilterBar({
  searchValue = '',
  onSearchChange,
  statusFilter = '',
  onStatusChange,
  placeholder = 'Search content…',
  className,
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: -10 }} 
      animate={{ opacity: 1, y: 0 }} 
      transition={{ delay: 0.1, duration: 0.3 }}
      className={cn('flex flex-col sm:flex-row items-stretch sm:items-center gap-3', className)}
    >
      {/* Search */}
      <div className="relative flex-1">
        <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
        <input
          type="text"
          placeholder={placeholder}
          value={searchValue}
          onChange={(e) => onSearchChange?.(e.target.value)}
          className="field pl-10"
          aria-label="Search"
        />
      </div>

      {/* Status filter */}
      {onStatusChange && (
        <div className="relative">
          <Filter size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-surface-400" />
          <select
            value={statusFilter}
            onChange={(e) => onStatusChange(e.target.value)}
            className="field pl-10 pr-8 appearance-none cursor-pointer min-w-[160px]"
            aria-label="Filter by status"
          >
            <option value="" className="bg-surface-800">All Status</option>
            <option value="pending" className="bg-surface-800">Pending</option>
            <option value="approved" className="bg-surface-800">Approved</option>
            <option value="rejected" className="bg-surface-800">Rejected</option>
          </select>
        </div>
      )}
    </motion.div>
  );
}
