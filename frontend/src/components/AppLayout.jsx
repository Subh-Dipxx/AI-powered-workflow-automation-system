import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import Topbar from './Topbar.jsx';
import ToastStack from './ToastStack.jsx';

const AppLayout = () => {
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar />
        <main className="flex-1 px-6 pb-10">
          <Outlet />
        </main>
      </div>
      <ToastStack />
    </div>
  );
};

export default AppLayout;
