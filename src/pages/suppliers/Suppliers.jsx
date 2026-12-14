import { useState } from "react";
import { Truck, Search, Plus, Phone, Mail, Edit, Trash2 } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

const mockSuppliers = [
    { id: 1, name: "Dell Global Logistics", code: "SUP-001", contactPerson: "John Doe", phone: "01700000001", email: "sales@dell.com", company: "Dell Tech" },
    { id: 2, name: "Logitech Wholesale Co.", code: "SUP-002", contactPerson: "Sarah Smith", phone: "01800000002", email: "info@logitech.com", company: "Logitech" },
    { id: 3, name: "Keychron Distribution", code: "SUP-003", contactPerson: "David Lee", phone: "01900000003", email: "support@keychron.com", company: "Keychron Ltd" },
];

function Suppliers() {
    const [search, setSearch] = useState("");

    const filtered = mockSuppliers.filter(s =>
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.company.toLowerCase().includes(search.toLowerCase()) ||
        s.code.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Supplier & Vendor Directory</h1>
                    <p className="text-sm text-gray-500">Manage vendor contact information and supply agreements</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Plus size={18} /> Add New Supplier
                </CommonButton>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between gap-4">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search supplier by name or company..."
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
                            <th className="p-4">Supplier Code</th>
                            <th className="p-4">Supplier Name</th>
                            <th className="p-4">Company</th>
                            <th className="p-4">Contact Person</th>
                            <th className="p-4">Phone / Email</th>
                            <th className="p-4 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {filtered.map((s) => (
                            <tr key={s.id} className="hover:bg-gray-50">
                                <td className="p-4 font-mono text-gray-600">{s.code}</td>
                                <td className="p-4 font-semibold text-gray-800">{s.name}</td>
                                <td className="p-4 text-gray-600">{s.company}</td>
                                <td className="p-4 text-gray-700">{s.contactPerson}</td>
                                <td className="p-4 space-y-0.5">
                                    <div className="text-gray-700">{s.phone}</div>
                                    <div className="text-xs text-gray-400">{s.email}</div>
                                </td>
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

export default Suppliers;
