import { useState } from "react";
import { Users, Search, Plus, Phone, Mail, MapPin, Edit, Trash2 } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import InputField from "../../components/inputs/InputField";

const mockCustomers = [
    { id: 1, name: "Ahmed Hassan", code: "CUS-001", phone: "01712345678", email: "ahmed@example.com", address: "Dhaka, Bangladesh", points: 1250, credit: 50000 },
    { id: 2, name: "Fatima Rahman", code: "CUS-002", phone: "01812345679", email: "fatima@example.com", address: "Chittagong, Bangladesh", points: 890, credit: 30000 },
    { id: 3, name: "Karim Enterprise", code: "CUS-003", phone: "01912345670", email: "karim@enterprise.com", address: "Sylhet, Bangladesh", points: 5000, credit: 200000 },
];

function Customers() {
    const [search, setSearch] = useState("");

    const filtered = mockCustomers.filter(c =>
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.phone.includes(search) ||
        c.code.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Customer Management</h1>
                    <p className="text-sm text-gray-500">Manage retail customers, contact info, and credit balance</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Plus size={18} /> Add New Customer
                </CommonButton>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search customer by name, phone, or code..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border rounded-lg text-sm"
                    />
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                            <th className="p-4">Customer</th>
                            <th className="p-4">Contact</th>
                            <th className="p-4">Address</th>
                            <th className="p-4">Loyalty Points</th>
                            <th className="p-4">Credit Limit</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {filtered.map((c) => (
                            <tr key={c.id} className="hover:bg-gray-50">
                                <td className="p-4">
                                    <div className="font-semibold text-gray-800">{c.name}</div>
                                    <div className="text-xs text-gray-400 font-mono">{c.code}</div>
                                </td>
                                <td className="p-4 space-y-0.5">
                                    <div className="text-gray-700 flex items-center gap-1.5"><Phone size={14} className="text-gray-400" /> {c.phone}</div>
                                    <div className="text-xs text-gray-400 flex items-center gap-1.5"><Mail size={14} className="text-gray-400" /> {c.email}</div>
                                </td>
                                <td className="p-4 text-gray-600">{c.address}</td>
                                <td className="p-4 font-semibold text-blue-600">{c.points.toLocaleString()} pts</td>
                                <td className="p-4 font-semibold text-gray-900">৳{c.credit.toLocaleString()}</td>
                                <td className="p-4 text-center">
                                    <div className="flex justify-center gap-2">
                                        <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                                        <button className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Customers;
