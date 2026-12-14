import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, FileText, Download, DollarSign, AlertCircle, CheckCircle, XCircle, Clock, User, Truck, Package, CreditCard, Banknote, Building, Receipt, ArrowUpRight, ArrowDownLeft } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockPurchasePayments = [
  { id: 1, paymentNumber: "PPY-2024001", invoiceNumber: "PINV-2024001", vendorName: "Tech Solutions Ltd.", vendorCode: "VND-001", paymentDate: "2024-01-20", paymentMethod: "Bank Transfer", referenceNumber: "TXN-784521", amount: 167500, status: "Completed", notes: "Full payment for PINV-2024001" },
  { id: 2, paymentNumber: "PPY-2024002", invoiceNumber: "PINV-2024002", vendorName: "Global Stationery Co.", vendorCode: "VND-002", paymentDate: "2024-01-22", paymentMethod: "Cash", referenceNumber: "CSH-001234", amount: 50000, status: "Completed", notes: "Partial payment" },
  { id: 3, paymentNumber: "PPY-2024003", invoiceNumber: "PINV-2024003", vendorName: "Fresh Foods Distribution", vendorCode: "VND-003", paymentDate: "2024-01-25", paymentMethod: "Check", referenceNumber: "CHK-567890", amount: 100000, status: "Pending", notes: "Post-dated check" },
  { id: 4, paymentNumber: "PPY-2024004", invoiceNumber: "PINV-2024004", vendorName: "Prime Packaging Ltd.", vendorCode: "VND-004", paymentDate: "2024-01-28", paymentMethod: "Bank Transfer", referenceNumber: "TXN-789012", amount: 207000, status: "Failed", notes: "Insufficient funds" },
  { id: 5, paymentNumber: "PPY-2024005", invoiceNumber: "PINV-2024001", vendorName: "Tech Solutions Ltd.", vendorCode: "VND-001", paymentDate: "2024-02-01", paymentMethod: "Card", referenceNumber: "CRD-345678", amount: 25000, status: "Completed", notes: "Additional payment" },
  { id: 6, paymentNumber: "PPY-2024006", invoiceNumber: "PINV-2024005", vendorName: "Modern Furniture Works", vendorCode: "VND-005", paymentDate: "2024-02-05", paymentMethod: "Bank Transfer", referenceNumber: "TXN-789345", amount: 200000, status: "Pending", notes: "Advance payment" },
];

const mockInvoices = [
  { id: 1, number: "PINV-2024001", vendor: "Tech Solutions Ltd.", vendorCode: "VND-001", balance: 0 },
  { id: 2, number: "PINV-2024002", vendor: "Global Stationery Co.", vendorCode: "VND-002", balance: 47750 },
  { id: 3, number: "PINV-2024003", vendor: "Fresh Foods Distribution", vendorCode: "VND-003", balance: 243000 },
  { id: 4, number: "PINV-2024004", vendor: "Prime Packaging Ltd.", vendorCode: "VND-004", balance: 207000 },
  { id: 5, number: "PINV-2024005", vendor: "Modern Furniture Works", vendorCode: "VND-005", balance: 497500 },
];

const paymentMethods = ["Bank Transfer", "Cash", "Check", "Card", "Mobile Banking", "Other"];

const statusOptions = ["All", "Pending", "Completed", "Failed", "Refunded"];

