import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, FileText, Download, DollarSign, AlertCircle, CheckCircle, XCircle, Clock, User, Truck, Package } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockPurchaseInvoices = [
  { id: 1, invoiceNumber: "PINV-2024001", poNumber: "PO-2024001", vendorName: "Tech Solutions Ltd.", vendorCode: "VND-001", invoiceDate: "2024-01-15", dueDate: "2024-02-14", status: "Paid", subtotal: 150000, taxAmount: 22500, discountAmount: 5000, totalAmount: 167500, paidAmount: 167500, balanceAmount: 0, currency: "BDT", itemsCount: 5, notes: "Invoice for PO-2024001 - Laptop order" },
  { id: 2, invoiceNumber: "PINV-2024002", poNumber: "PO-2024002", vendorName: "Global Stationery Co.", vendorCode: "VND-002", invoiceDate: "2024-01-18", dueDate: "2024-02-02", status: "Partial", subtotal: 85000, taxAmount: 12750, discountAmount: 0, totalAmount: 97750, paidAmount: 50000, balanceAmount: 47750, currency: "BDT", itemsCount: 12, notes: "Office supplies invoice" },
  { id: 3, invoiceNumber: "PINV-2024003", poNumber: "PO-2024003", vendorName: "Fresh Foods Distribution", vendorCode: "VND-003", invoiceDate: "2024-01-20", dueDate: "2024-01-20", status: "Pending", subtotal: 220000, taxAmount: 33000, discountAmount: 10000, totalAmount: 243000, paidAmount: 0, balanceAmount: 243000, currency: "BDT", itemsCount: 25, notes: "Fresh produce - COD" },
  { id: 4, invoiceNumber: "PINV-2024004", poNumber: "PO-2024004", vendorName: "Prime Packaging Ltd.", vendorCode: "VND-004", invoiceDate: "2024-01-10", dueDate: "2024-02-24", status: "Overdue", subtotal: 180000, taxAmount: 27000, discountAmount: 0, totalAmount: 207000, paidAmount: 0, balanceAmount: 207000, currency: "BDT", itemsCount: 8, notes: "Packaging materials" },
  { id: 5, invoiceNumber: "PINV-2024005", poNumber: "PO-2024005", vendorName: "Modern Furniture Works", vendorCode: "VND-005", invoiceDate: "2024-01-22", dueDate: "2024-03-22", status: "Draft", subtotal: 450000, taxAmount: 67500, discountAmount: 20000, totalAmount: 497500, paidAmount: 0, balanceAmount: 497500, currency: "BDT", itemsCount: 15, notes: "Office furniture order" },
  { id: 6, invoiceNumber: "PINV-2024006", poNumber: "PO-2024006", vendorName: "Alpha Chemicals", vendorCode: "VND-006", invoiceDate: "2024-01-25", dueDate: "2024-02-24", status: "Cancelled", subtotal: 75000, taxAmount: 11250, discountAmount: 0, totalAmount: 86250, paidAmount: 0, balanceAmount: 0, currency: "BDT", itemsCount: 6, notes: "Cleaning chemicals - order cancelled" },
];

const mockVendors = [
  { id: 1, name: "Tech Solutions Ltd.", code: "VND-001" },
  { id: 2, name: "Global Stationery Co.", code: "VND-002" },
  { id: 3, name: "Fresh Foods Distribution", code: "VND-003" },
  { id: 4, name: "Prime Packaging Ltd.", code: "VND-004" },
  { id: 5, name: "Modern Furniture Works", code: "VND-005" },
  { id: 6, name: "Alpha Chemicals", code: "VND-006" },
];

const mockPOs = [
  { id: 1, number: "PO-2024001", vendor: "Tech Solutions Ltd." },
  { id: 2, number: "PO-2024002", vendor: "Global Stationery Co." },
  { id: 3, number: "PO-2024003", vendor: "Fresh Foods Distribution" },
  { id: 4, number: "PO-2024004", vendor: "Prime Packaging Ltd." },
  { id: 5, number: "PO-2024005", vendor: "Modern Furniture Works" },
  { id: 6, number: "PO-2024006", vendor: "Alpha Chemicals" },
];

const statusOptions = ["All", "Draft", "Pending", "Partial", "Paid", "Overdue", "Cancelled"];

