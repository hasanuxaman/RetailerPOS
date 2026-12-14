import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, FileText, ChevronDown, Clock, CheckCircle, XCircle, AlertCircle, Send, RotateCcw } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockRequisitions = [
  { id: 1, reqNo: "REQ-2024-001", department: "IT Department", requestedBy: "Rahim Ahmed", status: "Approved", date: "2024-01-10", items: 5, totalAmount: 125000, currency: "BDT", priority: "High", notes: "Laptop and accessories for new hires" },
  { id: 2, reqNo: "REQ-2024-002", department: "Sales", requestedBy: "Karim Hassan", status: "Pending", date: "2024-01-12", items: 3, totalAmount: 45000, currency: "BDT", priority: "Medium", notes: "Office supplies for sales team" },
  { id: 3, reqNo: "REQ-2024-003", department: "Warehouse", requestedBy: "Salam Uddin", status: "Ordered", date: "2024-01-15", items: 8, totalAmount: 89000, currency: "BDT", priority: "Low", notes: "Packaging materials restock" },
  { id: 4, reqNo: "REQ-2024-004", department: "HR", requestedBy: "Jamal Hossain", status: "Rejected", date: "2024-01-18", items: 2, totalAmount: 15000, currency: "BDT", priority: "Medium", notes: "Training materials" },
  { id: 5, reqNo: "REQ-2024-005", department: "Finance", requestedBy: "Nasir Khan", status: "Draft", date: "2024-01-20", items: 4, totalAmount: 67000, currency: "BDT", priority: "High", notes: "Financial software license renewal" },
  { id: 6, reqNo: "REQ-2024-006", department: "Marketing", requestedBy: "Farid Uddin", status: "Cancelled", date: "2024-01-22", items: 6, totalAmount: 210000, currency: "BDT", priority: "Low", notes: "Marketing campaign materials" },
];

const mockDepartments = ["IT Department", "Sales", "Warehouse", "HR", "Finance", "Marketing", "Operations", "Procurement"];
const mockEmployees = ["Rahim Ahmed", "Karim Hassan", "Salam Uddin", "Jamal Hossain", "Nasir Khan", "Farid Uddin", "Hasan Ali", "Rashid Khan"];
const statusOptions = ["All", "Draft", "Pending", "Approved", "Rejected", "Ordered", "Cancelled"];
const priorityOptions = ["Low", "Medium", "High", "Urgent"];

