import { Printer, Download, Share2, CheckCircle } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function ReceiptPrint() {
    return (
        <div className="p-6 max-w-3xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Receipt & Invoice Preview</h1>
                    <p className="text-sm text-gray-500">Print thermal POS receipt or standard tax invoice</p>
                </div>
                <div className="flex gap-3">
                    <CommonButton variant="outline" className="flex items-center gap-2">
                        <Printer size={18} /> Print Receipt
                    </CommonButton>
                    <CommonButton variant="primary" className="flex items-center gap-2">
                        <Download size={18} /> Download PDF
                    </CommonButton>
                </div>
            </div>

            {/* Printable Receipt Card */}
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200 text-gray-800 font-sans space-y-6">
                {/* Header */}
                <div className="text-center space-y-1 border-b pb-4">
                    <h2 className="text-2xl font-extrabold tracking-wide uppercase text-blue-600">RetailerPOS Store</h2>
                    <p className="text-xs text-gray-500">House 45, Road 12, Banani, Dhaka, Bangladesh</p>
                    <p className="text-xs text-gray-500">Phone: +880 1712-345678 | BIN: 00123456789</p>
                </div>

                {/* Invoice Meta */}
                <div className="flex justify-between text-xs text-gray-600">
                    <div>
                        <p><strong>Invoice No:</strong> #POS-88910</p>
                        <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
                    </div>
                    <div className="text-right">
                        <p><strong>Customer:</strong> Walk-in Customer</p>
                        <p><strong>Cashier:</strong> Admin User</p>
                    </div>
                </div>

                {/* Items */}
                <table className="w-full text-xs text-left">
                    <thead>
                        <tr className="border-b text-gray-500 uppercase">
                            <th className="py-2">Item</th>
                            <th className="py-2 text-center">Qty</th>
                            <th className="py-2 text-right">Price</th>
                            <th className="py-2 text-right">Total</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        <tr>
                            <td className="py-2 font-medium">Laptop Dell Inspiron 15</td>
                            <td className="py-2 text-center">1</td>
                            <td className="py-2 text-right">৳65,000</td>
                            <td className="py-2 text-right">৳65,000</td>
                        </tr>
                        <tr>
                            <td className="py-2 font-medium">Wireless Mouse Logitech</td>
                            <td className="py-2 text-center">2</td>
                            <td className="py-2 text-right">৳1,200</td>
                            <td className="py-2 text-right">৳2,400</td>
                        </tr>
                    </tbody>
                </table>

                {/* Totals */}
                <div className="border-t pt-4 text-xs space-y-1 text-right">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span>৳67,400</span>
                    </div>
                    <div className="flex justify-between">
                        <span>VAT (15%):</span>
                        <span>৳10,110</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-gray-900 border-t pt-2">
                        <span>Grand Total:</span>
                        <span>৳77,510</span>
                    </div>
                </div>

                {/* Footer Message */}
                <div className="text-center pt-6 border-t text-xs text-gray-400">
                    <p className="font-semibold text-gray-600">Thank you for shopping with us!</p>
                    <p>Software Powered by RetailerPOS</p>
                </div>
            </div>
        </div>
    );
}

export default ReceiptPrint;
