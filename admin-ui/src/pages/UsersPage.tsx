import { DataTable, type Column } from '../components/DataTable';

type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
  status: 'active' | 'suspended';
  lastLogin: string;
};

const DUMMY_USERS: User[] = [
  { id: 'usr_001', name: 'Alice Cooper', email: 'alice@example.com', role: 'admin', status: 'active', lastLogin: '2 mins ago' },
  { id: 'usr_002', name: 'Bob Smith', email: 'bob@example.com', role: 'user', status: 'suspended', lastLogin: '2 weeks ago' },
  { id: 'usr_003', name: 'Charlie Davis', email: 'charlie@example.com', role: 'editor', status: 'active', lastLogin: '1 hr ago' },
  { id: 'usr_004', name: 'Diana Prince', email: 'diana@example.com', role: 'user', status: 'active', lastLogin: '10 mins ago' },
];

export function UsersPage() {
  const columns: Column<User>[] = [
    { header: 'Name', accessor: 'name', sortable: true },
    { header: 'Email', accessor: 'email', sortable: true },
    { header: 'Role', accessor: 'role', sortable: true },
    {
      header: 'Status',
      accessor: (row) => (
        <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
          row.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
        }`}>
          {row.status}
        </span>
      ),
    },
    { header: 'Last Login', accessor: 'lastLogin', sortable: true },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">User Management</h1>
          <p className="text-sm text-gray-500 mt-1">Manage platform users, roles, and status.</p>
        </div>
      </div>
      <DataTable data={DUMMY_USERS} columns={columns} searchKey="name" />
    </div>
  );
}
