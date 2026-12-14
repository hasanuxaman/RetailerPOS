import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Package, Truck, Clock, CheckCircle, XCircle, AlertCircle, FileText, Download, Printer, MoreHorizontal } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockOrders = [
  { id: 1, orderNo: "SO-2024-001", date: "2024-12-10", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 5, total: 125000, status: "Pending", paymentStatus: "Unpaid", warehouse: "Main Warehouse", salesPerson: "John Doe", notes: "Urgent delivery required" },
  { id: 2, orderNo: "SO-2024-002", date: "2024-12-09", customer: "Fatima Rahman", customerCode: "CUS-002", items: 3, total: 45000, status: "Confirmed", paymentStatus: "Partial", warehouse: "Main Warehouse", salesPerson: "Jane Smith", notes: "" },
  { id: 3, orderNo: "SO-2024-003", date: "2024-12-08", customer: "Karim Enterprise", customerCode: "CUS-003", items: 8, total: 280000, status: "Processing", paymentStatus: "Paid", warehouse: "Branch 1", salesPerson: "John Doe", notes: "Bulk order discount applied" },
  { id: 4, orderNo: "SO-2024-004", date: "2024-12-07", customer: "Walk-in Customer", customerCode: "WALK-IN", items: 2, total: 15000, status: "Completed", paymentStatus: "Paid", warehouse: "Main Warehouse", salesPerson: "Mike Wilson", notes: "" },
  { id: 5, orderNo: "SO-2024-005", date: "2024-12-06", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 4, total: 89000, status: "Cancelled", paymentStatus: "Unpaid", warehouse: "Main Warehouse", salesPerson: "Jane Smith", notes: "Customer cancelled" },
  { id: 6, orderNo: "SO-2024-006", date: "2024-12-05", customer: "Rahim Traders", customerCode: "CUS-004", items: 6, total: 156000, status: "Pending", paymentStatus: "Unpaid", warehouse: "Branch 2", salesPerson: "John Doe", notes: "Waiting for stock confirmation" },
];

const statusOptions = ["All", "Pending", "Confirmed", "Processing", "Completed", "Cancelled"];
const paymentStatusOptions = ["All", "Paid", "Partial", "Unpaid"];
const warehouseOptions = ["All", "Main Warehouse", "Branch 1", "Branch 2"];

const getStatusBadge = (status) => {
  const styles = {
    Pending: "bg-yellow-100 text-yellow-700",
    Confirmed: "bg-blue-100 text-blue-700",
    Processing: "bg-purple-100 text-purple-700",
    Completed: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700"
  };
  const icons = {
    Pending: Clock,
    Confirmed: CheckCircle,
    Processing: Truck,
    Completed: CheckCircle,
    Cancelled: XCircle
  };
  const Icon = icons[status] || Clock;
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
    Partial: "bg-orange-100 text-orange-700",
    Unpaid: "bg-red-100 text-red-700"
  };
  return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
};

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 2 }).format(amount);
};

function SalesOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [paymentFilter, setPaymentFilter] = useState("All");
  const [warehouseFilter, setWarehouseFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [formData, setFormData] = useState({
    orderNo: "", date: "", customer: "", warehouse: "Main Warehouse", salesPerson: "", notes: "", items: []
  });

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customerCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || order.status === statusFilter;
    const matchesPayment = paymentFilter === "All" || order.paymentStatus === paymentFilter;
    const matchesWarehouse = warehouseFilter === "All" || order.warehouse === warehouseFilter;
    return matchesSearch && matchesStatus && matchesPayment && matchesWarehouse;
  });

  const pendingCount = filteredOrders.filter(o => o.status === "Pending").length;
  const confirmedCount = filteredOrders.filter(o => o.status === "Confirmed").length;
  const processingCount = filteredOrders.filter(o => o.status === "Processing").length;
  const completedCount = filteredOrders.filter(o => o.status === "Completed").length;
  const totalAmount = filteredOrders.reduce((sum, o) => sum + o.total, 0);

  const handleOpenModal = (order = null) => {
    if (order) {
      setEditingOrder(order);
      setFormData({ ...order });
    } else {
      setEditingOrder(null);
      const today = new Date().toISOString().split('T')[0];
      setFormData({
        orderNo: `SO-2024-${String(mockOrders.length + 1).padStart(3, '0')}`,
        date: today,
        customer: "",
        warehouse: "Main Warehouse",
        salesPerson: "John Doe",
        notes: "",
        items: []
      });
    }
    setShowModal(true);
  };

  const handleView = (order) => {
    setViewOrder(order);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save order:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      console.log("Delete order:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sales Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Manage customer sales orders</p>
        </div>
        <CommonButton label="Create Order" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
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
              <p className="text-sm text-slate-500">Confirmed</p>
              <h2 className="text-2xl font-bold text-slate-800">{confirmedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Truck size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Processing</p>
              <h2 className="text-2xl font-bold text-slate-800">{processingCount}</h2>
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
            <div className="p-3 rounded-xl bg-slate-100 text-slate-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Amount</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</h2>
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
                placeholder="Search orders..."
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
                <th className="px-5 py-4">Order No</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Payment</th>
                <th className="px-5 py-4">Warehouse</th>
                <th className="px-5 py-4">Sales Person</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredOrders.map(order => (
                <tr key={order.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700 font-medium">{order.orderNo}</td>
                  <td className="px-5 py-4 text-slate-600">{order.date}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{order.customer}</p>
                    <p className="text-xs text-slate-500">{order.customerCode}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{order.items}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{formatCurrency(order.total)}</td>
                  <td className="px-5 py-4">{getStatusBadge(order.status)}</td>
                  <td className="px-5 py-4">{getPaymentStatusBadge(order.paymentStatus)}</td>
                  <td className="px-5 py-4 text-slate-600">{order.warehouse}</td>
                  <td className="px-5 py-4 text-slate-600">{order.salesPerson}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(order)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(order)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(order.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredOrders.length} of {mockOrders.length} orders</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingOrder ? "Edit Sales Order" : "Create Sales Order"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Order No" name="orderNo" value={formData.orderNo} onChange={(e) => setFormData({...formData, orderNo: e.target.value})} required />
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
            <InputField label="Sales Person" name="salesPerson" value={formData.salesPerson} onChange={(e) => setFormData({...formData, salesPerson: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Order Items</label>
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
              placeholder="Order notes..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingOrder ? "Update Order" : "Create Order"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewOrder && (
        <CommonModal
          isOpen={!!viewOrder}
          onClose={() => setViewOrder(null)}
          title="Order Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Order No</label><p className="font-medium">{viewOrder.orderNo}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewOrder.date}</p></div>
              <div><label className="text-sm text-slate-500">Customer</label><p>{viewOrder.customer} ({viewOrder.customerCode})</p></div>
              <div><label className="text-sm text-slate-500">Warehouse</label><p>{viewOrder.warehouse}</p></div>
              <div><label className="text-sm text-slate-500">Sales Person</label><p>{viewOrder.salesPerson}</p></div>
              <div><label className="text-sm text-slate-500">Items</label><p>{viewOrder.items}</p></div>
              <div><label className="text-sm text-slate-500">Total</label><p className="font-bold">{formatCurrency(viewOrder.total)}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewOrder.status)}</p></div>
              <div><label className="text-sm text-slate-500">Payment</label><p>{getPaymentStatusBadge(viewOrder.paymentStatus)}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewOrder.notes || "No notes"}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewOrder(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewOrder(null); handleOpenModal(viewOrder); }} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default SalesOrders;