
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    Package,
    FileText,
    Store
} from "lucide-react";

function Sidebar({ isCollapsed }) {

    const menuItems = [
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
            <nav className="flex-1 space-y-2 p-3">
                {menuItems.map((item) => {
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
