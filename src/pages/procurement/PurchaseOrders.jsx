import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, FileText, ChevronDown, Send, Clock, CheckCircle, XCircle, AlertCircle } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockPurchaseOrders = [
  { id: 1, poNo: "PO-2024-001", vendor: "TechSuppliers Ltd.", status: "Approved", date: "2024-01-10", expectedDate: "2024-01-20", items: 8, totalAmount: 245000, currency: "BDT", createdBy: "Rahim Ahmed", notes: "Quarterly restock order" },
  { id: 2, poNo: "PO-2024-002", vendor: "Global Electronics", status: "Sent", date: "2024-01-12", expectedDate: "2024-01-22", items: 5, totalAmount: 180000, currency: "BDT", createdBy: "Karim Hassan", notes: "New product launch stock" },
  { id: 3, poNo: "PO-2024-003", vendor: "Fashion Wholesale Co.", status: "Draft", date: "2024-01-15", expectedDate: "2024-01-25", items: 12, totalAmount: 95000, currency: "BDT", createdBy: "Salam Uddin", notes: "Seasonal collection" },
  { id: 4, poNo: "PO-2024-004", vendor: "Office Solutions BD", status: "Received", date: "2024-01-18", expectedDate: "2024-01-28", items: 6, totalAmount: 67000, currency: "BDT", createdBy: "Jamal Hossain", notes: "Office supplies restock" },
  { id: 5, poNo: "PO-2024-005", vendor: "MediCare Distributors", status: "Cancelled", date: "2024-01-20", expectedDate: "2024-01-30", items: 4, totalAmount: 120000, currency: "BDT", createdBy: "Nasir Khan", notes: "Order cancelled by vendor" },
  { id: 6, poNo: "PO-2024-006", vendor: "Auto Parts Hub", status: "Partial", date: "2024-01-22", expectedDate: "2024-02-01", items: 10, totalAmount: 310000, currency: "BDT", createdBy: "Rahim Ahmed", notes: "Partial delivery received" },
];

const mockVendors = [
  { id: 1, name: "TechSuppliers Ltd." },
  { id: 2, name: "Global Electronics" },
  { id: 3, name: "Fashion Wholesale Co." },
  { id: 4, name: "Office Solutions BD" },
  { id: 5, name: "MediCare Distributors" },
  { id: 6, name: "Auto Parts Hub" },
];

const statusOptions = ["All", "Draft", "Sent", "Approved", "Partial", "Received", "Cancelled"];

