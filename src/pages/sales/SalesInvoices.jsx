import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Package, DollarSign, FileText, Download, Printer, MoreHorizontal, AlertCircle, CheckCircle, Clock } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockInvoices = [
  { id: 1, invoiceNo: "INV-2024-001", orderNo: "SO-2024-001", date: "2024-12-10", dueDate: "2024-12-25", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 5, subtotal: 125000, tax: 18750, discount: 5000, total: 138750, paid: 50000, balance: 88750, status: "Partial", paymentStatus: "Partial", warehouse: "Main Warehouse", salesPerson: "John Doe", notes: "Net 15 terms" },
  { id: 2, invoiceNo: "INV-2024-002", orderNo: "SO-2024-002", date: "2024-12-09", dueDate: "2024-12-24", customer: "Fatima Rahman", customerCode: "CUS-002", items: 3, subtotal: 45000, tax: 6750, discount: 0, total: 51750, paid: 51750, balance: 0, status: "Paid", paymentStatus: "Paid", warehouse: "Main Warehouse", salesPerson: "Jane Smith", notes: "" },
  { id: 3, invoiceNo: "INV-2024-003", orderNo: "SO-2024-003", date: "2024-12-08", dueDate: "2024-12-23", customer: "Karim Enterprise", customerCode: "CUS-003", items: 8, subtotal: 280000, tax: 42000, discount: 14000, total: 308000, paid: 0, balance: 308000, status: "Unpaid", paymentStatus: "Unpaid", warehouse: "Branch 1", salesPerson: "John Doe", notes: "Bulk order discount applied" },
  { id: 4, invoiceNo: "INV-2024-004", orderNo: "SO-2024-004", date: "2024-12-07", dueDate: "2024-12-22", customer: "Walk-in Customer", customerCode: "WALK-IN", items: 2, subtotal: 15000, tax: 2250, discount: 0, total: 17250, paid: 17250, balance: 0, status: "Paid", paymentStatus: "Paid", warehouse: "Main Warehouse", salesPerson: "Mike Wilson", notes: "" },
  { id: 5, invoiceNo: "INV-2024-005", orderNo: "SO-2024-005", date: "2024-12-06", dueDate: "2024-12-21", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 4, subtotal: 89000, tax: 13350, discount: 2000, total: 100350, paid: 0, balance: 100350, status: "Overdue", paymentStatus: "Unpaid", warehouse: "Main Warehouse", salesPerson: "Jane Smith", notes: "Customer cancelled order" },
  { id: 6, invoiceNo: "INV-2024-006", orderNo: "SO-2024-006", date: "2024-12-05", dueDate: "2024-12-20", customer: "Rahim Traders", customerCode: "CUS-004", items: 6, subtotal: 156000, tax: 23400, discount: 5000, total: 174400, paid: 100000, balance: 74400, status: "Partial", paymentStatus: "Partial", warehouse: "Branch 2", salesPerson: "John Doe", notes: "Waiting for stock confirmation" },
];

const statusOptions = ["All", "Draft", "Sent", "Paid", "Partial", "Overdue", "Cancelled"];
const paymentStatusOptions = ["All", "Paid", "Partial", "Unpaid"];
const warehouseOptions = ["All", "Main Warehouse", "Branch 1", "Branch 2"];

const getStatusBadge = (status) => {
  const styles = {
    Draft: "bg-gray-100 text-gray-700",
    Sent: "bg-blue-100 text-blue-700",
    Paid: "bg-green-100 text-green-700",
    Partial: "bg-yellow-100 text-yellow-700",
    Overdue: "bg-red-100 text-red-700",
    Cancelled: "bg-slate-100 text-slate-700"
  };
  const icons = {
    Draft: FileText,
    Sent: Clock,
    Paid: CheckCircle,
    Partial: AlertCircle,
    Overdue: AlertCircle,
    Cancelled: Trash2
  };
  const Icon = icons[status] || FileText;
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      <Icon size={10} />
      {status}
    </span>
  );
};

const getPaymentStatusBadge = (status) => {
  const styles = {
    Paid: "bg-green-100 text-green-700",
    Partial: "bg-yellow-100 text-yellow-700",
    Unpaid: "bg-red-100 text-red-700"
  };
  return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 2 }).format(amount);
};