function PurchasePayments() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [methodFilter, setMethodFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingPayment, setEditingPayment] = useState(null);
  const [viewPayment, setViewPayment] = useState(null);
  const [formData, setFormData] = useState({
    paymentNumber: "",
    invoiceNumber: "",
    vendorName: "",
    vendorCode: "",
    paymentDate: "",
    paymentMethod: "Bank Transfer",
    referenceNumber: "",
    amount: 0,
    status: "Pending",
    notes: ""
  });

  const filteredPayments = mockPurchasePayments.filter(pay => {
    const matchesSearch = pay.paymentNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pay.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pay.vendorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pay.referenceNumber.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || pay.status === statusFilter;
    const matchesMethod = !methodFilter || pay.paymentMethod === methodFilter;
    return matchesSearch && matchesStatus && matchesMethod;
  });

  const totalPayments = filteredPayments.length;
  const completedCount = filteredPayments.filter(p => p.status === "Completed").length;
  const pendingCount = filteredPayments.filter(p => p.status === "Pending").length;
  const failedCount = filteredPayments.filter(p => p.status === "Failed").length;
  const totalAmount = filteredPayments.reduce((sum, p) => sum + p.amount, 0);
  const completedAmount = filteredPayments.filter(p => p.status === "Completed").reduce((sum, p) => sum + p.amount, 0);

  const getStatusBadge = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      Completed: "bg-green-100 text-green-700",
      Failed: "bg-red-100 text-red-700",
      Refunded: "bg-blue-100 text-blue-700"
    };
    const icons = {
      Pending: <Clock size={12} />,
      Completed: <CheckCircle size={12} />,
      Failed: <XCircle size={12} />,
      Refunded: <ArrowUpRight size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <Clock size={12} />}
        {status}
      </span>
    );
  };

  const getMethodIcon = (method) => {
    const icons = {
      "Bank Transfer": <Building size={14} />,
      "Cash": <Banknote size={14} />,
      "Check": <FileText size={14} />,
      "Card": <CreditCard size={14} />,
      "Mobile Banking": <Package size={14} />,
      "Other": <DollarSign size={14} />
    };
    return icons[method] || <DollarSign size={14} />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (pay = null) => {
    if (pay) {
      setEditingPayment(pay);
      setFormData({ ...pay });
    } else {
      setEditingPayment(null);
      const newNumber = `PPY-${String(mockPurchasePayments.length + 1).padStart(7, '0')}`;
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        paymentNumber: newNumber,
        invoiceNumber: "",
        vendorName: "",
        vendorCode: "",
        paymentDate: today,
        paymentMethod: "Bank Transfer",
        referenceNumber: "",
        amount: 0,
        status: "Pending",
        notes: ""
      });
    }
    setShowModal(true);
  };

  const handleView = (pay) => {
    setViewPayment(pay);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Purchase Payment:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this payment record?")) {
      console.log("Delete Payment:", id);
    }
  };

  const handleInvoiceChange = (e) => {
    const invoice = mockInvoices.find(i => i.number === e.target.value);
    setFormData(prev => ({
      ...prev,
      invoiceNumber: e.target.value,
      vendorName: invoice ? invoice.vendor : "",
      vendorCode: invoice ? invoice.vendorCode : "",
      amount: invoice ? invoice.balance : 0
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Purchase Payments</h1>
          <p className="text-sm text-slate-500 mt-1">Manage payments to vendors</p>
        </div>
        <CommonButton label="Record Payment" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Payments</p>
              <h2 className="text-2xl font-bold text-slate-800">{totalPayments}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Completed</p>
              <h2 className="text-2xl font-bold text-slate-800">{completedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Pending</p>
              <h2 className="text-2xl font-bold text-slate-800">{pendingCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><XCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Failed</p>
              <h2 className="text-2xl font-bold text-slate-800">{failedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Amount</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-emerald-100 text-emerald-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Completed Amount</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(completedAmount)}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search payments..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={statusOptions}
                placeholder="All Status"
              />
              <SelectField
                label="Method"
                name="methodFilter"
                value={methodFilter}
                onChange={(e) => setMethodFilter(e.target.value)}
                options={["", ...paymentMethods]}
                placeholder="All Methods"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Payment No.</th>
                <th className="px-5 py-4">Invoice No.</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Payment Date</th>
                <th className="px-5 py-4">Method</th>
                <th className="px-5 py-4">Reference</th>
                <th className="px-5 py-4">Amount</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.map(pay => (
                <tr key={pay.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{pay.paymentNumber}</td>
                  <td className="px-5 py-4 font-mono text-slate-600">{pay.invoiceNumber}</td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-slate-800">{pay.vendorName}</p>
                      <p className="text-xs text-slate-500">{pay.vendorCode}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{pay.paymentDate}</td>
                  <td className="px-5 py-4">
                    <span className="flex items-center gap-1 px-2 py-1 bg-slate-50 rounded-lg">
                      {getMethodIcon(pay.paymentMethod)}
                      <span className="text-sm text-slate-600">{pay.paymentMethod}</span>
                    </span>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-600">{pay.referenceNumber}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(pay.amount)}</td>
                  <td className="px-5 py-4">{getStatusBadge(pay.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(pay)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(pay)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Download Receipt" onClick={() => console.log("Download Receipt:", pay.paymentNumber)}>
                        <Receipt size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(pay.id)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="p-5 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing {filteredPayments.length} of {mockPurchasePayments.length} payments</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingPayment ? "Edit Payment" : "Record Payment"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Payment Number"
              name="paymentNumber"
              value={formData.paymentNumber}
              onChange={(e) => setFormData({...formData, paymentNumber: e.target.value.toUpperCase()})}
              required
              readOnly={!!editingPayment}
            />
            <SelectField
              label="Invoice"
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={handleInvoiceChange}
              options={["", ...mockInvoices.map(i => i.number)]}
              placeholder="Select Invoice"
              required
            />
            <InputField
              label="Vendor Name"
              name="vendorName"
              value={formData.vendorName}
              onChange={(e) => setFormData({...formData, vendorName: e.target.value})}
              readOnly
            />
            <InputField
              label="Vendor Code"
              name="vendorCode"
              value={formData.vendorCode}
              onChange={(e) => setFormData({...formData, vendorCode: e.target.value})}
              readOnly
            />
            <InputField
              label="Payment Date"
              name="paymentDate"
              type="date"
              value={formData.paymentDate}
              onChange={(e) => setFormData({...formData, paymentDate: e.target.value})}
              required
            />
            <SelectField
              label="Payment Method"
              name="paymentMethod"
              value={formData.paymentMethod}
              onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
              options={paymentMethods}
              required
            />
            <InputField
              label="Reference Number"
              name="referenceNumber"
              value={formData.referenceNumber}
              onChange={(e) => setFormData({...formData, referenceNumber: e.target.value.toUpperCase()})}
              placeholder="TXN/Bank ref number"
            />
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={statusOptions.filter(s => s !== "All")}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
            <InputField
              label="Amount"
              name="amount"
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({...formData, amount: parseFloat(e.target.value) || 0})}
              required
            />
            <InputField
              label="Invoice Balance"
              name="invoiceBalance"
              type="number"
              step="0.01"
              value={mockInvoices.find(i => i.number === formData.invoiceNumber)?.balance || 0}
              readOnly
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Payment notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingPayment ? "Update Payment" : "Record Payment"} color="primary" icon={DollarSign} />
          </div>
        </form>
      </CommonModal>

      {viewPayment && (
        <CommonModal
          isOpen={!!viewPayment}
          onClose={() => setViewPayment(null)}
          title="Payment Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Payment Number</label><p className="font-mono font-medium">{viewPayment.paymentNumber}</p></div>
              <div><label className="text-sm text-slate-500">Invoice Number</label><p className="font-mono">{viewPayment.invoiceNumber}</p></div>
              <div><label className="text-sm text-slate-500">Vendor</label><p>{viewPayment.vendorName} <span className="text-slate-500">({viewPayment.vendorCode})</span></p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewPayment.status)}</p></div>
              <div><label className="text-sm text-slate-500">Payment Date</label><p>{viewPayment.paymentDate}</p></div>
              <div><label className="text-sm text-slate-500">Payment Method</label>
                <p className="flex items-center gap-1">
                  {getMethodIcon(viewPayment.paymentMethod)}
                  <span>{viewPayment.paymentMethod}</span>
                </p>
              </div>
              <div><label className="text-sm text-slate-500">Reference Number</label><p className="font-mono">{viewPayment.referenceNumber}</p></div>
              <div><label className="text-sm text-slate-500">Amount</label><p className="font-bold text-lg text-slate-800">{formatCurrency(viewPayment.amount)}</p></div>
            </div>

            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewPayment.notes}</p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewPayment(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewPayment(null); handleOpenModal(viewPayment); }} />
              <CommonButton label="Print Receipt" color="primary" icon={Receipt} onClick={() => { setViewPayment(null); console.log("Print receipt:", viewPayment.paymentNumber); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default PurchasePayments;