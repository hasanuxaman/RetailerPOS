
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Header from "./Header";

function PrivateLayout() {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

    const toggleSidebar = () => {
        setIsSidebarCollapsed(prev => !prev);
    };

    return (
        <div className="flex min-h-screen bg-gray-100">
            <Sidebar
                isCollapsed={isSidebarCollapsed}
            />

            <div className="flex min-w-0 flex-1 flex-col">
                <Header onMenuClick={toggleSidebar} />

                <main className="flex-1 p-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default PrivateLayout;
