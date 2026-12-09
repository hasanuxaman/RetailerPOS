import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../layout/Sidebar";
import Header from "../layout/Header";


function PrivateLayout() {
        const [isSidebarOpen, setIsSidebarOpen] = useState(false);
        const toggleSidebar = () => {
        setIsSidebarOpen(!isSidebarOpen);
    };
    const closeSidebar = () => {
        setIsSidebarOpen(false);
    };

     return (
        <div className="flex min-h-screen">
            <Sidebar
             isOpen={isSidebarOpen}
                onClose={closeSidebar}
            />
             <div className="flex flex-1 flex-col">
                <Header onMenuClick={toggleSidebar}  />
                 <main className="flex-1 p-4">
                    <Outlet />
                </main>
                {/* <Footer /> */}
            </div>
        </div>
    );
}

export default PrivateLayout;