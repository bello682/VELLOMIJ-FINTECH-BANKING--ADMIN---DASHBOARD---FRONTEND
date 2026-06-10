// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Sidebar from "./components/Sidebar";
// import Topbar from "./components/Topbar";

// import Dashboard from "./pages/Dashboard";
// import Customers from "./pages/Customers";
// import Transactions from "./pages/Transactions";
// import Compliance from "./pages/Compliance";

// export default function App() {
// 	return (
// 		<BrowserRouter>
// 			<div className='flex min-h-screen bg-slate-950 text-slate-100'>
// 				<Sidebar />

// 				<div className='flex-1 flex flex-col'>
// 					<Topbar />

// 					<main className='p-4 md:p-6'>
// 						<Routes>
// 							<Route path='/' element={<Dashboard />} />
// 							<Route path='/customers' element={<Customers />} />
// 							<Route path='/transactions' element={<Transactions />} />
// 							<Route path='/compliance' element={<Compliance />} />
// 						</Routes>
// 					</main>
// 				</div>
// 			</div>
// 		</BrowserRouter>
// 	);
// }

import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Menu } from "lucide-react"; // Hamburger Icon
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Transactions from "./pages/Transactions";
import Compliance from "./pages/Compliance";
import Support from "./pages/Support";
import Login from "./pages/login";

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <BrowserRouter>
      {/* 1. If NOT logged in, ONLY show the Login Screen */}
      {!isAuthenticated ? (
        <Routes>
          <Route
            path="/login"
            element={<Login onLogin={() => setIsAuthenticated(true)} />}
          />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      ) : (
        /* 2. If logged in, show your BEAUTIFUL layout exactly as you have it */
        <div className="flex min-h-screen bg-slate-950 text-slate-100 font-sans">
          <Sidebar
            isOpen={sidebarOpen}
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />

          <div className="flex-1 flex flex-col">
            <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 sticky top-0 bg-slate-950/80 backdrop-blur-md z-30">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 hover:bg-slate-800 rounded-lg"
              >
                <Menu size={24} />
              </button>

              <div className="hidden md:block font-bold text-slate-400">
                Control Panel
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold">Admin Account</p>
                  <p className="text-[10px] text-emerald-500">Connected</p>
                </div>
                <div className="w-9 h-9 rounded-full bg-emerald-500 border-2 border-slate-900 shadow-lg shadow-emerald-500/20" />
              </div>
            </header>

            <main className="p-6 max-w-7xl mx-auto w-full">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/customers" element={<Customers />} />
                <Route path="/transactions" element={<Transactions />} />
                <Route path="/compliance" element={<Compliance />} />
                <Route path="/support" element={<Support />} />
              </Routes>
            </main>
          </div>
        </div>
      )}
    </BrowserRouter>
  );
}