function Requisitions() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [deptFilter, setDeptFilter] = useState("");
  const [priorityFilter, setPriorityFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingReq, setEditingReq] = useState(null);
  const [viewReq, setViewReq] = useState(null);
  const [formData, setFormData] = useState({
    department: "",
    requestedBy: "",
    date: new Date().toISOString().split("T")[0],
    items: [],
    notes: "",
    status: "Draft",
    priority: "Medium"
  });
  const [showItemModal, setShowItemModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [itemFormData, setItemFormData] = useState({
    product: "",
    quantity: 1,
    unit: "PCS",
    estimatedPrice: 0,
    description: ""
  });

  const filteredReqs = mockRequisitions.filter(req => {
    const matchesSearch = req.reqNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      req.requestedBy.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || req.status === statusFilter;
    const matchesDept = !deptFilter || req.department === deptFilter;
    const matchesPriority = !priorityFilter || req.priority === priorityFilter;
    return matchesSearch && matchesStatus && matchesDept && matchesPriority;
  });

  const draftCount = filteredReqs.filter(r => r.status === "Draft").length;
  const pendingCount = filteredReqs.filter(r => r.status === "Pending").length;
  const approvedCount = filteredReqs.filter(r => r.status === "Approved").length;
  const orderedCount = filteredReqs.filter(r => r.status === "Ordered").length;

  const getStatusBadge = (status) => {
    const styles = {
      Draft: "bg-gray-100 text-gray-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Approved: "bg-green-100 text-green-700",
      Rejected: "bg-red-100 text-red-700",
      Ordered: "bg-blue-100 text-blue-700",
      Cancelled: "bg-gray-100 text-gray-700"
    };
    const icons = {
      Draft: <FileText size={12} />,
      Pending: <Clock size={12} />,
      Approved: <CheckCircle size={12} />,
      Rejected: <XCircle size={12} />,
      Ordered: <Send size={12} />,
      Cancelled: <RotateCcw size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <Clock size={12} />}
        {status}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const styles = {
      Low: "bg-gray-100 text-gray-700",
      Medium: "bg-blue-100 text-blue-700",
      High: "bg-orange-100 text-orange-700",
      Urgent: "bg-red-100 text-red-700"
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[priority] || "bg-gray-100 text-gray-700"}`}>{priority}</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (req = null) => {
    if (req) {
      setEditingReq(req);
      setFormData({ ...req });
    } else {
      setEditingReq(null);
      setFormData({
        department: "",
        requestedBy: "",
        date: new Date().toISOString().split("T")[0],
        items: [],
        notes: "",
        status: "Draft",
        priority: "Medium"
      });
    }
    setShowModal(true);
  };

  const handleView = (req) => {
    setViewReq(req);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Requisition:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this requisition?")) {
      console.log("Delete Requisition:", id);
    }
  };

  const handleApprove = (id) => {
    console.log("Approve Requisition:", id);
  };

  const handleConvertToPO = (id) => {
    console.log("Convert to Purchase Order:", id);
  };

  const handleAddItem = () => {
    setEditingItem(null);
    setItemFormData({ product: "", quantity: 1, unit: "PCS", estimatedPrice: 0, description: "" });
    setShowItemModal(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setItemFormData({ ...item });
    setShowItemModal(true);
  };

  const handleItemSubmit = (e) => {
    e.preventDefault();
    const lineTotal = itemFormData.quantity * itemFormData.estimatedPrice;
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
          <h1 className="text-2xl font-bold text-slate-800">Purchase Requisitions</h1>
          <p className="text-sm text-slate-500 mt-1">Manage internal purchase requisitions</p>
        </div>
        <CommonButton label="Create Requisition" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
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
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Pending</p>
              <h2 className="text-2xl font-bold text-slate-800">{pendingCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Approved</p>
              <h2 className="text-2xl font-bold text-slate-800">{approvedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Send size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Ordered</p>
              <h2 className="text-2xl font-bold text-slate-800">{orderedCount}</h2>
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
                placeholder="Search requisitions..."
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
                label="Department"
                name="deptFilter"
                value={deptFilter}
                onChange={(e) => setDeptFilter(e.target.value)}
                options={["", ...mockDepartments]}
                placeholder="All Departments"
              />
              <SelectField
                label="Priority"
                name="priorityFilter"
                value={priorityFilter}
                onChange={(e) => setPriorityFilter(e.target.value)}
                options={["", ...priorityOptions]}
                placeholder="All Priority"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Req Number</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Requested By</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Est. Amount</th>
                <th className="px-5 py-4">Priority</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredReqs.map(req => (
                <tr key={req.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{req.reqNo}</td>
                  <td className="px-5 py-4 text-slate-700">{req.department}</td>
                  <td className="px-5 py-4 text-slate-600">{req.requestedBy}</td>
                  <td className="px-5 py-4 text-slate-600">{req.date}</td>
                  <td className="px-5 py-4 text-slate-600">{req.items} products</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(req.totalAmount)}</td>
                  <td className="px-5 py-4">{getPriorityBadge(req.priority)}</td>
                  <td className="px-5 py-4">{getStatusBadge(req.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(req)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(req)} title="Edit">
                        <Edit size={16} />
                      </button>
                      {req.status === "Approved" && (
                        <>
                          <button className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition" title="Convert to PO" onClick={() => handleConvertToPO(req.id)}>
                            <Send size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" title="Approve" onClick={() => handleApprove(req.id)}>
                            <CheckCircle size={16} />
                          </button>
                        </>
                      )}
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(req.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredReqs.length} of {mockRequisitions.length} requisitions</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingReq ? "Edit Requisition" : "Create New Requisition"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <SelectField
              label="Department"
              name="department"
              value={formData.department}
              onChange={(e) => setFormData({...formData, department: e.target.value})}
              options={mockDepartments}
              placeholder="Select department"
              required
            />
            <SelectField
              label="Requested By"
              name="requestedBy"
              value={formData.requestedBy}
              onChange={(e) => setFormData({...formData, requestedBy: e.target.value})}
              options={mockEmployees}
              placeholder="Select employee"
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
            <SelectField
              label="Priority"
              name="priority"
              value={formData.priority}
              onChange={(e) => setFormData({...formData, priority: e.target.value})}
              options={priorityOptions}
              required
            />
          </div>

          <div className="border-t border-slate-100 pt-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-medium text-slate-700">Requisition Items</h3>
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
                    <th className="px-4 py-3">Est. Price</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3">Line Total</th>
                    <th className="px-4 py-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {formData.items.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="px-4 py-8 text-center text-slate-400">No items added yet</td>
                    </tr>
                  ) : (
                    formData.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                        <td className="px-4 py-3 text-slate-700">{formatCurrency(item.estimatedPrice)}</td>
                        <td className="px-4 py-3 text-slate-600 max-w-xs truncate">{item.description}</td>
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
                    <th className="px-4 py-3 font-medium text-slate-700" colSpan={5}>Total</th>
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
              placeholder="Requisition notes..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingReq ? "Update Requisition" : "Create Requisition"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {showItemModal && (
        <CommonModal
          isOpen={showItemModal}
          onClose={() => setShowItemModal(false)}
          title={editingItem ? "Edit Item" : "Add Requisition Item"}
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
                label="Estimated Price"
                name="estimatedPrice"
                type="number"
                step="0.01"
                value={itemFormData.estimatedPrice}
                onChange={(e) => setItemFormData({...itemFormData, estimatedPrice: parseFloat(e.target.value) || 0})}
                required
                min="0"
              />
            </div>
            <InputField
              label="Description"
              name="description"
              value={itemFormData.description}
              onChange={(e) => setItemFormData({...itemFormData, description: e.target.value})}
              placeholder="Item description..."
            />
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowItemModal(false)} />
              <CommonButton type="submit" label={editingItem ? "Update Item" : "Add Item"} color="primary" />
            </div>
          </form>
        </CommonModal>
      )}

      {viewReq && (
        <CommonModal
          isOpen={!!viewReq}
          onClose={() => setViewReq(null)}
          title="Requisition Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Req Number</label><p className="font-mono font-medium">{viewReq.reqNo}</p></div>
              <div><label className="text-sm text-slate-500">Department</label><p>{viewReq.department}</p></div>
              <div><label className="text-sm text-slate-500">Requested By</label><p>{viewReq.requestedBy}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewReq.date}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewReq.status)}</p></div>
              <div><label className="text-sm text-slate-500">Priority</label><p>{getPriorityBadge(viewReq.priority)}</p></div>
              <div><label className="text-sm text-slate-500">Total Items</label><p>{viewReq.items} products</p></div>
              <div><label className="text-sm text-slate-500">Est. Amount</label><p className="font-bold">{formatCurrency(viewReq.totalAmount)}</p></div>
              <div className="md:col-span-2"><label className="text-sm text-slate-500">Notes</label><p className="text-slate-700 mt-1">{viewReq.notes}</p></div>
            </div>
            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-medium text-slate-700 mb-3">Requisition Items</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3">Product</th>
                      <th className="px-4 py-3">Qty</th>
                      <th className="px-4 py-3">Unit</th>
                      <th className="px-4 py-3">Est. Price</th>
                      <th className="px-4 py-3">Description</th>
                      <th className="px-4 py-3">Line Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewReq.items && viewReq.items.map(item => (
                      <tr key={item.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 text-slate-700">{item.product}</td>
                        <td className="px-4 py-3 text-slate-600">{item.quantity}</td>
                        <td className="px-4 py-3 text-slate-600">{item.unit}</td>
                        <td className="px-4 py-3 text-slate-700">{formatCurrency(item.estimatedPrice)}</td>
                        <td className="px-4 py-3 text-slate-600">{item.description}</td>
                        <td className="px-4 py-3 font-medium text-slate-800">{formatCurrency(item.lineTotal)}</td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 font-medium text-slate-700" colSpan={5}>Total</th>
                      <th className="px-4 py-3 font-bold text-slate-800">{formatCurrency(viewReq.totalAmount)}</th>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewReq(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewReq(null); handleOpenModal(viewReq); }} />
              <CommonButton label="Convert to PO" color="secondary" icon={Send} onClick={() => { setViewReq(null); handleConvertToPO(viewReq.id); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Requisitions;