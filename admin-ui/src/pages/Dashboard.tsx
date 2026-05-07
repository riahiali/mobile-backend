import { Users as UsersIcon, Activity, BellRing, Database } from 'lucide-react';

export function Dashboard() {
  const stats = [
    { title: 'Total Users', value: '+2,450', icon: UsersIcon, change: '+12.5%' },
    { title: 'Active Sessions', value: '1,200', icon: Activity, change: '+4.2%' },
    { title: 'API Requests / min', value: '45.2k', icon: Database, change: '-1.4%' },
    { title: 'Notifications Sent', value: '14,024', icon: BellRing, change: '+28.4%' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight">Dashboard Overview</h1>
          <p className="text-sm text-gray-500 mt-1">Real-time metrics from the mobile backend</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center text-blue-600">
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-xs font-semibold px-2 py-1 rounded-full ${stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                {stat.change}
              </span>
            </div>
            <div className="mt-4">
              <h2 className="text-3xl font-bold text-gray-900 tracking-tight">{stat.value}</h2>
              <p className="text-sm font-medium text-gray-500 mt-1">{stat.title}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
