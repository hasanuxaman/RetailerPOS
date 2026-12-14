
import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    FileText,
    Store,
    Users,
    Shield,
    UserPlus,
    CalendarCheck,
    DollarSign,
    Box,
    Tag,
    Scale,
    ChevronDown,
    ChevronRight,
    Archive,
    Truck,
    ShoppingCart,
    CreditCard,
    BarChart,
    ShoppingBag,
    ScanLine,
    Book,
    Warehouse
} from "lucide-react";

function Sidebar({ isCollapsed }) {
    const [expandedSections, setExpandedSections] = useState({
        admin: true,
        inventory: true,
        procurement: false,
        purchase: false,
        sales: false,
        finance: false,
        customer: false,
        reports: false,
        checkout: false
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({ ...prev, [section]: !prev[section] }));
    };

    const getChevron = (isOpen) => isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />;

    const renderSection = (sectionKey, label, IconComponent, children) => {
        const isOpen = expandedSections[sectionKey];

        return (
            <div className="space-y-1">
                {/* Section Header */}
                <button
                    onClick={() => toggleSection(sectionKey)}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg transition ${
                        isCollapsed ? "justify-center" : "text-left"
                    } text-gray-300 hover:bg-gray-800 hover:text-white`}
                    title={isCollapsed ? label : ""}
                >
                    <IconComponent size={21} className="shrink-0" />
                    {!isCollapsed && (
                        <>
                            <span className="whitespace-nowrap font-medium">{label}</span>
                            <span className="ml-auto">{getChevron(isOpen)}</span>
                        </>
                    )}
                </button>

                {/* Section Children */}
                {!isCollapsed && isOpen && (
                    <div className="ml-10 space-y-0.5">
                        {children.map((item) => {
                            const Icon = item.icon;
                            return (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className={({ isActive }) =>
                                        `flex h-10 items-center gap-3 px-4 rounded-lg transition ${
                                            isActive
                                                ? "bg-blue-600 text-white"
                                                : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                        }`
                                    }
                                >
                                    <Icon size={18} className="shrink-0" />
                                    <span className="whitespace-nowrap text-sm">{item.title}</span>
                                </NavLink>
                            );
                        })}
                    </div>
                )}
            </div>
        );
    };

    const mainMenuItems = [
        {
            title: "Dashboard",
            path: "/dashboard",
            icon: LayoutDashboard
        },
        {
            title: "Products",
            path: "/products",
            icon: Package
        },
        {
            title: "Demo Page",
            path: "/demo",
            icon: FileText
        }
    ];

    const adminItems = [
        { title: "Users", path: "/admin-hrms/users", icon: Users },
        { title: "Roles & Permissions", path: "/admin-hrms/roles", icon: Shield },
        { title: "Employees", path: "/admin-hrms/employees", icon: UserPlus },
        { title: "Attendance", path: "/admin-hrms/attendance", icon: CalendarCheck },
        { title: "Payroll", path: "/admin-hrms/payroll", icon: DollarSign }
    ];

    const inventoryItems = [
        { title: "Stock", path: "/inventory/stock", icon: Box },
        { title: "Categories", path: "/inventory/categories", icon: Tag },
        { title: "Brands", path: "/inventory/brands", icon: Shield },
        { title: "Units", path: "/inventory/units", icon: Scale },
        { title: "Warehouses", path: "/inventory/warehouses", icon: Warehouse },
        { title: "Transfers", path: "/inventory/transfers", icon: Truck }
    ];

    const procurementItems = [
        { title: "Purchase Orders", path: "/procurement/orders", icon: ShoppingCart },
        { title: "Requisitions", path: "/procurement/requisitions", icon: FileText },
        { title: "Vendors", path: "/procurement/vendors", icon: Truck }
    ];

    const purchaseItems = [
        { title: "Purchase Invoices", path: "/purchase/invoices", icon: CreditCard },
        { title: "Purchase Returns", path: "/purchase/returns", icon: Archive },
        { title: "Payments", path: "/purchase/payments", icon: DollarSign }
    ];

    const salesItems = [
        { title: "POS Terminal", path: "/sales/pos", icon: ShoppingBag },
        { title: "Sales Orders", path: "/sales/orders", icon: FileText },
        { title: "Invoices", path: "/sales/invoices", icon: CreditCard },
        { title: "Returns", path: "/sales/returns", icon: Archive },
        { title: "Quotations", path: "/sales/quotations", icon: FileText }
    ];

    const financeItems = [
        { title: "Chart of Accounts", path: "/finance/accounts", icon: Tag },
        { title: "Journal Entries", path: "/finance/journals", icon: FileText },
        { title: "Ledger", path: "/finance/ledger", icon: Book },
        { title: "Bank & Cash", path: "/finance/bank", icon: CreditCard },
        { title: "Tax Management", path: "/finance/tax", icon: Shield }
    ];

    const customerItems = [
        { title: "Customers", path: "/customers/list", icon: Users },
        { title: "Suppliers", path: "/suppliers/list", icon: Truck },
        { title: "Groups", path: "/customers/groups", icon: Users },
        { title: "Loyalty Program", path: "/customers/loyalty", icon: Shield },
        { title: "Credit Limits", path: "/customers/credit", icon: CreditCard }
    ];

    const reportsItems = [
        { title: "Sales Reports", path: "/reports/sales", icon: BarChart },
        { title: "Inventory Reports", path: "/reports/inventory", icon: Box },
        { title: "Financial Reports", path: "/reports/financial", icon: DollarSign },
        { title: "Customer Reports", path: "/reports/customers", icon: Users }
    ];

    const checkoutItems = [
        { title: "Barcode Scanner", path: "/checkout/scanner", icon: ScanLine },
        { title: "Payment Processing", path: "/checkout/payment", icon: CreditCard },
        { title: "Receipt Print", path: "/checkout/receipt", icon: FileText }
    ];

    return (
        <aside
            className={`sticky top-0 flex h-screen shrink-0 flex-col bg-gray-900 text-white transition-all duration-300 ${
                isCollapsed ? "w-[72px]" : "w-64"
            }`}
        >
            {/* Logo */}
            <div className={`flex h-16 items-center border-b border-gray-700 ${
                isCollapsed ? "justify-center px-2" : "px-5"
            }`}>
                <Store size={25} className="shrink-0 text-blue-400" />

                {!isCollapsed && (
                    <span className="ml-3 whitespace-nowrap text-xl font-bold">
                        RetailerPOS
                    </span>
                )}
            </div>

            {/* Menu Items */}
            <nav className="flex-1 space-y-2 p-3 overflow-y-auto">
                {/* Main Menu Items */}
                {mainMenuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            title={isCollapsed ? item.title : ""}
                            className={({ isActive }) =>
                                `flex h-12 items-center rounded-lg transition ${
                                    isCollapsed
                                        ? "justify-center px-2"
                                        : "gap-3 px-4"
                                } ${
                                    isActive
                                        ? "bg-blue-600 text-white"
                                        : "text-gray-300 hover:bg-gray-800 hover:text-white"
                                }`
                            }
                        >
                            <Icon size={21} className="shrink-0" />

                            {!isCollapsed && (
                                <span className="whitespace-nowrap">
                                    {item.title}
                                </span>
                            )}
                        </NavLink>
                    );
                })}

                {!isCollapsed && <div className="border-t border-gray-700 my-2" />}

                {/* Admin & HRMS Section */}
                {renderSection("admin", "Admin & HRMS", Users, adminItems)}

                {/* Inventory Section */}
                {renderSection("inventory", "Inventory", Box, inventoryItems)}

                {/* Procurement Section */}
                {renderSection("procurement", "Procurement", ShoppingCart, procurementItems)}

                {/* Purchase Section */}
                {renderSection("purchase", "Purchase", CreditCard, purchaseItems)}

                {/* Sales Section */}
                {renderSection("sales", "Sales", ShoppingBag, salesItems)}

                {/* Account & Finance Section */}
                {renderSection("finance", "Account & Finance", DollarSign, financeItems)}

                {/* Customer & Supplier Section */}
                {renderSection("customer", "Customer & Supplier", Users, customerItems)}

                {/* Dashboard & Reports Section */}
                {renderSection("reports", "Dashboard & Reports", BarChart, reportsItems)}

                {/* Checkout & Barcode Scanner Section */}
                {renderSection("checkout", "Checkout & Scanner", ScanLine, checkoutItems)}
            </nav>

            {/* Footer */}
            <div className="border-t border-gray-700 p-4 text-center">
                {!isCollapsed && (
                    <p className="text-xs text-gray-400">
                        RetailerPOS v1.0
                    </p>
                )}
            </div>
        </aside>
    );
}

export default Sidebar;
