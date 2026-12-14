import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Package, DollarSign, FileText, Download, Printer, RotateCcw, AlertCircle, CheckCircle, Clock, User } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockReturns = [
  { id: 1, returnNo: "SR-2024-001", invoiceNo: "INV-2024-001", orderNo: "SO-2024-001", date: "2024-12-10", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 2, subtotal: 25000, tax: 3750, discount: 0, total: 28750, refund: 28750, status: "Completed", reason: "Damaged during delivery", warehouse: "Main Warehouse", approvedBy: "John Doe", processedDate: "2024-12-11" },
  { id: 2, returnNo: "SR-2024-002", invoiceNo: "INV-2024-002", orderNo: "SO-2024-002", date: "2024-12-09", customer: "Fatima Rahman", customerCode: "CUS-002", items: 1, subtotal: 15000, tax: 2250, discount: 0, total: 17250, refund: 0, status: "Pending", reason: "Wrong item shipped", warehouse: "Main Warehouse", approvedBy: "", processedDate: "" },
  { id: 3, returnNo: "SR-2024-003", invoiceNo: "INV-2024-003", orderNo: "SO-2024-003", date: "2024-12-08", customer: "Karim Enterprise", customerCode: "CUS-003", items: 3, subtotal: 45000, tax: 6750, discount: 2000, total: 49750, refund: 49750, status: "Completed", reason: "Product not as described", warehouse: "Branch 1", approvedBy: "Jane Smith", processedDate: "2024-12-09" },
  { id: 4, returnNo: "SR-2024-004", invoiceNo: "INV-2024-004", orderNo: "SO-2024-004", date: "2024-12-07", customer: "Walk-in Customer", customerCode: "WALK-IN", items: 1, subtotal: 8000, tax: 1200, discount: 0, total: 9200, refund: 0, status: "Rejected", reason: "Customer changed mind", warehouse: "Main Warehouse", approvedBy: "John Doe", processedDate: "2024-12-07" },
  { id: 5, returnNo: "SR-2024-005", invoiceNo: "INV-2024-005", orderNo: "SO-2024-005", date: "2024-12-06", customer: "Rahim Traders", customerCode: "CUS-004", items: 2, subtotal: 35000, tax: 5250, discount: 1000, total: 39250, refund: 19625, status: "Partial", reason: "Defective products", warehouse: "Branch 2", approvedBy: "Mike Wilson", processedDate: "2024-12-07" },
  { id: 6, returnNo: "SR-2024-006", invoiceNo: "INV-2024-006", orderNo: "SO-2024-006", date: "2024-12-05", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 1, subtotal: 12000, tax: 1800, discount: 0, total: 13800, refund: 0, status: "Pending", reason: "Expired product", warehouse: "Main Warehouse", approvedBy: "", processedDate: "" },
];

const statusOptions = ["All", "Pending", "Approved", "Rejected", "Completed", "Partial"];
const warehouseOptions = ["All", "Main Warehouse", "Branch 1", "Branch 2"];

const getStatusBadge = (status) => {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Approved: "bg-blue-100 text-blue-700",
    Rejected: "bg-red-100 text-red-700",
    Completed: "bg-green-100 text-green-700",
    Partial: "bg-purple-100 text-purple-700"
  };
  const icons = {
    Pending: Clock,
    Approved: CheckCircle,
    Rejected: AlertCircle,
    Completed: CheckCircle,
    Partial: AlertCircle
  };
  const Icon = icons[status] || Clock;
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      <Icon size={10} />
      {status}
    </span>
  );
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 2 }).format(amount);
};

