import { useSelector } from "react-redux";

const Header = () => {
  const { user } = useSelector((state) => state.profile);

  return (
    <header className="sticky top-0 flex items-center justify-between bg-[#161b22] px-8 py-5 shadow-md border-b border-slate-700 z-10">
      {/* Left Section */}
      <div>
        <h1 className="text-2xl font-bold text-blue-400">
          Welcome, {user?.firstName}
        </h1>
        <p className="text-sm text-slate-400">
          Human Resource Management System
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-lg font-semibold text-white shadow-md">
          {user?.firstName?.charAt(0)}
        </div>
        <div>
          <h3 className="font-semibold text-slate-200">
            {user?.firstName} {user?.lastName}
          </h3>
          <p className="text-xs text-slate-400">{user?.accountType}</p>
        </div>
      </div>
    </header>
  );
};

export default Header;
