import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Truck, ArrowRight, ArrowLeft, Package, AlertCircle, CheckCircle, XCircle, Clock } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockTransfers = [
  { id: 1, transferNo: "TRF-2024-001", fromWarehouse: "Main Warehouse", toWarehouse: "Chittagong Branch", status: "Completed", date: "2024-01-15", items: 5, totalQty: 250, createdBy: "Rahim Ahmed", notes: "Regular stock replenishment" },
  { id: 2, transferNo: "TRF-2024-002", fromWarehouse: "Main Warehouse", toWarehouse: "Sylhet Depot", status: "In Transit", date: "2024-01-18", items: 3, totalQty: 180, createdBy: "Karim Hassan", notes: "Urgent restock request" },
  { id: 3, transferNo: "TRF-2024-003", fromWarehouse: "Chittagong Branch", toWarehouse: "Rajshahi Center", status: "Pending", date: "2024-01-20", items: 7, totalQty: 320, createdBy: "Salam Uddin", notes: "Seasonal stock transfer" },
  { id: 4, transferNo: "TRF-2024-004", fromWarehouse: "Sylhet Depot", toWarehouse: "Khulna Store", status: "Completed", date: "2024-01-22", items: 2, totalQty: 95, createdBy: "Jamal Hossain", notes: "Return excess stock" },
  { id: 5, transferNo: "TRF-2024-005", fromWarehouse: "Main Warehouse", toWarehouse: "Khulna Store", status: "Cancelled", date: "2024-01-25", items: 4, totalQty: 150, createdBy: "Nasir Khan", notes: "Order cancelled by manager" },
  { id: 6, transferNo: "TRF-2024-006", fromWarehouse: "Rajshahi Center", toWarehouse: "Main Warehouse", status: "In Transit", date: "2024-01-28", items: 6, totalQty: 275, createdBy: "Rahim Ahmed", notes: "Defective items return" },
];

const mockWarehouses = [
  { id: 1, name: "Main Warehouse", code: "WH-001" },
  { id: 2, name: "Chittagong Branch", code: "WH-002" },
  { id: 3, name: "Sylhet Depot", code: "WH-003" },
  { id: 4, name: "Rajshahi Center", code: "WH-004" },
  { id: 5, name: "Khulna Store", code: "WH-005" },
];

const statusOptions = ["All", "Pending", "In Transit", "Completed", "Cancelled"];

