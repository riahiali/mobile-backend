import { useMemo } from 'react';
import { DataTable, type Column } from '../components/DataTable';

type ApiLog = {
  id: string;
  method: string;
  endpoint: string;
  status: number;
  duration: number;
  ip: string;
};

export function ApiLogs() {
  const data: ApiLog[] = useMemo(() => {
    return Array.from({ length: 1000 }).map((_, i) => ({
      id: `log_${i}`,
      method: ['GET', 'POST', 'PUT', 'DELETE'][Math.floor(Math.random() * 4)],
      endpoint: ['/api/users', '/api/posts', '/api/auth/login', '/api/activities', '/ws/notifications'][Math.floor(Math.random() * 5)],
      status: [200, 201, 400, 401, 403, 404, 500][Math.floor(Math.random() * 7)],
      duration: Math.floor(Math.random() * 500),
      ip: `192.168.1.${Math.floor(Math.random() * 255)}`,
    }));
  }, []);

  const columns: Column<ApiLog>[] = [
    { header: 'ID', accessor: 'id', sortable: true },
    { header: 'Method', accessor: 'method', sortable: true },
    { header: 'Endpoint', accessor: 'endpoint', sortable: true },
    {
      header: 'Status',
      accessor: (row) => (
        <span className={`px-2 py-1 rounded text-xs font-semibold ${
          row.status >= 200 && row.status < 300 ? 'bg-green-100 text-green-700' :
          row.status >= 400 && row.status < 500 ? 'bg-yellow-100 text-yellow-700' :
          'bg-red-100 text-red-700'
        }`}>
          {row.status}
        </span>
      ),
      sortable: true
    },
    { header: 'Duration (ms)', accessor: 'duration', sortable: true },
    { header: 'IP', accessor: 'ip', sortable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">API Monitoring Panel</h1>
          <p className="text-sm text-gray-500 mt-1">Reviewing raw access logs (Testing 1000 records smoothly).</p>
        </div>
      </div>
      <DataTable data={data} columns={columns} searchKey="endpoint" />
    </div>
  );
}
