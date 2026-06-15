import React from "react";
import AppRoutes from "./routes/AppRoutes";

export default function App() {
  return (
    <div className="min-h-screen bg-[#0d1117] text-slate-200">
      <div className="relative flex flex-col min-h-screen">

        {/* Ambient orbs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-32 -right-32 w-[480px] h-[480px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)" }} />
          <div className="absolute -bottom-32 -left-32 w-[400px] h-[400px] rounded-full"
            style={{ background: "radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)" }} />
        </div>

        <main className="relative z-10 flex-1">
          <AppRoutes />
        </main>
      </div>
    </div>
  );
} 