function PurchaseOrders() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingPO, setEditingPO] = useState(null);
  const [viewPO, setViewPO] = useState(null);
  const [formData, setFormData] = useState({
    vendor: "",
    date: new Date().toISOString().split("T")[0],
    expectedDate: "",
    items: [],
    notes: "",
    status: "Draft"
  });
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemFormData, setItemFormData] = useState({
    product: "",
    quantity: 1,
    unit: "PCS",
    unitPrice: 0,
    tax: 0,
    discount: 0
  });

  const filteredPOs = mockPurchaseOrders.filter(po => {
    const matchesSearch = po.poNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      po.vendor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || po.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const draftCount = filteredPOs.filter(p => p.status === "Draft").length;
  const sentCount = filteredPOs.filter(p => p.status === "Sent").length;
  const approvedCount = filteredPOs.filter(p => p.status === "Approved").length;
  const receivedCount = filteredPOs.filter(p => p.status === "Received").length;

  const getStatusBadge = (status) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Sent: "bg-blue-100 text-blue-700",
      Approved: "bg-yellow-100 text-yellow-700",
      Partial: "bg-orange-100 text-orange-700",
      Received: "bg-green-100 text-green-700",
      Cancelled: "bg-red-100 text-red-700"
    };
    const icons = {
      Draft: <FileText size={12} />,
      Sent: <Send size={12} />,
      Approved: <CheckCircle size={12} />,
      Partial: <AlertCircle size={12} />,
      Received: <CheckCircle size={12} />,
      Cancelled: <XCircle size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <Clock size={12} />}
        {status}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (po = null) => {
    if (po) {
      setEditingPO(po);
      setFormData({ ...po });
    } else {
      setEditingPO(null);
      setFormData({
        vendor: "",
        date: new Date().toISOString().split("T")[0],
        expectedDate: "",
        items: [],
        notes: "",
        status: "Draft"
      });
    }
    setShowModal(true);
  };

  const handleView = (po) => {
    setViewPO(po);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save PO:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this purchase order?")) {
      console.log("Delete PO:", id);
    }
  };

  const handleSend = (id) => {
    console.log("Send PO to vendor:", id);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setItemFormData({ product: "", quantity: 1, unit: "PCS", unitPrice: 0, tax: 0, discount: 0 });
    setShowItemModal(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setItemFormData({ ...item });
    setShowItemModal(true);
  };

  const handleItemSubmit = (e) => {
    e.preventDefault();
    const lineTotal = (itemFormData.quantity * itemFormData.unitPrice) + itemFormData.tax - itemFormData.discount;
    const itemData = { ...itemFormData, lineTotal, id: editingItem ? editingItem.id : Date.now() };

    if (editingItem) {
      setFormData(prev => ({
        ...prev,
        items: prev.items.map(i => i.id === editingItem.id ? itemData : i)
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        items: [...prev.items, itemData]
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

  const totalAmount = formData.items.reduce((sum, item) => sum + (item.lineTotal || 0), 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Purchase Orders</h1>
          <p className="text-sm text-slate-500 mt-1">Manage purchase orders to vendors</p>
        </div>
        <CommonButton label="Create PO" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gray-100 text-gray-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Draft</p>
              <h2 className="text-2xl font-bold text-slate-800">{draftCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Send size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Sent</p>
              <h2 className="text-2xl font-bold text-slate-800">{sentCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><CheckCircle size={24} /></div>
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
              <p className="text-sm text-slate-500">Received</p>
              <h2 className="text-2xl font-bold text-slate-800">{receivedCount}</h2>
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
                placeholder="Search purchase orders..."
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
                <th className="px-5 py-4">PO Number</th>
                <th className="px-5 py-4">Vendor</th>
                <th className="px-5 py-4">Order Date</th>
                <th className="px-5 py-4">Expected Date</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Total Amount</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Created By</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPOs.map(po => (
                <tr key={po.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{po.poNo}</td>
                  <td className="px-5 py-4 text-slate-700">{po.vendor}</td>
                  <td className="px-5 py-4 text-slate-600">{po.date}</td>
                  <td className="px-5 py-4 text-slate-600">{po.expectedDate}</td>
                  <td className="px-5 py-4 text-slate-600">{po.items} products</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(po.totalAmount)}</td>
                  <td className="px-5 py-4">{getStatusBadge(po.status)}</td>
                  <td className="px-5 py-4 text-slate-600">{po.createdBy}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(po)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(po)} title="Edit">
                        <Edit size={16} />
                      </button>
                      {po.status === "Approved" && (
                        <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Send to Vendor" onClick={() => handleSend(po.id)}>
                          <Send size={16} />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(po.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredPOs.length} of {mockPurchaseOrders.length} purchase orders</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingPO ? "Edit Purchase Order" : "Create New Purchase Order"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Vendor"
              name="vendor"
              value={formData.vendor}
              onChange={(e) => setFormData({...formData, vendor: e.target.value})}
              options={mockVendors.map(v => v.name)}
              placeholder="Select vendor"
              required
            />
            <InputField
              label="Order Date"
              name="date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({...formData, date: e.target.value})}
              required
            />
            <InputField
              label="Expected Date"
              name="expectedDate"
              type="date"
              value={formData.expectedDate}
              onChange={(e) => setFormData({...formData, expectedDate: e.target.value})}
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
              <h3 className="font-medium text-slate-700">Order Items</h3>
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
                    <th className="px-4 py-3">Qty</th>
                    <th className="px-4 py-3">Unit</th>
                    <th className="px-4 py-3">Unit Price</th>
                    <th className="px-4 py-3">Tax</th>
                    <th className="px-4 py-3">Discount</th>
                    <th className="px-4 py-3">Line Total</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="px-4 py-8 text-center text-slate-400">No items added yet</td>
                    </tr>
                  ) : (
                    formData.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                        <td className="px-4 py-3 text-slate-700">{formatCurrency(item.unitPrice)}</td>
                        <td className="px-4 py-3 text-slate-600">{formatCurrency(item.tax)}</td>
                        <td className="px-4 py-3 text-slate-600">{formatCurrency(item.discount)}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{formatCurrency(item.lineTotal)}</td>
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
                    <th className="px-4 py-3 font-medium text-slate-700" colSpan={6}>Total</th>
                    <th className="px-4 py-3 font-bold text-slate-800">{formatCurrency(totalAmount)}</th>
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
              placeholder="Order notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingPO ? "Update PO" : "Create PO"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {showItemModal && (
        <CommonModal
          isOpen={showItemModal}
          onClose={() => setShowItemModal(false)}
          title={editingItem ? "Edit Item" : "Add Order Item"}
          size="lg"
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                placeholder="PCS, KG, etc."
              />
              <InputField
                label="Unit Price"
                name="unitPrice"
                type="number"
                step="0.01"
                value={itemFormData.unitPrice}
                onChange={(e) => setItemFormData({...itemFormData, unitPrice: parseFloat(e.target.value) || 0})}
                required
                min="0"
              />
              <InputField
                label="Tax"
                name="tax"
                type="number"
                step="0.01"
                value={itemFormData.tax}
                onChange={(e) => setItemFormData({...itemFormData, tax: parseFloat(e.target.value) || 0})}
                min="0"
              />
              <InputField
                label="Discount"
                name="discount"
                type="number"
                step="0.01"
                value={itemFormData.discount}
                onChange={(e) => setItemFormData({...itemFormData, discount: parseFloat(e.target.value) || 0})}
                min="0"
              />
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowItemModal(false)} />
              <CommonButton type="submit" label={editingItem ? "Update Item" : "Add Item"} color="primary" />
            </div>
          </form>
        </CommonModal>
      )}

      {viewPO && (
        <CommonModal
          isOpen={!!viewPO}
          onClose={() => setViewPO(null)}
          title="Purchase Order Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">PO Number</label><p className="font-mono font-medium">{viewPO.poNo}</p></div>
              <div><label className="text-sm text-slate-500">Vendor</label><p>{viewPO.vendor}</p></div>
              <div><label className="text-sm text-slate-500">Order Date</label><p>{viewPO.date}</p></div>
              <div><label className="text-sm text-slate-500">Expected Date</label><p>{viewPO.expectedDate}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewPO.status)}</p></div>
              <div><label className="text-sm text-slate-500">Created By</label><p>{viewPO.createdBy}</p></div>
              <div><label className="text-sm text-slate-500">Total Items</label><p>{viewPO.items} products</p></div>
              <div><label className="text-sm text-slate-500">Total Amount</label><p className="font-bold">{formatCurrency(viewPO.totalAmount)}</p></div>
              <div className="md:col-span-2"><label className="text-sm text-slate-500">Notes</label><p className="text-slate-700 mt-1">{viewPO.notes}</p></div>
            </div>
            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-medium text-slate-700 mb-3">Order Items</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Qty</th>
                      <th className="px-4 py-3">Unit</th>
                      <th className="px-4 py-3">Unit Price</th>
                      <th className="px-4 py-3">Tax</th>
                      <th className="px-4 py-3">Discount</th>
                      <th className="px-4 py-3">Line Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewPO.items && viewPO.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                        <td className="px-4 py-3 text-slate-700">{formatCurrency(item.unitPrice)}</td>
                        <td className="px-4 py-3 text-slate-600">{formatCurrency(item.tax)}</td>
                        <td className="px-4 py-3 text-slate-600">{formatCurrency(item.discount)}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{formatCurrency(item.lineTotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 font-medium text-slate-700" colSpan={6}>Total</th>
                      <th className="px-4 py-3 font-bold text-slate-800">{formatCurrency(viewPO.totalAmount)}</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewPO(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewPO(null); handleOpenModal(viewPO); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default PurchaseOrders;