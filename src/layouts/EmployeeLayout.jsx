import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";
import Header from "../components/common/Header";

const EmployeeLayout = () => {
  return (
    <div className="flex h-screen bg-[#0d1117] text-slate-200">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 w-64">
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="ml-64 flex flex-col flex-1 overflow-hidden">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-8 bg-[#0d1117] rounded-tl-3xl shadow-inner">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default EmployeeLayout;
