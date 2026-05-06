'use client';

import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import { formatDate, truncate, getScheduleStatus } from '@/utils/helpers';

export default function ContentTable({ data = [], onRowClick, showTeacher = false, actions }) {
  const columns = [
    {
      key: 'title',
      label: 'Title',
      render: (val) => (
        <span className="font-medium text-white">{truncate(val, 40)}</span>
      ),
    },
    {
      key: 'subject',
      label: 'Subject',
      render: (val) => <span className="text-surface-300">{val}</span>,
    },
    ...(showTeacher
      ? [
          {
            key: 'teacherName',
            label: 'Teacher',
            render: (val) => <span className="text-surface-300">{val || '—'}</span>,
          },
        ]
      : []),
    {
      key: 'status',
      label: 'Status',
      render: (val) => <Badge status={val} />,
    },
    {
      key: 'scheduleStatus',
      label: 'Schedule',
      render: (_, row) => {
        const schedule = getScheduleStatus(row.startTime, row.endTime);
        return schedule ? <Badge label={schedule.label} variant={schedule.color} /> : <span className="text-surface-400">—</span>;
      },
    },
    {
      key: 'startTime',
      label: 'Start',
      render: (val) => <span className="text-xs text-surface-400">{formatDate(val)}</span>,
    },
    {
      key: 'endTime',
      label: 'End',
      render: (val) => <span className="text-xs text-surface-400">{formatDate(val)}</span>,
    },
    ...(actions
      ? [
          {
            key: '_actions',
            label: 'Actions',
            render: (_, row) => actions(row),
          },
        ]
      : []),
  ];

  return (
    <Table
      columns={columns}
      data={data}
      onRowClick={onRowClick}
      emptyMessage="No content found"
    />
  );
}
