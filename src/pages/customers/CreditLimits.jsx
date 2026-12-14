import { CreditCard, AlertCircle } from "lucide-react";

const creditData = [
    { id: 1, customer: "Karim Enterprise", limit: 200000, used: 145000, status: "Active" },
    { id: 2, name: "Ahmed Hassan", limit: 50000, used: 12000, status: "Active" },
    { id: 3, name: "Fatima Rahman", limit: 30000, used: 28500, status: "Near Limit" },
];

function CreditLimits() {
    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Customer Credit Limits</h1>
                <p className="text-sm text-gray-500">Track credit accounts, outstanding balances, and credit limits</p>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                            <th className="p-4">Customer</th>
                            <th className="p-4">Credit Limit</th>
                            <th className="p-4">Used Amount</th>
                            <th className="p-4">Available Credit</th>
                            <th className="p-4">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {creditData.map(c => {
                            const available = c.limit - c.used;
                            return (
                                <tr key={c.id} className="hover:bg-gray-50">
                                    <td className="p-4 font-semibold text-gray-800">{c.customer || c.name}</td>
                                    <td className="p-4 font-medium">৳{c.limit.toLocaleString()}</td>
                                    <td className="p-4 text-red-600 font-medium">৳{c.used.toLocaleString()}</td>
                                    <td className="p-4 text-green-600 font-semibold">৳{available.toLocaleString()}</td>
                                    <td className="p-4">
                                        <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                                            c.status === "Near Limit" ? "bg-amber-100 text-amber-700" : "bg-green-100 text-green-700"
                                        }`}>
                                            {c.status}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default CreditLimits;