function Transfers() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingTransfer, setEditingTransfer] = useState(null);
  const [viewTransfer, setViewTransfer] = useState(null);
  const [formData, setFormData] = useState({
    fromWarehouse: "",
    toWarehouse: "",
    date: new Date().toISOString().split("T")[0],
    items: [],
    notes: "",
    status: "Pending"
  });
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemFormData, setItemFormData] = useState({
    product: "",
    quantity: 1,
    unit: ""
  });

  const filteredTransfers = mockTransfers.filter(transfer => {
    const matchesSearch = transfer.transferNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.fromWarehouse.toLowerCase().includes(searchTerm.toLowerCase()) ||
      transfer.toWarehouse.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || transfer.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const pendingCount = filteredTransfers.filter(t => t.status === "Pending").length;
  const inTransitCount = filteredTransfers.filter(t => t.status === "In Transit").length;
  const completedCount = filteredTransfers.filter(t => t.status === "Completed").length;
  const cancelledCount = filteredTransfers.filter(t => t.status === "Cancelled").length;

  const getStatusBadge = (status) => {
    const styles = {
      Pending: "bg-yellow-100 text-yellow-700",
      "In Transit": "bg-blue-100 text-blue-700",
      Completed: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700"
    };
    const icons = {
      Pending: <Clock size={12} />,
      "In Transit": <Truck size={12} />,
      Completed: <CheckCircle size={12} />,
      Cancelled: <XCircle size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <AlertCircle size={12} />}
        {status}
      </span>
    );
  };

  const handleOpenModal = (transfer = null) => {
    if (transfer) {
      setEditingTransfer(transfer);
      setFormData({ ...transfer });
    } else {
      setEditingTransfer(null);
      setFormData({
        fromWarehouse: "",
        toWarehouse: "",
        date: new Date().toISOString().split("T")[0],
        items: [],
        notes: "",
        status: "Pending"
      });
    }
    setShowModal(true);
  };

  const handleView = (transfer) => {
    setViewTransfer(transfer);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save transfer:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this transfer?")) {
      console.log("Delete transfer:", id);
    }
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setItemFormData({ product: "", quantity: 1, unit: "" });
    setShowItemModal(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setItemFormData({ ...item });
    setShowItemModal(true);
  };

  const handleItemSubmit = (e) => {
    e.preventDefault();
    if (editingItem) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.map(i => i.id === editingItem.id ? { ...i, ...itemFormData } : i)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        items: [...prev.items, { ...itemFormData, id: Date.now() }]
      }));
    }
    setShowItemModal(false);
  };

  const handleRemoveItem = (itemId) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter(i => i.id !== itemId)
    }));
  };

  const totalItemsQty = formData.items.reduce((sum, item) => sum + (item.quantity || 0), 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Stock Transfers</h1>
          <p className="text-sm text-slate-500 mt-1">Manage inter-warehouse stock transfers</p>
        </div>
        <CommonButton label="Create Transfer" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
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
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Truck size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">In Transit</p>
              <h2 className="text-2xl font-bold text-slate-800">{inTransitCount}</h2>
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
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><XCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Cancelled</p>
              <h2 className="text-2xl font-bold text-slate-800">{cancelledCount}</h2>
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
                placeholder="Search transfers..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex gap-2">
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
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Transfer No</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">From Warehouse</th>
                <th className="px-5 py-4">To Warehouse</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Total Qty</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created By</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransfers.map(transfer => (
                <tr key={transfer.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{transfer.transferNo}</td>
                  <td className="px-5 py-4 text-slate-600">{transfer.date}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <ArrowLeft size={16} className="text-red-500" />
                      <span>{transfer.fromWarehouse}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-slate-700">
                      <ArrowRight size={16} className="text-green-500" />
                      <span>{transfer.toWarehouse}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{transfer.items} products</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{transfer.totalQty}</td>
                  <td className="px-5 py-4">{getStatusBadge(transfer.status)}</td>
                  <td className="px-5 py-4 text-slate-600">{transfer.createdBy}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(transfer)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(transfer)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(transfer.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredTransfers.length} of {mockTransfers.length} transfers</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingTransfer ? "Edit Transfer" : "Create New Transfer"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="From Warehouse"
              name="fromWarehouse"
              value={formData.fromWarehouse}
              onChange={(e) => setFormData({...formData, fromWarehouse: e.target.value})}
              options={mockWarehouses.map(w => w.name)}
              placeholder="Select source warehouse"
              required
            />
            <SelectField
              label="To Warehouse"
              name="toWarehouse"
              value={formData.toWarehouse}
              onChange={(e) => setFormData({...formData, toWarehouse: e.target.value})}
              options={mockWarehouses.map(w => w.name)}
              placeholder="Select destination warehouse"
              required
            />
            <InputField
              label="Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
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
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-700">Transfer Items</h3>
              <CommonButton
                label="Add Item"
                color="secondary"
                size="small"
                icon={Plus}
                type="button"
                onClick={handleAddItem}
              />
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500">
                  <tr>
                    <th className="px-4 py-3">Product</th>
                    <th className="px-4 py-3">Quantity</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-slate-400">No items added yet</td>
                    </tr>
                  ) : (
                    formData.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1">
                            <button className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded transition" onClick={() => handleEditItem(item)} title="Edit">
                              <Edit size={14} />
                            </button>
                            <button className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded transition" onClick={() => handleRemoveItem(item.id)} title="Remove">
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
                <tfoot className="bg-slate-50">
                  <tr>
                    <th className="px-4 py-3 font-medium text-slate-700">Total</th>
                    <th className="px-4 py-3 font-bold text-slate-800">{totalItemsQty}</th>
                    <th className="px-4 py-3"></th>
                    <th className="px-4 py-3"></th>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Transfer notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingTransfer ? "Update Transfer" : "Create Transfer"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {showItemModal && (
        <CommonModal
          isOpen={showItemModal}
          onClose={() => setShowItemModal(false)}
          title={editingItem ? "Edit Item" : "Add Transfer Item"}
          size="md"
        >
          <form onSubmit={handleItemSubmit} className="space-y-4">
            <InputField
              label="Product Name"
              name="product"
              value={itemFormData.product}
              onChange={(e) => setItemFormData({...itemFormData, product: e.target.value})}
              required
              placeholder="Enter product name"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InputField
                label="Quantity"
                name="quantity"
                type="number"
                value={itemFormData.quantity}
                onChange={(e) => setItemFormData({...itemFormData, quantity: parseInt(e.target.value) || 0})}
                required
                min="1"
              />
              <InputField
                label="Unit"
                name="unit"
                value={itemFormData.unit}
                onChange={(e) => setItemFormData({...itemFormData, unit: e.target.value})}
                required
                placeholder="e.g., PCS, KG, BOX"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowItemModal(false)} />
              <CommonButton type="submit" label={editingItem ? "Update Item" : "Add Item"} color="primary" />
            </div>
          </form>
        </CommonModal>
      )}

      {viewTransfer && (
        <CommonModal
          isOpen={!!viewTransfer}
          onClose={() => setViewTransfer(null)}
          title="Transfer Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Transfer No</label><p className="font-mono font-medium">{viewTransfer.transferNo}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewTransfer.date}</p></div>
              <div><label className="text-sm text-slate-500">From Warehouse</label><p className="flex items-center gap-2"><ArrowLeft size={16} className="text-red-500" /> {viewTransfer.fromWarehouse}</p></div>
              <div><label className="text-sm text-slate-500">To Warehouse</label><p className="flex items-center gap-2"><ArrowRight size={16} className="text-green-500" /> {viewTransfer.toWarehouse}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewTransfer.status)}</p></div>
              <div><label className="text-sm text-slate-500">Created By</label><p>{viewTransfer.createdBy}</p></div>
              <div><label className="text-sm text-slate-500">Total Items</label><p>{viewTransfer.items} products</p></div>
              <div><label className="text-sm text-slate-500">Total Quantity</label><p className="font-bold">{viewTransfer.totalQty}</p></div>
              <div className="md:col-span-2"><label className="text-sm text-slate-500">Notes</label><p className="text-slate-700 mt-1">{viewTransfer.notes}</p></div>
            </div>
            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-medium text-slate-700 mb-3">Transfer Items</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Quantity</th>
                      <th className="px-4 py-3">Unit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewTransfer.items && viewTransfer.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 font-medium text-slate-700">Total</th>
                      <th className="px-4 py-3 font-bold text-slate-800">{viewTransfer.totalQty}</th>
                      <th className="px-4 py-3"></th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewTransfer(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewTransfer(null); handleOpenModal(viewTransfer); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Transfers;