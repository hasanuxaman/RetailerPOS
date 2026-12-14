import { Users, Download } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function CustomerReports() {
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Customer Analytics & Reports</h1>
                    <p className="text-sm text-gray-500">Top purchasing customers, customer retention, and credit reports</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Download size={18} /> Export Customer Data
                </CommonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Active Customers</h2>
                    <p className="text-3xl font-extrabold text-blue-600 mt-2">1,280</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Repeat Customer Rate</h2>
                    <p className="text-3xl font-extrabold text-green-600 mt-2">68.4%</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Outstanding Credit</h2>
                    <p className="text-3xl font-extrabold text-amber-600 mt-2">৳185,500</p>
                </div>
            </div>
        </div>
    );
}

export default CustomerReports;
