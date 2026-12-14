import { useState } from "react";
import { Users, Plus, Edit, Trash2 } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

const groups = [
    { id: 1, name: "VIP Regulars", discount: "10%", members: 45, description: "Frequent buyers with special pricing" },
    { id: 2, name: "Wholesale Buyers", discount: "15%", members: 12, description: "Bulk buyers with invoice payment terms" },
    { id: 3, name: "Retail Walk-ins", discount: "0%", members: 1250, description: "Standard walk-in customers" },
];

function CustomerGroups() {
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Customer Groups</h1>
                    <p className="text-sm text-gray-500">Segment customers for targeted discounts and pricing rules</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Plus size={18} /> Create Group
                </CommonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {groups.map(g => (
                    <div key={g.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between space-y-4">
                        <div>
                            <div className="flex justify-between items-center mb-2">
                                <h2 className="font-bold text-lg text-gray-800">{g.name}</h2>
                                <span className="text-xs bg-blue-100 text-blue-700 font-semibold px-2.5 py-1 rounded-full">{g.discount} Off</span>
                            </div>
                            <p className="text-sm text-gray-500 mb-4">{g.description}</p>
                            <div className="text-xs text-gray-600 font-medium">Total Members: <span className="font-bold text-gray-900">{g.members}</span></div>
                        </div>

                        <div className="flex justify-end gap-2 border-t pt-3">
                            <button className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit size={16} /></button>
                            <button className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={16} /></button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default CustomerGroups;
