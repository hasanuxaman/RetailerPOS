
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";

import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";

import Dashboard from "./pages/dashboard/Dashboard";
import DemoPage from "./pages/DemoPage/DemoPage";
import Product from "./pages/products/Product";
import Login from "./pages/Auth/Login";

// Public Layout
function PublicLayout() {
    return <Outlet />;
}

// Private Layout
function PrivateLayout() {
    const token = sessionStorage.getItem("accessToken");

    if (!token) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="min-h-screen bg-slate-50 flex">
            <Sidebar />

            <div className="flex-1 min-w-0">
                <Header />

                <main className="flex-1">
                    <Outlet />
                </main>

                <footer className="bg-white border-t border-gray-200 py-4 px-6">
                    <p className="text-center text-sm text-gray-500">
                        © 2026 RetailerPOS. All rights reserved.
                    </p>
                </footer>
            </div>
        </div>
    );
}

// Main App
function App() {
    return (
        <BrowserRouter>
            <Routes>
                {/* Public Routes */}
                <Route element={<PublicLayout />}>
                    <Route path="/" element={<Login />} />
                </Route>

                {/* Private Routes */}
                <Route element={<PrivateLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/demo" element={<DemoPage />} />
                    <Route path="/products" element={<Product />} />
                </Route>

                {/* Unknown Route */}
                <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;
