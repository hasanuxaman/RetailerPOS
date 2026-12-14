import { useState } from "react";
import { CreditCard, DollarSign, Smartphone, Check, Printer, ArrowRight } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";

function PaymentProcessing() {
    const [selectedMethod, setSelectedMethod] = useState("cash");
    const [amountPaid, setAmountPaid] = useState(5000);
    const totalDue = 4500;
    const changeAmount = Math.max(0, amountPaid - totalDue);

    const methods = [
        { id: "cash", name: "Cash", icon: DollarSign },
        { id: "card", name: "Credit/Debit Card", icon: CreditCard },
        { id: "mobile", name: "Mobile Banking (bKash/Nagad)", icon: Smartphone },
    ];

    return (
        <div className="p-6 space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-gray-800">Payment Processing</h1>
                <p className="text-sm text-gray-500">Handle customer checkout payments and tender calculation</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100 space-y-6">
                    <h2 className="font-semibold text-gray-800 text-lg">Select Payment Method</h2>
                    <div className="grid grid-cols-3 gap-4">
                        {methods.map(m => {
                            const Icon = m.icon;
                            const isSelected = selectedMethod === m.id;
                            return (
                                <button
                                    key={m.id}
                                    onClick={() => setSelectedMethod(m.id)}
                                    className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition ${
                                        isSelected ? "border-blue-600 bg-blue-50 text-blue-700" : "border-gray-200 hover:bg-gray-50 text-gray-700"
                                    }`}
                                >
                                    <Icon size={28} />
                                    <span className="font-medium text-sm text-center">{m.name}</span>
                                </button>
                            );
                        })}
                    </div>

                    {selectedMethod === "cash" && (
                        <div className="space-y-4 pt-4 border-t">
                            <h3 className="font-medium text-gray-700">Cash Tender Details</h3>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs text-gray-500 mb-1 block">Amount Tendered (৳)</label>
                                    <input
                                        type="number"
                                        value={amountPaid}
                                        onChange={(e) => setAmountPaid(Number(e.target.value))}
                                        className="w-full p-3 border rounded-lg text-lg font-semibold"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs text-gray-500 mb-1 block">Change Return (৳)</label>
                                    <div className="p-3 bg-gray-50 border rounded-lg text-lg font-bold text-green-600">
                                        ৳{changeAmount.toLocaleString()}
                                    </div>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {[1000, 2000, 5000, 10000].map(val => (
                                    <button
                                        key={val}
                                        onClick={() => setAmountPaid(val)}
                                        className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-sm font-medium rounded border"
                                    >
                                        ৳{val}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col justify-between">
                    <div>
                        <h2 className="font-semibold text-gray-800 text-lg mb-4">Payment Summary</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between text-gray-600">
                                <span>Invoice No</span>
                                <span className="font-mono font-medium">INV-2026-0891</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Total Payable</span>
                                <span className="font-bold text-gray-900 text-base">৳{totalDue.toLocaleString()}</span>
                            </div>
                            <div className="flex justify-between text-gray-600">
                                <span>Paid Amount</span>
                                <span className="font-semibold text-green-600">৳{amountPaid.toLocaleString()}</span>
                            </div>
                            <div className="border-t pt-3 flex justify-between text-base font-bold text-gray-900">
                                <span>Due / Change</span>
                                <span className={changeAmount > 0 ? "text-blue-600" : "text-gray-900"}>৳{changeAmount.toLocaleString()}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 space-y-3">
                        <CommonButton variant="primary" className="w-full py-3 justify-center text-base">
                            Complete Payment & Print
                        </CommonButton>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaymentProcessing;
