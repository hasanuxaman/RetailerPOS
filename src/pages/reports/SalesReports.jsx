import { useState } from "react";
import { BarChart, Calendar, Download, TrendingUp } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function SalesReports() {
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Sales Reports</h1>
                    <p className="text-sm text-gray-500">Comprehensive sales breakdown by product, store, cashier, and date</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Download size={18} /> Export Excel / PDF
                </CommonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <p className="text-xs text-gray-500 uppercase font-semibold">Total Revenue</p>
                    <p className="text-2xl font-extrabold text-blue-600 mt-1">৳1,450,200</p>
                </div>
                <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <p className="text-xs text-gray-500 uppercase font-semibold">Total Orders</p>
                    <p className="text-2xl font-extrabold text-gray-800 mt-1">1,240</p>
                </div>
                <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <p className="text-xs text-gray-500 uppercase font-semibold">Avg Order Value</p>
                    <p className="text-2xl font-extrabold text-green-600 mt-1">৳1,169</p>
                </div>
                <div className="bg-white p-5 rounded-xl border shadow-sm">
                    <p className="text-xs text-gray-500 uppercase font-semibold">Gross Profit</p>
                    <p className="text-2xl font-extrabold text-purple-600 mt-1">৳380,500</p>
                </div>
            </div>
        </div>
    );
}

export default SalesReports;
