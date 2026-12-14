import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, FileText, Download, DollarSign, AlertCircle, CheckCircle, XCircle, Clock, User, Truck, Package, RotateCcw, ArrowLeft, ArrowRight } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockPurchaseReturns = [
  { id: 1, returnNumber: "PRT-2024001", invoiceNumber: "PINV-2024001", poNumber: "PO-2024001", vendorName: "Tech Solutions Ltd.", vendorCode: "VND-001", returnDate: "2024-01-16", status: "Completed", reason: "Defective Items", subtotal: 35000, taxAmount: 5250, discountAmount: 0, totalAmount: 40250, refundAmount: 40250, itemsCount: 2, notes: "2 laptops had defective screens" },
  { id: 2, returnNumber: "PRT-2024002", invoiceNumber: "PINV-2024002", poNumber: "PO-2024002", vendorName: "Global Stationery Co.", vendorCode: "VND-002", returnDate: "2024-01-19", status: "Pending", reason: "Wrong Items Delivered", subtotal: 15000, taxAmount: 2250, discountAmount: 0, totalAmount: 17250, refundAmount: 0, itemsCount: 3, notes: "Received wrong stationery items" },
  { id: 3, returnNumber: "PRT-2024003", invoiceNumber: "PINV-2024003", poNumber: "PO-2024003", vendorName: "Fresh Foods Distribution", vendorCode: "VND-003", returnDate: "2024-01-21", status: "Approved", reason: "Quality Issues", subtotal: 25000, taxAmount: 3750, discountAmount: 0, totalAmount: 28750, refundAmount: 0, itemsCount: 5, notes: "Produce quality below standards" },
  { id: 4, returnNumber: "PRT-2024004", invoiceNumber: "PINV-2024004", poNumber: "PO-2024004", vendorName: "Prime Packaging Ltd.", vendorCode: "VND-004", returnDate: "2024-01-22", status: "Rejected", reason: "Damaged in Transit", subtotal: 12000, taxAmount: 1800, discountAmount: 0, totalAmount: 13800, refundAmount: 0, itemsCount: 4, notes: "Packaging materials damaged" },
  { id: 5, returnNumber: "PRT-2024005", invoiceNumber: "PINV-2024005", poNumber: "PO-2024005", vendorName: "Modern Furniture Works", vendorCode: "VND-005", returnDate: "2024-01-23", status: "Draft", reason: "Excess Quantity", subtotal: 50000, taxAmount: 7500, discountAmount: 0, totalAmount: 57500, refundAmount: 0, itemsCount: 6, notes: "Received more chairs than ordered" },
];

const mockInvoices = [
  { id: 1, number: "PINV-2024001", vendor: "Tech Solutions Ltd.", vendorCode: "VND-001" },
  { id: 2, number: "PINV-2024002", vendor: "Global Stationery Co.", vendorCode: "VND-002" },
  { id: 3, number: "PINV-2024003", vendor: "Fresh Foods Distribution", vendorCode: "VND-003" },
  { id: 4, number: "PINV-2024004", vendor: "Prime Packaging Ltd.", vendorCode: "VND-004" },
  { id: 5, number: "PINV-2024005", vendor: "Modern Furniture Works", vendorCode: "VND-005" },
];

const reasonOptions = ["Defective Items", "Wrong Items Delivered", "Quality Issues", "Damaged in Transit", "Excess Quantity", "Late Delivery", "Other"];

const statusOptions = ["All", "Draft", "Pending", "Approved", "Rejected", "Completed"];