function PurchaseInvoices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [vendorFilter, setVendorFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [formData, setFormData] = useState({
    invoiceNumber: "",
    poNumber: "",
    vendorId: "",
    vendorName: "",
    invoiceDate: "",
    dueDate: "",
    status: "Draft",
    subtotal: 0,
    taxAmount: 0,
    discountAmount: 0,
    totalAmount: 0,
    paidAmount: 0,
    balanceAmount: 0,
    currency: "BDT",
    itemsCount: 0,
    notes: ""
  });

  const filteredInvoices = mockPurchaseInvoices.filter(invoice => {
    const matchesSearch = invoice.invoiceNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.poNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      invoice.vendorName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || invoice.status === statusFilter;
    const matchesVendor = !vendorFilter || invoice.vendorCode === vendorFilter;
    return matchesSearch && matchesStatus && matchesVendor;
  });

  const totalInvoices = filteredInvoices.length;
  const paidCount = filteredInvoices.filter(i => i.status === "Paid").length;
  const pendingCount = filteredInvoices.filter(i => i.status === "Pending" || i.status === "Partial").length;
  const overdueCount = filteredInvoices.filter(i => i.status === "Overdue").length;
  const totalAmount = filteredInvoices.reduce((sum, i) => sum + i.totalAmount, 0);
  const totalPaid = filteredInvoices.reduce((sum, i) => sum + i.paidAmount, 0);
  const totalBalance = filteredInvoices.reduce((sum, i) => sum + i.balanceAmount, 0);

  const getStatusBadge = (status) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Partial: "bg-blue-100 text-blue-700",
      Paid: "bg-green-100 text-green-700",
      Overdue: "bg-red-100 text-red-700",
      Cancelled: "bg-gray-100 text-gray-500 line-through"
    };
    const icons = {
      Draft: <FileText size={12} />,
      Pending: <Clock size={12} />,
      Partial: <DollarSign size={12} />,
      Paid: <CheckCircle size={12} />,
      Overdue: <AlertCircle size={12} />,
      Cancelled: <XCircle size={12} />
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

  const handleOpenModal = (invoice = null) => {
    if (invoice) {
      setEditingInvoice(invoice);
      setFormData({ ...invoice });
    } else {
      setEditingInvoice(null);
      const newNumber = `PINV-${String(mockPurchaseInvoices.length + 1).padStart(7, '0')}`;
      const today = new Date().toISOString().split('T')[0];
      const dueDate = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      setFormData({
        invoiceNumber: newNumber,
        poNumber: "",
        vendorId: "",
        vendorName: "",
        invoiceDate: today,
        dueDate: dueDate,
        status: "Draft",
        subtotal: 0,
        taxAmount: 0,
        discountAmount: 0,
        totalAmount: 0,
        paidAmount: 0,
        balanceAmount: 0,
        currency: "BDT",
        itemsCount: 0,
        notes: ""
      });
    }
    setShowModal(true);
  };

  const handleView = (invoice) => {
    setViewInvoice(invoice);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Purchase Invoice:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase invoice?")) {
      console.log("Delete Purchase Invoice:", id);
    }
  };

  const handleVendorChange = (e) => {
    const vendor = mockVendors.find(v => v.id === parseInt(e.target.value));
    setFormData(prev => ({
      ...prev,
      vendorId: e.target.value,
      vendorName: vendor ? vendor.name : ""
    }));
  };

  const handlePOChange = (e) => {
    const po = mockPOs.find(p => p.number === e.target.value);
    setFormData(prev => ({
      ...prev,
      poNumber: e.target.value,
      vendorId: po ? mockVendors.find(v => v.name === po.vendor)?.id?.toString() : "",
      vendorName: po ? po.vendor : ""
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Purchase Invoices</h1>
          <p className="text-sm text-slate-500 mt-1">Manage purchase invoices from vendors</p>
        </div>
        <CommonButton label="Add Invoice" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-6 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Invoices</p>
              <h2 className="text-2xl font-bold text-slate-800">{totalInvoices}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Paid</p>
              <h2 className="text-2xl font-bold text-slate-800">{paidCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Pending/Partial</p>
              <h2 className="text-2xl font-bold text-slate-800">{pendingCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Overdue</p>
              <h2 className="text-2xl font-bold text-slate-800">{overdueCount}</h2>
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
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Outstanding</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalBalance)}</h2>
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
                placeholder="Search invoices..."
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
                label="Vendor"
                name="vendorFilter"
                value={vendorFilter}
                onChange={(e) => setVendorFilter(e.target.value)}
                options={["", ...mockVendors.map(v => v.code)]}
                placeholder="All Vendors"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Invoice No.</th>
                <th className="px-5 py-4">PO No.</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Invoice Date</th>
                <th className="px-5 py-4">Due Date</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Total Amount</th>
                <th className="px-5 py-4">Paid</th>
                <th className="px-5 py-4">Balance</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(invoice => (
                <tr key={invoice.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{invoice.invoiceNumber}</td>
                  <td className="px-5 py-4 font-mono text-slate-600">{invoice.poNumber}</td>
                  <td className="px-5 py-4">
                    <div>
                      <p className="font-medium text-slate-800">{invoice.vendorName}</p>
                      <p className="text-xs text-slate-500">{invoice.vendorCode}</p>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{invoice.invoiceDate}</td>
                  <td className="px-5 py-4 text-slate-600">{invoice.dueDate}</td>
                  <td className="px-5 py-4 text-slate-600">{invoice.itemsCount}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(invoice.totalAmount)}</td>
                  <td className="px-5 py-4 text-green-600">{formatCurrency(invoice.paidAmount)}</td>
                  <td className="px-5 py-4 font-medium text-red-600">{formatCurrency(invoice.balanceAmount)}</td>
                  <td className="px-5 py-4">{getStatusBadge(invoice.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(invoice)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(invoice)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition" title="Download PDF" onClick={() => console.log("Download PDF:", invoice.invoiceNumber)}>
                        <Download size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(invoice.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredInvoices.length} of {mockPurchaseInvoices.length} invoices</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingInvoice ? "Edit Purchase Invoice" : "Add Purchase Invoice"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Invoice Number"
              name="invoiceNumber"
              value={formData.invoiceNumber}
              onChange={(e) => setFormData({...formData, invoiceNumber: e.target.value.toUpperCase()})}
              required
              readOnly={!!editingInvoice}
            />
            <SelectField
              label="Purchase Order"
              name="poNumber"
              value={formData.poNumber}
              onChange={handlePOChange}
              options={["", ...mockPOs.map(p => p.number)]}
              placeholder="Select PO"
            />
            <SelectField
              label="Vendor"
              name="vendorId"
              value={formData.vendorId}
              onChange={handleVendorChange}
              options={mockVendors.map(v => ({ value: v.id.toString(), label: `${v.name} (${v.code})` }))}
              placeholder="Select Vendor"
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
              label="Invoice Date"
              name="invoiceDate"
              type="date"
              value={formData.invoiceDate}
              onChange={(e) => setFormData({...formData, invoiceDate: e.target.value})}
              required
            />
            <InputField
              label="Due Date"
              name="dueDate"
              type="date"
              value={formData.dueDate}
              onChange={(e) => setFormData({...formData, dueDate: e.target.value})}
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

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg">
            <InputField
              label="Paid Amount"
              name="paidAmount"
              type="number"
              step="0.01"
              value={formData.paidAmount}
              onChange={(e) => setFormData({...formData, paidAmount: parseFloat(e.target.value) || 0})}
            />
            <InputField
              label="Balance Amount"
              name="balanceAmount"
              type="number"
              step="0.01"
              value={formData.balanceAmount}
              onChange={(e) => setFormData({...formData, balanceAmount: parseFloat(e.target.value) || 0})}
              readOnly
            />
            <SelectField
              label="Currency"
              name="currency"
              value={formData.currency}
              onChange={(e) => setFormData({...formData, currency: e.target.value})}
              options={["BDT", "USD", "EUR"]}
              required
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
            <CommonButton type="submit" label={editingInvoice ? "Update Invoice" : "Add Invoice"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewInvoice && (
        <CommonModal
          isOpen={!!viewInvoice}
          onClose={() => setViewInvoice(null)}
          title="Invoice Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Invoice Number</label><p className="font-mono font-medium">{viewInvoice.invoiceNumber}</p></div>
              <div><label className="text-sm text-slate-500">PO Number</label><p className="font-mono">{viewInvoice.poNumber}</p></div>
              <div><label className="text-sm text-slate-500">Vendor</label><p>{viewInvoice.vendorName} <span className="text-slate-500">({viewInvoice.vendorCode})</span></p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewInvoice.status)}</p></div>
              <div><label className="text-sm text-slate-500">Invoice Date</label><p>{viewInvoice.invoiceDate}</p></div>
              <div><label className="text-sm text-slate-500">Due Date</label><p>{viewInvoice.dueDate}</p></div>
              <div><label className="text-sm text-slate-500">Items Count</label><p>{viewInvoice.itemsCount}</p></div>
              <div><label className="text-sm text-slate-500">Currency</label><p>{viewInvoice.currency}</p></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
              <div><label className="text-sm text-slate-500">Subtotal</label><p className="font-medium">{formatCurrency(viewInvoice.subtotal)}</p></div>
              <div><label className="text-sm text-slate-500">Tax Amount</label><p className="font-medium">{formatCurrency(viewInvoice.taxAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Discount</label><p className="font-medium">{formatCurrency(viewInvoice.discountAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Total Amount</label><p className="font-bold text-lg">{formatCurrency(viewInvoice.totalAmount)}</p></div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-blue-50 rounded-lg">
              <div><label className="text-sm text-slate-500">Paid Amount</label><p className="font-medium text-green-600">{formatCurrency(viewInvoice.paidAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Balance Amount</label><p className="font-medium text-red-600">{formatCurrency(viewInvoice.balanceAmount)}</p></div>
              <div><label className="text-sm text-slate-500">Payment Status</label><p className="font-medium">{viewInvoice.paidAmount >= viewInvoice.totalAmount ? "Fully Paid" : viewInvoice.paidAmount > 0 ? "Partially Paid" : "Unpaid"}</p></div>
            </div>

            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewInvoice.notes}</p>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewInvoice(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewInvoice(null); handleOpenModal(viewInvoice); }} />
              <CommonButton label="Record Payment" color="primary" icon={DollarSign} onClick={() => { setViewInvoice(null); console.log("Record payment for:", viewInvoice.invoiceNumber); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default PurchaseInvoices;