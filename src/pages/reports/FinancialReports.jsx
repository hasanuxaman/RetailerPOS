import { DollarSign, Download } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function FinancialReports() {
    return (
        <div className="p-6 space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Financial & Accounting Reports</h1>
                    <p className="text-sm text-gray-500">Profit & Loss statement, Balance Sheet, and Trial Balance</p>
                </div>
                <CommonButton variant="primary" className="flex items-center gap-2">
                    <Download size={18} /> Export Financial PDF
                </CommonButton>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Net Income (P&L)</h2>
                    <p className="text-3xl font-extrabold text-green-600 mt-2">৳540,000</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Total Expenses</h2>
                    <p className="text-3xl font-extrabold text-red-500 mt-2">৳310,000</p>
                </div>
                <div className="bg-white p-6 rounded-xl border shadow-sm">
                    <h2 className="text-sm font-semibold text-gray-500 uppercase">Tax Payable</h2>
                    <p className="text-3xl font-extrabold text-blue-600 mt-2">৳85,000</p>
                </div>
            </div>
        </div>
    );
}

export default FinancialReports;