function PurchaseReturns() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingReturn, setEditingReturn] = useState(null);
  const [viewReturn, setViewReturn] = useState(null);
  const [formData, setFormData] = useState({
    returnNumber: "",
    invoiceNumber: "",
    vendorName: "",
    vendorCode: "",
    returnDate: "",
    status: "Draft",
    reason: "",
    subtotal: 0,
    taxAmount: 0,
    discountAmount: 0,
    totalAmount: 0,
    refundAmount: 0,
    itemsCount: 0,
    notes: ""
  });

  const filteredReturns = mockPurchaseReturns.filter(ret => {
    const matchesSearch = ret.returnNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.vendorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || ret.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalReturns = filteredReturns.length;
  const completedCount = filteredReturns.filter(r => r.status === "Completed").length;
  const pendingCount = filteredReturns.filter(r => r.status === "Pending" || r.status === "Approved").length;
  const rejectedCount = filteredReturns.filter(r => r.status === "Rejected").length;
  const totalAmount = filteredReturns.reduce((sum, r) => sum + r.totalAmount, 0);
  const totalRefunded = filteredReturns.reduce((sum, r) => sum + r.refundAmount, 0);

  const getStatusBadge = (status) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Approved: "bg-blue-100 text-blue-700",
      Rejected: "bg-red-100 text-red-700",
      Completed: "bg-green-100 text-green-700"
    };
    const icons = {
      Draft: <FileText size={12} />,
      Pending: <Clock size={12} />,
      Approved: <CheckCircle size={12} />,
      Rejected: <XCircle size={12} />,
      Completed: <CheckCircle size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <FileText size={12} />}
        {status}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (ret = null) => {
    if (ret) {
      setEditingReturn(ret);
      setFormData({ ...ret });
    } else {
      setEditingReturn(null);
      const newNumber = `PRT-${String(mockPurchaseReturns.length + 1).padStart(7, '0')}`;
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        returnNumber: newNumber,
        invoiceNumber: "",
        vendorName: "",
        vendorCode: "",
        returnDate: today,
        status: "Draft",
        reason: "",
        subtotal: 0,
        taxAmount: 0,
        discountAmount: 0,
        totalAmount: 0,
        refundAmount: 0,
        itemsCount: 0,
        notes: ""
      });
    }
    setShowModal(true);
  };

  const handleView = (ret) => {
    setViewReturn(ret);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Purchase Return:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase return?")) {
      console.log("Delete Purchase Return:", id);
    }
  };

  const handleInvoiceChange = (e) => {
    const invoice = mockInvoices.find(i => i.number === e.target.value);
    setFormData(prev => ({
      ...prev,
      invoiceNumber: e.target.value,
      vendorName: invoice ? invoice.vendor : "",
      vendorCode: invoice ? invoice.vendorCode : ""
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Purchase Returns</h1>
          <p className="text-sm text-slate-500 mt-1">Manage purchase returns to vendors</p>
        </div>
        <CommonButton label="Create Return" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><RotateCcw size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Returns</p>
              <h2 className="text-2xl font-bold text-slate-800">{totalReturns}</h2>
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
              <p className="text-sm text-slate-500">Pending/Approved</p>
              <h2 className="text-2xl font-bold text-slate-800">{pendingCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><XCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Rejected</p>
              <h2 className="text-2xl font-bold text-slate-800">{rejectedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Return Value</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Refunded Amount</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalRefunded)}</h2>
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
                placeholder="Search returns..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <SelectField
              label="Status"
              name="statusFilter"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              options={statusOptions}
              placeholder="All Status"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Return No.</th>
                <th className="px-5 py-4">Invoice No.</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Return Date</th>
                <th className="px-5 py-4">Reason</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Total Amount</th>
                <th className="px-5 py-4">Refunded</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReturns.map(ret => (
                <tr key={ret.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{ret.returnNumber}</td>
                  <td className="px-5 py-4 font-mono text-slate-600">{ret.invoiceNumber}</td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-slate-800">{ret.vendorName}</p>
                      <p className="text-xs text-slate-500">{ret.vendorCode}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{ret.returnDate}</td>
                  <td className="px-5 py-4 text-slate-600">{ret.reason}</td>
                  <td className="px-5 py-4 text-slate-600">{ret.itemsCount}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(ret.totalAmount)}</td>
                  <td className="px-5 py-4 text-green-600">{formatCurrency(ret.refundAmount)}</td>
                  <td className="px-5 py-4">{getStatusBadge(ret.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(ret)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(ret)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Download PDF" onClick={() => console.log("Download PDF:", ret.returnNumber)}>
                        <Download size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(ret.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredReturns.length} of {mockPurchaseReturns.length} returns</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingReturn ? "Edit Purchase Return" : "Create Purchase Return"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Return Number"
              name="returnNumber"
              value={formData.returnNumber}
              onChange={(e) => setFormData({...formData, returnNumber: e.target.value.toUpperCase()})}
              required
              readOnly={!!editingReturn}
            />
            <SelectField
              label="Reference Invoice"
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
              label="Return Date"
              name="returnDate"
              type="date"
              value={formData.returnDate}
              onChange={(e) => setFormData({...formData, returnDate: e.target.value})}
              required
            />
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={statusOptions.filter(s => s !== "All")}
              required
            />
            <SelectField
              label="Return Reason"
              name="reason"
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
              options={reasonOptions}
              placeholder="Select Reason"
              required
            />
            <InputField
              label="Items Count"
              name="itemsCount"
              type="number"
              value={formData.itemsCount}
              onChange={(e) => setFormData({...formData, itemsCount: parseInt(e.target.value) || 0})}
              min="0"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
            <InputField
              label="Subtotal"
              name="subtotal"
              type="number"
              step="0.01"
              value={formData.subtotal}
              onChange={(e) => setFormData({...formData, subtotal: parseFloat(e.target.value) || 0})}
              required
            />
            <InputField
              label="Tax Amount"
              name="taxAmount"
              type="number"
              step="0.01"
              value={formData.taxAmount}
              onChange={(e) => setFormData({...formData, taxAmount: parseFloat(e.target.value) || 0})}
            />
            <InputField
              label="Discount"
              name="discountAmount"
              type="number"
              step="0.01"
              value={formData.discountAmount}
              onChange={(e) => setFormData({...formData, discountAmount: parseFloat(e.target.value) || 0})}
            />
            <InputField
              label="Total Amount"
              name="totalAmount"
              type="number"
              step="0.01"
              value={formData.totalAmount}
              onChange={(e) => setFormData({...formData, totalAmount: parseFloat(e.target.value) || 0})}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-green-50 rounded-lg">
            <InputField
              label="Refund Amount"
              name="refundAmount"
              type="number"
              step="0.01"
              value={formData.refundAmount}
              onChange={(e) => setFormData({...formData, refundAmount: parseFloat(e.target.value) || 0})}
            />
            <InputField
              label="Refund Status"
              name="refundStatus"
              type="text"
              value={formData.refundAmount >= formData.totalAmount ? "Fully Refunded" : formData.refundAmount > 0 ? "Partially Refunded" : "Not Refunded"}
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
              placeholder="Additional notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingReturn ? "Update Return" : "Create Return"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewReturn && (
        <CommonModal
          isOpen={!!viewReturn}
          onClose={() => setViewReturn(null)}
          title="Return Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Return Number</label><p className="font-mono font-medium">{viewReturn.returnNumber}</p></div>
              <div><label className="text-sm text-slate-500">Invoice Number</label><p className="font-mono">{viewReturn.invoiceNumber}</p></div>
              <div><label className="text-sm text-slate-500">Vendor</label><p>{viewReturn.vendorName} <span className="text-slate-500">({viewReturn.vendorCode})</span></p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewReturn.status)}</p></div>
              <div><label className="text-sm text-slate-500">Return Date</label><p>{viewReturn.returnDate}</p></div>
              <div><label className="text-sm text-slate-500">Reason</label><p>{viewReturn.reason}</p></div>
              <div><label className="text-sm text-slate-500">Items Count</label><p>{viewReturn.itemsCount}</p></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
              <div><label className="text-sm text-slate-500">Subtotal</label><p className="font-medium">{formatCurrency(viewReturn.subtotal)}</p></div>
              <div><label className="text-sm text-slate-500">Tax Amount</label><p className="font-medium">{formatCurrency(viewReturn.taxAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Discount</label><p className="font-medium">{formatCurrency(viewReturn.discountAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Total Amount</label><p className="font-bold text-lg">{formatCurrency(viewReturn.totalAmount)}</p></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-green-50 rounded-lg">
              <div><label className="text-sm text-slate-500">Refund Amount</label><p className="font-medium text-green-600">{formatCurrency(viewReturn.refundAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Refund Status</label><p className="font-medium">{viewReturn.refundAmount >= viewReturn.totalAmount ? "Fully Refunded" : viewReturn.refundAmount > 0 ? "Partially Refunded" : "Not Refunded"}</p></div>
            </div>

            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewReturn.notes}</p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewReturn(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewReturn(null); handleOpenModal(viewReturn); }} />
              <CommonButton label="Process Refund" color="primary" icon={DollarSign} onClick={() => { setViewReturn(null); console.log("Process refund for:", viewReturn.returnNumber); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default PurchaseReturns;