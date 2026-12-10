import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import DemoPage from "./pages/DemoPage/DemoPage";
import Product from "./pages/products/Product";

import ProtectedRoute from "./routes/ProtectedRoute";
import PrivateLayout from "./components/layout/PrivateLayout";
import ProductEntry from "./pages/products/ProductEntry";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public Route */}
                <Route path="/" element={<Login />} />

                {/* Protected Routes */}
                <Route element={<ProtectedRoute />}>
                    <Route element={<PrivateLayout />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/products" element={<Product /> } />
                        <Route path="/products/ProductEntry" element={<ProductEntry />} />
                        <Route path="/demo" element={<DemoPage />} />
                    </Route>
                </Route>

                {/* Unknown Route */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;