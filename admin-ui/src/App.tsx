import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './pages/Dashboard';
import { UsersPage } from './pages/UsersPage';
import { ActivityFeed } from './pages/ActivityFeed';
import { ApiLogs } from './pages/ApiLogs';

function Placeholder({ title }: { title: string }) {
  return (
    <div className="flex h-[60vh] items-center justify-center border-2 border-dashed border-gray-200 rounded-xl bg-gray-50/50">
      <div className="text-center space-y-2">
        <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
        <p className="text-gray-500 text-sm">This page is under construction.</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="users" element={<UsersPage />} />
          <Route path="feed" element={<ActivityFeed />} />
          <Route path="notifications" element={<Placeholder title="Notification Logs" />} />
          <Route path="api-logs" element={<ApiLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