function SalesInvoices() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [warehouseFilter, setWarehouseFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingInvoice, setEditingInvoice] = useState(null);
  const [viewInvoice, setViewInvoice] = useState(null);
  const [formData, setFormData] = useState({
    invoiceNo: "", orderNo: "", date: "", dueDate: "", customer: "", warehouse: "Main Warehouse", salesPerson: "", notes: "", items: []
  });

  const filteredInvoices = mockInvoices.filter(inv => {
    const matchesSearch = inv.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      inv.customerCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || inv.status === statusFilter;
    const matchesPayment = paymentFilter === "All" || inv.paymentStatus === paymentFilter;
    const matchesWarehouse = warehouseFilter === "All" || inv.warehouse === warehouseFilter;
    return matchesSearch && matchesStatus && matchesPayment && matchesWarehouse;
  });

  const paidCount = filteredInvoices.filter(i => i.status === "Paid").length;
  const partialCount = filteredInvoices.filter(i => i.status === "Partial").length;
  const unpaidCount = filteredInvoices.filter(i => i.status === "Unpaid").length;
  const overdueCount = filteredInvoices.filter(i => i.status === "Overdue").length;
  const totalAmount = filteredInvoices.reduce((sum, i) => sum + i.total, 0);
  const totalBalance = filteredInvoices.reduce((sum, i) => sum + i.balance, 0);

  const handleOpenModal = (invoice = null) => {
    if (invoice) {
      setEditingInvoice(invoice);
      setFormData({ ...invoice });
    } else {
      setEditingInvoice(null);
      const today = new Date().toISOString().split('T')[0];
      const dueDate = new Date(Date.now() + 15 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
      setFormData({
        invoiceNo: `INV-2024-${String(mockInvoices.length + 1).padStart(3, '0')}`,
        orderNo: "",
        date: today,
        dueDate: dueDate,
        customer: "",
        warehouse: "Main Warehouse",
        salesPerson: "John Doe",
        notes: "",
        items: []
      });
    }
    setShowModal(true);
  };

  const handleView = (invoice) => {
    setViewInvoice(invoice);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save invoice:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this invoice?")) {
      console.log("Delete invoice:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sales Invoices</h1>
          <p className="text-sm text-slate-500 mt-1">Manage sales invoices and payments</p>
        </div>
        <CommonButton label="Create Invoice" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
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
              <p className="text-sm text-slate-500">Partial</p>
              <h2 className="text-2xl font-bold text-slate-800">{partialCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Unpaid</p>
              <h2 className="text-2xl font-bold text-slate-800">{unpaidCount}</h2>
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
            <div className="p-3 rounded-xl bg-slate-100 text-slate-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Invoiced</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><DollarSign size={24} /></div>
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
                label="Payment"
                name="paymentFilter"
                value={paymentFilter}
                onChange={(e) => setPaymentFilter(e.target.value)}
                options={paymentStatusOptions}
                placeholder="All Payment"
              />
              <SelectField
                label="Warehouse"
                name="warehouseFilter"
                value={warehouseFilter}
                onChange={(e) => setWarehouseFilter(e.target.value)}
                options={warehouseOptions}
                placeholder="All Warehouses"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Invoice No</th>
                <th className="px-5 py-4">Order No</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Due Date</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Subtotal</th>
                <th className="px-5 py-4">Tax</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Paid</th>
                <th className="px-5 py-4">Balance</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredInvoices.map(inv => (
                <tr key={inv.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700 font-medium">{inv.invoiceNo}</td>
                  <td className="px-5 py-4 font-mono text-slate-500 text-xs">{inv.orderNo}</td>
                  <td className="px-5 py-4 text-slate-600">{inv.date}</td>
                  <td className="px-5 py-4 text-slate-600">{inv.dueDate}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{inv.customer}</p>
                    <p className="text-xs text-slate-500">{inv.customerCode}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{inv.items}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(inv.subtotal)}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(inv.tax)}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{formatCurrency(inv.total)}</td>
                  <td className="px-5 py-4 text-green-600 font-medium">{formatCurrency(inv.paid)}</td>
                  <td className="px-5 py-4 text-red-600 font-medium">{formatCurrency(inv.balance)}</td>
                  <td className="px-5 py-4">{getStatusBadge(inv.status)}</td>
                  <td className="px-5 py-4">{getPaymentStatusBadge(inv.paymentStatus)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(inv)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(inv)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(inv.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredInvoices.length} of {mockInvoices.length} invoices</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingInvoice ? "Edit Sales Invoice" : "Create Sales Invoice"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="Invoice No" name="invoiceNo" value={formData.invoiceNo} onChange={(e) => setFormData({...formData, invoiceNo: e.target.value})} required />
            <SelectField
              label="Order No"
              name="orderNo"
              value={formData.orderNo}
              onChange={(e) => setFormData({...formData, orderNo: e.target.value})}
              options={["SO-2024-001", "SO-2024-002", "SO-2024-003", "SO-2024-004", "SO-2024-005", "SO-2024-006"]}
              placeholder="Select order"
            />
            <InputField label="Date" name="date" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
            <InputField label="Due Date" name="dueDate" type="date" value={formData.dueDate} onChange={(e) => setFormData({...formData, dueDate: e.target.value})} required />
            <SelectField
              label="Customer"
              name="customer"
              value={formData.customer}
              onChange={(e) => setFormData({...formData, customer: e.target.value})}
              options={["Ahmed Hassan", "Fatima Rahman", "Karim Enterprise", "Walk-in Customer", "Rahim Traders"]}
              placeholder="Select customer"
              required
            />
            <SelectField
              label="Warehouse"
              name="warehouse"
              value={formData.warehouse}
              onChange={(e) => setFormData({...formData, warehouse: e.target.value})}
              options={["Main Warehouse", "Branch 1", "Branch 2"]}
              required
            />
            <InputField label="Sales Person" name="salesPerson" value={formData.salesPerson} onChange={(e) => setFormData({...formData, salesPerson: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Invoice Items</label>
            <div className="border border-slate-200 rounded-lg">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-medium text-sm text-slate-700 grid grid-cols-12 gap-4">
                <span className="col-span-5">Product</span>
                <span className="col-span-2">Qty</span>
                <span className="col-span-2">Price</span>
                <span className="col-span-2">Discount</span>
                <span className="col-span-1">Total</span>
              </div>
              {(formData.items.length === 0 ? [{}] : formData.items).map((item, index) => (
                <div key={index} className="px-4 py-3 border-b border-slate-100 grid grid-cols-12 gap-4 items-center">
                  <SelectField
                    name={`item_product_${index}`}
                    value={item.product || ""}
                    onChange={(e) => {
                      const newItems = [...formData.items];
                      newItems[index] = { ...newItems[index], product: e.target.value };
                      setFormData({ ...formData, items: newItems });
                    }}
                    options={["Laptop Dell Inspiron 15", "Wireless Mouse Logitech", "Mechanical Keyboard", "Monitor 24 inch", "USB Cable Type-C"]}
                    placeholder="Select product"
                    className="col-span-5"
                  />
                  <input
                    type="number"
                    min="1"
                    value={item.qty || 1}
                    onChange={(e) => {
                      const newItems = [...formData.items];
                      newItems[index] = { ...newItems[index], qty: parseInt(e.target.value) || 1 };
                      setFormData({ ...formData, items: newItems });
                    }}
                    className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={item.price || 0}
                    onChange={(e) => {
                      const newItems = [...formData.items];
                      newItems[index] = { ...newItems[index], price: parseFloat(e.target.value) || 0 };
                      setFormData({ ...formData, items: newItems });
                    }}
                    className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  />
                  <input
                    type="number"
                    step="0.01"
                    value={item.discount || 0}
                    onChange={(e) => {
                      const newItems = [...formData.items];
                      newItems[index] = { ...newItems[index], discount: parseFloat(e.target.value) || 0 };
                      setFormData({ ...formData, items: newItems });
                    }}
                    className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm"
                  />
                  <span className="col-span-1 font-medium text-slate-800">
                    {formatCurrency(((item.qty || 1) * (item.price || 0)) - (item.discount || 0))}
                  </span>
                  {formData.items.length > 1 && (
                    <button type="button" className="col-span-1 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => {
                      const newItems = formData.items.filter((_, i) => i !== index);
                      setFormData({ ...formData, items: newItems });
                    }}>
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              ))}
              {formData.items.length === 0 && (
                <div className="px-4 py-8 text-center text-slate-500">
                  <Package size={32} className="mx-auto mb-2 text-slate-300" />
                  <p>No items added yet</p>
                </div>
              )}
            </div>
            <CommonButton type="button" label="Add Item" color="outline" icon={Plus} className="mt-2" onClick={() => {
              setFormData({ ...formData, items: [...formData.items, {}] });
            }} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Invoice notes..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingInvoice ? "Update Invoice" : "Create Invoice"} color="primary" />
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className="text-sm text-slate-500">Invoice No</label><p className="font-medium">{viewInvoice.invoiceNo}</p></div>
              <div><label className="text-sm text-slate-500">Order No</label><p>{viewInvoice.orderNo}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewInvoice.date}</p></div>
              <div><label className="text-sm text-slate-500">Due Date</label><p>{viewInvoice.dueDate}</p></div>
              <div><label className="text-sm text-slate-500">Customer</label><p>{viewInvoice.customer} ({viewInvoice.customerCode})</p></div>
              <div><label className="text-sm text-slate-500">Warehouse</label><p>{viewInvoice.warehouse}</p></div>
              <div><label className="text-sm text-slate-500">Sales Person</label><p>{viewInvoice.salesPerson}</p></div>
              <div><label className="text-sm text-slate-500">Items</label><p>{viewInvoice.items}</p></div>
              <div><label className="text-sm text-slate-500">Subtotal</label><p>{formatCurrency(viewInvoice.subtotal)}</p></div>
              <div><label className="text-sm text-slate-500">Tax</label><p>{formatCurrency(viewInvoice.tax)}</p></div>
              <div><label className="text-sm text-slate-500">Discount</label><p>{formatCurrency(viewInvoice.discount)}</p></div>
              <div><label className="text-sm text-slate-500">Total</label><p className="font-bold">{formatCurrency(viewInvoice.total)}</p></div>
              <div><label className="text-sm text-slate-500">Paid</label><p className="text-green-600 font-bold">{formatCurrency(viewInvoice.paid)}</p></div>
              <div><label className="text-sm text-slate-500">Balance</label><p className="text-red-600 font-bold">{formatCurrency(viewInvoice.balance)}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewInvoice.status)}</p></div>
              <div><label className="text-sm text-slate-500">Payment</label><p>{getPaymentStatusBadge(viewInvoice.paymentStatus)}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewInvoice.notes || "No notes"}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewInvoice(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewInvoice(null); handleOpenModal(viewInvoice); }} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
              <CommonButton label="Download PDF" color="outline" icon={Download} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default SalesInvoices;