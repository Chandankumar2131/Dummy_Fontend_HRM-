import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  FaUser,
  FaUserCheck,
  FaCoffee,
  FaUmbrellaBeach,
  FaClipboardList,
  FaMoneyBillWave,
} from "react-icons/fa";

import { getEmployeeDashboard } from "../../services/oprations/dashboardAPI";

export default function Dashboard() {
  const dispatch = useDispatch();

  const { employeeDashboard, loading } = useSelector(
    (state) => state.dashboard
  );

  useEffect(() => {
    dispatch(getEmployeeDashboard());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-white text-xl">
        Loading Dashboard...
      </div>
    );
  }

  if (!employeeDashboard) {
    return (
      <div className="flex justify-center items-center h-[70vh] text-red-400 text-xl">
        Dashboard data not found
      </div>
    );
  }

  const {
    employee,
    attendance,
    activeBreak,
    leaves,
    totalSubmissions,
    latestPayroll,
  } = employeeDashboard;

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold text-white">
        Welcome,
        {" "}
        {employee.firstName}
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-blue-400 font-semibold">
            <FaUser />
            Employee
          </h3>

          <p className="mt-4 text-xl font-bold">
            {employee.firstName} {employee.lastName}
          </p>

          <p>{employee.employeeId}</p>

          <p>{employee.department}</p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-green-400 font-semibold">
            <FaUserCheck />
            Today's Attendance
          </h3>

          <p className="mt-4">
            Status :
            {" "}
            {attendance?.status || "Not Checked In"}
          </p>

          <p>
            Check In :
            {" "}
            {attendance?.checkIn || "--"}
          </p>

          <p>
            Check Out :
            {" "}
            {attendance?.checkOut || "--"}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-yellow-400 font-semibold">
            <FaCoffee />
            Break Status
          </h3>

          <p className="mt-4">
            {activeBreak ? "On Break" : "Working"}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-pink-400 font-semibold">
            <FaUmbrellaBeach />
            Leave Summary
          </h3>

          <p className="mt-4">
            Total :
            {" "}
            {leaves.total}
          </p>

          <p>
            Approved :
            {" "}
            {leaves.approved}
          </p>

          <p>
            Pending :
            {" "}
            {leaves.pending}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-indigo-400 font-semibold">
            <FaClipboardList />
            Total Submissions
          </h3>

          <p className="mt-4 text-4xl font-bold">
            {totalSubmissions}
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h3 className="flex items-center gap-2 text-purple-400 font-semibold">
            <FaMoneyBillWave />
            Latest Payroll
          </h3>

          {latestPayroll ? (
            <>
              <p className="mt-4 text-2xl font-bold">
                ₹ {latestPayroll.netSalary}
              </p>

              <p>
                {latestPayroll.month}/{latestPayroll.year}
              </p>
            </>
          ) : (
            <p className="mt-4">
              No Payroll Available
            </p>
          )}
        </div>

      </div>

    </div>
  );
}