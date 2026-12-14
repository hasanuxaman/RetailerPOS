import { Box, Download } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function InventoryReports() {
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Inventory & Stock Reports</h1>
                    <p className="text-sm text-gray-500">Valuation, low-stock warnings, and fast/slow moving items</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Download size={18} /> Export Report
                </CommonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Inventory Value</h2>
                    <p className="text-3xl font-extrabold text-gray-900 mt-2">৳4,250,000</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Low Stock Alerts</h2>
                    <p className="text-3xl font-extrabold text-amber-600 mt-2">14 Items</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Out of Stock</h2>
                    <p className="text-3xl font-extrabold text-red-600 mt-2">3 Items</p>
                </div>
            </div>
        </div>
    );
}

export default InventoryReports;
