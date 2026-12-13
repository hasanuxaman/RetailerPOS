
import { useNavigate } from "react-router-dom";
import { Menu, LogOut, UserCircle } from "lucide-react";

function Header({ onMenuClick }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        sessionStorage.removeItem("accessToken");
        sessionStorage.removeItem("user");

        navigate("/", { replace: true });
    };

    return (
        <header className="flex h-16 items-center justify-between border-b bg-white px-4 shadow-sm">
            {/* Left Side */}
            <div className="flex items-center gap-3">
                <button
                    onClick={onMenuClick}
                    className="rounded-lg p-2 text-gray-600 hover:bg-gray-100"
                    aria-label="Toggle menu"
                >
                    <Menu size={24} />
                </button>

                <h1 className="text-lg font-semibold text-gray-800">
                    RetailerPOS
                </h1>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-4">
                <div className="hidden items-center gap-2 sm:flex">
                    <UserCircle size={22} className="text-gray-600" />
                    <span className="text-sm font-medium text-gray-700">
                        Admin
                    </span>
                </div>

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
                >
                    <LogOut size={18} />
                    <span>Logout</span>
                </button>
            </div>
        </header>
    );
}

export default Header;