function SalesReturns() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [warehouseFilter, setWarehouseFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingReturn, setEditingReturn] = useState(null);
  const [viewReturn, setViewReturn] = useState(null);
  const [formData, setFormData] = useState({
    returnNo: "", invoiceNo: "", orderNo: "", date: "", customer: "", warehouse: "Main Warehouse", reason: "", items: []
  });

  const filteredReturns = mockReturns.filter(ret => {
    const matchesSearch = ret.returnNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.invoiceNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      ret.customerCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || ret.status === statusFilter;
    const matchesWarehouse = warehouseFilter === "All" || ret.warehouse === warehouseFilter;
    return matchesSearch && matchesStatus && matchesWarehouse;
  });

  const pendingCount = filteredReturns.filter(r => r.status === "Pending").length;
  const approvedCount = filteredReturns.filter(r => r.status === "Approved").length;
  const completedCount = filteredReturns.filter(r => r.status === "Completed").length;
  const rejectedCount = filteredReturns.filter(r => r.status === "Rejected").length;
  const totalReturns = filteredReturns.reduce((sum, r) => sum + r.total, 0);
  const totalRefunded = filteredReturns.reduce((sum, r) => sum + r.refund, 0);

  const handleOpenModal = (ret = null) => {
    if (ret) {
      setEditingReturn(ret);
      setFormData({ ...ret });
    } else {
      setEditingReturn(null);
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        returnNo: `SR-2024-${String(mockReturns.length + 1).padStart(3, '0')}`,
        invoiceNo: "",
        orderNo: "",
        date: today,
        customer: "",
        warehouse: "Main Warehouse",
        reason: "",
        items: []
      });
    }
    setShowModal(true);
  };

  const handleView = (ret) => {
    setViewReturn(ret);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save return:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this return?")) {
      console.log("Delete return:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sales Returns</h1>
          <p className="text-sm text-slate-500 mt-1">Manage sales returns and refunds</p>
        </div>
        <CommonButton label="Create Return" color="primary" icon={RotateCcw} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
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
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Approved</p>
              <h2 className="text-2xl font-bold text-slate-800">{approvedCount}</h2>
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
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Rejected</p>
              <h2 className="text-2xl font-bold text-slate-800">{rejectedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-slate-100 text-slate-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Returns</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalReturns)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Refunded</p>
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
                <th className="px-5 py-4">Return No</th>
                <th className="px-5 py-4">Invoice No</th>
                <th className="px-5 py-4">Order No</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Subtotal</th>
                <th className="px-5 py-4">Tax</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Refunded</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Reason</th>
                <th className="px-5 py-4">Approved By</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReturns.map(ret => (
                <tr key={ret.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700 font-medium">{ret.returnNo}</td>
                  <td className="px-5 py-4 font-mono text-slate-500 text-xs">{ret.invoiceNo}</td>
                  <td className="px-5 py-4 font-mono text-slate-500 text-xs">{ret.orderNo}</td>
                  <td className="px-5 py-4 text-slate-600">{ret.date}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{ret.customer}</p>
                    <p className="text-xs text-slate-500">{ret.customerCode}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{ret.items}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(ret.subtotal)}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(ret.tax)}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{formatCurrency(ret.total)}</td>
                  <td className="px-5 py-4 text-green-600 font-medium">{formatCurrency(ret.refund)}</td>
                  <td className="px-5 py-4">{getStatusBadge(ret.status)}</td>
                  <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{ret.reason}</td>
                  <td className="px-5 py-4 text-slate-500 text-sm">{ret.approvedBy || "-"}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(ret)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(ret)} title="Edit">
                        <Edit size={16} />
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
          <p className="text-sm text-slate-500">Showing {filteredReturns.length} of {mockReturns.length} returns</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingReturn ? "Edit Sales Return" : "Create Sales Return"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField label="Return No" name="returnNo" value={formData.returnNo} onChange={(e) => setFormData({...formData, returnNo: e.target.value})} required />
            <SelectField
              label="Invoice No"
              name="invoiceNo"
              value={formData.invoiceNo}
              onChange={(e) => setFormData({...formData, invoiceNo: e.target.value})}
              options={["INV-2024-001", "INV-2024-002", "INV-2024-003", "INV-2024-004", "INV-2024-005", "INV-2024-006"]}
              placeholder="Select invoice"
              required
            />
            <SelectField
              label="Order No"
              name="orderNo"
              value={formData.orderNo}
              onChange={(e) => setFormData({...formData, orderNo: e.target.value})}
              options={["SO-2024-001", "SO-2024-002", "SO-2024-003", "SO-2024-004", "SO-2024-005", "SO-2024-006"]}
              placeholder="Select order"
            />
            <InputField label="Date" name="date" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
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
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Return Reason</label>
            <textarea
              name="reason"
              value={formData.reason}
              onChange={(e) => setFormData({...formData, reason: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Reason for return..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Return Items</label>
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className="text-sm text-slate-500">Return No</label><p className="font-medium">{viewReturn.returnNo}</p></div>
              <div><label className="text-sm text-slate-500">Invoice No</label><p>{viewReturn.invoiceNo}</p></div>
              <div><label className="text-sm text-slate-500">Order No</label><p>{viewReturn.orderNo}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewReturn.date}</p></div>
              <div><label className="text-sm text-slate-500">Customer</label><p>{viewReturn.customer} ({viewReturn.customerCode})</p></div>
              <div><label className="text-sm text-slate-500">Warehouse</label><p>{viewReturn.warehouse}</p></div>
              <div><label className="text-sm text-slate-500">Items</label><p>{viewReturn.items}</p></div>
              <div><label className="text-sm text-slate-500">Subtotal</label><p>{formatCurrency(viewReturn.subtotal)}</p></div>
              <div><label className="text-sm text-slate-500">Tax</label><p>{formatCurrency(viewReturn.tax)}</p></div>
              <div><label className="text-sm text-slate-500">Discount</label><p>{formatCurrency(viewReturn.discount)}</p></div>
              <div><label className="text-sm text-slate-500">Total</label><p className="font-bold">{formatCurrency(viewReturn.total)}</p></div>
              <div><label className="text-sm text-slate-500">Refunded</label><p className="text-green-600 font-bold">{formatCurrency(viewReturn.refund)}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewReturn.status)}</p></div>
              <div><label className="text-sm text-slate-500">Approved By</label><p>{viewReturn.approvedBy || "-"}</p></div>
              <div><label className="text-sm text-slate-500">Processed Date</label><p>{viewReturn.processedDate || "-"}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Reason</label>
              <p className="text-slate-700 mt-1">{viewReturn.reason}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewReturn(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewReturn(null); handleOpenModal(viewReturn); }} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default SalesReturns;