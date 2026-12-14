import { useState } from "react";
import { ScanLine, Search, Plus, CheckCircle, AlertTriangle, Package, Trash2 } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import InputField from "../../components/inputs/InputField";

const sampleScannedItems = [
    { id: 1, code: "1234567890123", name: "Laptop Dell Inspiron 15", price: 65000, quantity: 1, stock: 15 },
    { id: 2, code: "1234567890124", name: "Wireless Mouse Logitech", price: 1200, quantity: 2, stock: 50 },
];

function BarcodeScanner() {
    const [barcodeInput, setBarcodeInput] = useState("");
    const [scannedItems, setScannedItems] = useState(sampleScannedItems);
    const [scanMode, setScanMode] = useState("continuous");
    const [lastScanned, setLastScanned] = useState(null);

    const handleScan = (e) => {
        e.preventDefault();
        if (!barcodeInput.trim()) return;

        // Simulate barcode lookup
        const newItem = {
            id: Date.now(),
            code: barcodeInput,
            name: `Scanned Item (${barcodeInput})`,
            price: Math.floor(Math.random() * 5000) + 500,
            quantity: 1,
            stock: 25
        };

        setScannedItems(prev => [newItem, ...prev]);
        setLastScanned(newItem);
        setBarcodeInput("");
    };

    const removeItem = (id) => {
        setScannedItems(prev => prev.filter(item => item.id !== id));
    };

    const totalAmount = scannedItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

    return (
        <div className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Barcode Scanner & Checkout</h1>
                    <p className="text-sm text-gray-500">Scan barcodes via device scanner or manual input for fast checkout</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-600">Mode:</span>
                    <select
                        value={scanMode}
                        onChange={(e) => setScanMode(e.target.value)}
                        className="px-3 py-1.5 border rounded-lg text-sm bg-white"
                    >
                        <option value="continuous">Continuous Scan</option>
                        <option value="single">Single Scan</option>
                    </select>
                </div>
            </div>

            {/* Scanner Input Box */}
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <form onSubmit={handleScan} className="flex gap-4 items-center">
                    <div className="relative flex-1">
                        <ScanLine className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Click here and scan barcode or enter SKU..."
                            value={barcodeInput}
                            onChange={(e) => setBarcodeInput(e.target.value)}
                            autoFocus
                            className="w-full pl-11 pr-4 py-3 border-2 border-blue-500 rounded-xl text-lg focus:outline-none focus:ring-2 focus:ring-blue-200"
                        />
                    </div>
                    <CommonButton type="submit" variant="primary" className="px-6 py-3 text-lg">
                        Add Item
                    </CommonButton>
                </form>
                {lastScanned && (
                    <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center justify-between">
                        <div className="flex items-center gap-2 text-green-700 font-medium">
                            <CheckCircle size={18} />
                            <span>Successfully scanned: {lastScanned.name} - ৳{lastScanned.price}</span>
                        </div>
                        <span className="text-xs text-green-600 font-semibold bg-green-100 px-2.5 py-1 rounded">Code: {lastScanned.code}</span>
                    </div>
                )}
            </div>

            {/* Scanned Items Table & Summary */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                        <h2 className="font-semibold text-gray-800">Scanned Items List</h2>
                        <span className="text-sm bg-blue-50 text-blue-600 px-3 py-1 rounded-full font-medium">
                            {scannedItems.length} Items
                        </span>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-gray-50 text-gray-600 text-xs uppercase tracking-wider">
                                    <th className="p-4">Barcode / SKU</th>
                                    <th className="p-4">Product Name</th>
                                    <th className="p-4">Price</th>
                                    <th className="p-4">Qty</th>
                                    <th className="p-4">Total</th>
                                    <th className="p-4 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100 text-sm">
                                {scannedItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50">
                                        <td className="p-4 font-mono text-gray-600">{item.code}</td>
                                        <td className="p-4 font-medium text-gray-800">{item.name}</td>
                                        <td className="p-4">৳{item.price.toLocaleString()}</td>
                                        <td className="p-4">
                                            <input
                                                type="number"
                                                min="1"
                                                value={item.quantity}
                                                onChange={(e) => {
                                                    const val = parseInt(e.target.value) || 1;
                                                    setScannedItems(prev => prev.map(i => i.id === item.id ? { ...i, quantity: val } : i));
                                                }}
                                                className="w-16 p-1 border rounded text-center"
                                            />
                                        </td>
                                        <td className="p-4 font-semibold text-gray-900">৳{(item.price * item.quantity).toLocaleString()}</td>
                                        <td className="p-4 text-center">
                                            <button
                                                onClick={() => removeItem(item.id)}
                                                className="p-1 text-red-500 hover:bg-red-50 rounded"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {scannedItems.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="p-8 text-center text-gray-400">
                                            No items scanned yet. Start scanning barcodes above.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Checkout Summary Card */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 flex flex-col justify-between">
                    <div>
                        <h2 className="font-semibold text-gray-800 text-lg mb-4">Scan Checkout Summary</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>৳{totalAmount.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>VAT / Tax (15%)</span>
                                <span>৳{(totalAmount * 0.15).toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Discount</span>
                                <span>৳0</span>
                            </div>
                            <div className="border-t pt-3 flex justify-between text-lg font-bold text-gray-900">
                                <span>Total Payable</span>
                                <span className="text-blue-600">৳{(totalAmount * 1.15).toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 space-y-3">
                        <CommonButton variant="primary" className="w-full py-3 justify-center text-base">
                            Proceed to Payment
                        </CommonButton>
                        <CommonButton variant="outline" className="w-full py-2.5 justify-center text-sm" onClick={() => setScannedItems([])}>
                            Clear Session
                        </CommonButton>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default BarcodeScanner;
