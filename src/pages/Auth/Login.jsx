
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail, Eye, EyeOff } from "lucide-react";

const API_URL = import.meta.env.VITE_API_BASE_URL;

function Login() {
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const payload = {
            username: username,
            password: password,
            // pcName: "DESKTOP-FGKD9MI",
            // publicIP: "",
            // privateIP: "",
            // latitude: 0,
            // longitude: 0
        };

        try {
            const response = await fetch(`${API_URL}/Auth/Login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            const result = await response.json();

            console.log("API Response:", result);

            if (!response.ok) {
                setError(result.errorMess || "Login failed.");
                return;
            }

            // if (Number(result.successLogin) === 1 && result.token) {
            if ( result.token) {
                const userInfo = {
                    username,
                    // userID: result.userID,
                    // empID: result.empID,
                    // userName: result.userName?.trim(),
                    // departmentID: result.departmentID,
                    // departmentName: result.departmentName,
                    // designationID: result.designationID,
                    // designationName: result.designationName,
                    // roleID: result.roleID,
                    // roleName: result.roleName,
                    // companyID: result.comapanyID,
                    // companyName: result.companyName,
                    // userImage: result.userImage,
                    // userImagePath: result.userImagePath
                };

                sessionStorage.setItem("accessToken", result.token);
                sessionStorage.setItem("user", JSON.stringify(userInfo));

                console.log("Token Saved:", !!sessionStorage.getItem("accessToken"));
                // console.log("message :", !!sessionStorage.getItem("username"));

                navigate("/dashboard", { replace: true });
            } else {
                setError(result.errorMess || "Invalid login credentials.");
            }

        } catch (err) {
            console.error("Login Error:", err);
            setError(err.message || "Unable to connect to Login API.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
            <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

                <div className="hidden flex-col justify-between bg-blue-700 p-12 text-white md:flex">
                    <div>
                        <h1 className="text-3xl font-bold">RetailerPOS</h1>
                        <p className="mt-3 text-blue-100">
                            Smart Retail Management System
                        </p>
                    </div>

                    <div>
                        <h2 className="text-4xl font-bold leading-tight">
                            Manage Your Business Smarter.
                        </h2>
                        <p className="mt-5 text-blue-100">
                            Manage products, inventory, sales and customers
                            from one simple platform.
                        </p>
                    </div>

                    <p className="text-sm text-blue-200">
                        © 2026 RetailerPOS
                    </p>
                </div>

                <div className="flex items-center justify-center p-8 md:p-12">
                    <div className="w-full max-w-sm">
                        <div className="mb-8">
                            <h2 className="text-3xl font-bold text-slate-800">
                                Welcome Back!
                            </h2>
                            <p className="mt-2 text-slate-500">
                                Sign in to continue to your account.
                            </p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-5">
                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Login ID
                                </label>
                                <div className="flex items-center rounded-lg border border-slate-300 px-3 focus-within:border-blue-600">
                                    <Mail size={18} className="text-slate-400" />
                                    <input
                                        type="text"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        placeholder="Enter your Login ID"
                                        required
                                        className="w-full p-3 outline-none"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="mb-2 block text-sm font-semibold text-slate-700">
                                    Password
                                </label>
                                <div className="flex items-center rounded-lg border border-slate-300 px-3 focus-within:border-blue-600">
                                    <LockKeyhole size={18} className="text-slate-400" />
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Enter your password"
                                        required
                                        className="w-full p-3 outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="text-slate-400"
                                    >
                                        {showPassword
                                            ? <EyeOff size={18} />
                                            : <Eye size={18} />
                                        }
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-600">
                                    {error}
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {loading ? "Signing in..." : "Sign In"}
                            </button>
                        </form>

                        <p className="mt-8 text-center text-xs text-slate-400">
                            Secure Login · RetailerPOS
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
