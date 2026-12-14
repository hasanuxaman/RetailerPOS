import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Dashboard from "./pages/dashboard/Dashboard";
import DemoPage from "./pages/DemoPage/DemoPage";
import Product from "./pages/products/Product";
import ProductEntry from "./pages/products/ProductEntry";

// Admin & HRMS
import Users from "./pages/admin-hrms/Users";
import Roles from "./pages/admin-hrms/Roles";
import Employees from "./pages/admin-hrms/Employees";
import Attendance from "./pages/admin-hrms/Attendance";
import Payroll from "./pages/admin-hrms/Payroll";

// Inventory
import Stock from "./pages/inventory/Stock";
import Categories from "./pages/inventory/Categories";
import Brands from "./pages/inventory/Brands";
import Units from "./pages/inventory/Units";
import Warehouses from "./pages/inventory/Warehouses";
import Transfers from "./pages/inventory/Transfers";

// Procurement
import PurchaseOrders from "./pages/procurement/PurchaseOrders";
import Requisitions from "./pages/procurement/Requisitions";
import Vendors from "./pages/procurement/Vendors";

// Purchase
import PurchaseInvoices from "./pages/purchase/PurchaseInvoices";
import PurchaseReturns from "./pages/purchase/PurchaseReturns";
import PurchasePayments from "./pages/purchase/PurchasePayments";

// Sales
import POSTerminal from "./pages/sales/POSTerminal";
import SalesOrders from "./pages/sales/SalesOrders";
import SalesInvoices from "./pages/sales/SalesInvoices";
import SalesReturns from "./pages/sales/SalesReturns";
import SalesQuotations from "./pages/sales/SalesQuotations";

// Account & Finance
import ChartOfAccounts from "./pages/finance/ChartOfAccounts";
import JournalEntries from "./pages/finance/JournalEntries";
import Ledger from "./pages/finance/Ledger";
import BankCash from "./pages/finance/BankCash";
import TaxManagement from "./pages/finance/TaxManagement";

// Customer & Supplier
import Customers from "./pages/customers/Customers";
import Suppliers from "./pages/suppliers/Suppliers";
import CustomerGroups from "./pages/customers/CustomerGroups";
import LoyaltyProgram from "./pages/customers/LoyaltyProgram";
import CreditLimits from "./pages/customers/CreditLimits";

// Dashboard & Reports
import SalesReports from "./pages/reports/SalesReports";
import InventoryReports from "./pages/reports/InventoryReports";
import FinancialReports from "./pages/reports/FinancialReports";
import CustomerReports from "./pages/reports/CustomerReports";

// Checkout & Barcode Scanner
import BarcodeScanner from "./pages/checkout/BarcodeScanner";
import PaymentProcessing from "./pages/checkout/PaymentProcessing";
import ReceiptPrint from "./pages/checkout/ReceiptPrint";

import ProtectedRoute from "./routes/ProtectedRoute";
import PrivateLayout from "./components/layout/PrivateLayout";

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

                        {/* Admin & HRMS Routes */}
                        <Route path="/admin-hrms/users" element={<Users />} />
                        <Route path="/admin-hrms/roles" element={<Roles />} />
                        <Route path="/admin-hrms/employees" element={<Employees />} />
                        <Route path="/admin-hrms/attendance" element={<Attendance />} />
                        <Route path="/admin-hrms/payroll" element={<Payroll />} />

                        {/* Inventory Routes */}
                        <Route path="/inventory/stock" element={<Stock />} />
                        <Route path="/inventory/categories" element={<Categories />} />
                        <Route path="/inventory/brands" element={<Brands />} />
                        <Route path="/inventory/units" element={<Units />} />
                        <Route path="/inventory/warehouses" element={<Warehouses />} />
                        <Route path="/inventory/transfers" element={<Transfers />} />

                        {/* Procurement Routes */}
                        <Route path="/procurement/orders" element={<PurchaseOrders />} />
                        <Route path="/procurement/requisitions" element={<Requisitions />} />
                        <Route path="/procurement/vendors" element={<Vendors />} />

                        {/* Purchase Routes */}
                        <Route path="/purchase/invoices" element={<PurchaseInvoices />} />
                        <Route path="/purchase/returns" element={<PurchaseReturns />} />
                        <Route path="/purchase/payments" element={<PurchasePayments />} />

                        {/* Sales Routes */}
                        <Route path="/sales/pos" element={<POSTerminal />} />
                        <Route path="/sales/orders" element={<SalesOrders />} />
                        <Route path="/sales/invoices" element={<SalesInvoices />} />
                        <Route path="/sales/returns" element={<SalesReturns />} />
                        <Route path="/sales/quotations" element={<SalesQuotations />} />

                        {/* Account & Finance Routes */}
                        <Route path="/finance/accounts" element={<ChartOfAccounts />} />
                        <Route path="/finance/journals" element={<JournalEntries />} />
                        <Route path="/finance/ledger" element={<Ledger />} />
                        <Route path="/finance/bank" element={<BankCash />} />
                        <Route path="/finance/tax" element={<TaxManagement />} />

                        {/* Customer & Supplier Routes */}
                        <Route path="/customers/list" element={<Customers />} />
                        <Route path="/suppliers/list" element={<Suppliers />} />
                        <Route path="/customers/groups" element={<CustomerGroups />} />
                        <Route path="/customers/loyalty" element={<LoyaltyProgram />} />
                        <Route path="/customers/credit" element={<CreditLimits />} />

                        {/* Dashboard & Reports Routes */}
                        <Route path="/reports/sales" element={<SalesReports />} />
                        <Route path="/reports/inventory" element={<InventoryReports />} />
                        <Route path="/reports/financial" element={<FinancialReports />} />
                        <Route path="/reports/customers" element={<CustomerReports />} />

                        {/* Checkout & Barcode Scanner Routes */}
                        <Route path="/checkout/scanner" element={<BarcodeScanner />} />
                        <Route path="/checkout/payment" element={<PaymentProcessing />} />
                        <Route path="/checkout/receipt" element={<ReceiptPrint />} />
                    </Route>
                </Route>

                {/* Unknown Route */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;