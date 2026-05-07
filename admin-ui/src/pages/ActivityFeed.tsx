import { useMemo } from 'react';
import { DataTable, type Column } from '../components/DataTable';

type Activity = {
  id: string;
  user: string;
  action: string;
  target: string;
  timestamp: string;
};

export function ActivityFeed() {
  const data: Activity[] = useMemo(() => {
    return Array.from({ length: 600 }).map((_, i) => ({
      id: `act_${i}`,
      user: `User ${Math.floor(Math.random() * 100)}`,
      action: ['Logged in', 'Updated profile', 'Created post', 'Deleted comment', 'Changed password'][Math.floor(Math.random() * 5)],
      target: `Resource ${Math.floor(Math.random() * 50)}`,
      timestamp: new Date(Date.now() - Math.floor(Math.random() * 10000000000)).toISOString(),
    }));
  }, []);

  const columns: Column<Activity>[] = [
    { header: 'ID', accessor: 'id', sortable: true },
    { header: 'User', accessor: 'user', sortable: true },
    { header: 'Action', accessor: 'action', sortable: true },
    { header: 'Target', accessor: 'target', sortable: true },
    { header: 'Timestamp', accessor: 'timestamp', sortable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Activity Feed</h1>
          <p className="text-sm text-gray-500 mt-1">Monitoring user activities across the platform (Testing 500+ rows smoothly).</p>
        </div>
      </div>
      <DataTable data={data} columns={columns} searchKey="user" />
    </div>
  );
}
