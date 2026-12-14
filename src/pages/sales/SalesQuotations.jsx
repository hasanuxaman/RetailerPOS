import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Package, DollarSign, FileText, Download, Printer, Send, Calendar, User, CheckCircle, Clock, XCircle, AlertCircle } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockQuotations = [
  { id: 1, quoteNo: "SQ-2024-001", orderNo: "", date: "2024-12-10", validUntil: "2024-12-24", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 3, subtotal: 85000, tax: 12750, discount: 5000, total: 92750, status: "Sent", preparedBy: "John Doe", notes: "Special discount for bulk order" },
  { id: 2, quoteNo: "SQ-2024-002", orderNo: "SO-2024-002", date: "2024-12-09", validUntil: "2024-12-23", customer: "Fatima Rahman", customerCode: "CUS-002", items: 2, subtotal: 45000, tax: 6750, discount: 0, total: 51750, status: "Accepted", preparedBy: "Jane Smith", notes: "Converted to order" },
  { id: 3, quoteNo: "SQ-2024-003", orderNo: "", date: "2024-12-08", validUntil: "2024-12-22", customer: "Karim Enterprise", customerCode: "CUS-003", items: 5, subtotal: 150000, tax: 22500, discount: 10000, total: 162500, status: "Draft", preparedBy: "Mike Wilson", notes: "Waiting for customer approval" },
  { id: 4, quoteNo: "SQ-2024-004", orderNo: "", date: "2024-12-07", validUntil: "2024-12-21", customer: "Rahim Traders", customerCode: "CUS-004", items: 1, subtotal: 25000, tax: 3750, discount: 2000, total: 26750, status: "Expired", preparedBy: "John Doe", notes: "Customer did not respond" },
  { id: 5, quoteNo: "SQ-2024-005", orderNo: "SO-2024-005", date: "2024-12-06", validUntil: "2024-12-20", customer: "Walk-in Customer", customerCode: "WALK-IN", items: 2, subtotal: 18000, tax: 2700, discount: 0, total: 20700, status: "Accepted", preparedBy: "Jane Smith", notes: "Quick sale" },
  { id: 6, quoteNo: "SQ-2024-006", orderNo: "", date: "2024-12-05", validUntil: "2024-12-19", customer: "Ahmed Hassan", customerCode: "CUS-001", items: 3, subtotal: 65000, tax: 9750, discount: 3000, total: 71750, status: "Rejected", preparedBy: "Mike Wilson", notes: "Customer found better price" },
];

const statusOptions = ["All", "Draft", "Sent", "Accepted", "Rejected", "Expired"];

const getStatusBadge = (status) => {
  const styles = {
    Draft: "bg-gray-100 text-gray-700",
    Sent: "bg-blue-100 text-blue-700",
    Accepted: "bg-green-100 text-green-700",
    Rejected: "bg-red-100 text-red-700",
    Expired: "bg-yellow-100 text-yellow-700"
  };
  const icons = {
    Draft: FileText,
    Sent: Send,
    Accepted: CheckCircle,
    Rejected: XCircle,
    Expired: AlertCircle
  };
  const Icon = icons[status] || FileText;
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

function SalesQuotations() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingQuote, setEditingQuote] = useState(null);
  const [viewQuote, setViewQuote] = useState(null);
  const [formData, setFormData] = useState({
    quoteNo: "", date: "", validUntil: "", customer: "", notes: "", items: []
  });

  const filteredQuotes = mockQuotations.filter(q => {
    const matchesSearch = q.quoteNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.orderNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.customer.toLowerCase().includes(searchTerm.toLowerCase()) ||
      q.customerCode.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === "All" || q.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const draftCount = filteredQuotes.filter(q => q.status === "Draft").length;
  const sentCount = filteredQuotes.filter(q => q.status === "Sent").length;
  const acceptedCount = filteredQuotes.filter(q => q.status === "Accepted").length;
  const rejectedCount = filteredQuotes.filter(q => q.status === "Rejected").length;
  const totalQuotes = filteredQuotes.reduce((sum, q) => sum + q.total, 0);
  const acceptedValue = filteredQuotes.filter(q => q.status === "Accepted").reduce((sum, q) => sum + q.total, 0);

  const handleOpenModal = (quote = null) => {
    if (quote) {
      setEditingQuote(quote);
      setFormData({ ...quote });
    } else {
      setEditingQuote(null);
      const today = new Date().toISOString().split('T')[0];
      const validDate = new Date();
      validDate.setDate(validDate.getDate() + 14);
      setFormData({
        quoteNo: `SQ-2024-${String(mockQuotations.length + 1).padStart(3, '0')}`,
        date: today,
        validUntil: validDate.toISOString().split('T')[0],
        customer: "",
        notes: "",
        items: []
      });
    }
    setShowModal(true);
  };

  const handleView = (quote) => {
    setViewQuote(quote);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save quotation:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this quotation?")) {
      console.log("Delete quotation:", id);
    }
  };

  const handleConvertToOrder = (quote) => {
    if (window.confirm("Convert this quotation to a sales order?")) {
      console.log("Convert to order:", quote);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Sales Quotations</h1>
          <p className="text-sm text-slate-500 mt-1">Manage sales quotations and convert to orders</p>
        </div>
        <CommonButton label="Create Quotation" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-4">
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
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Accepted</p>
              <h2 className="text-2xl font-bold text-slate-800">{acceptedCount}</h2>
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
            <div className="p-3 rounded-xl bg-slate-100 text-slate-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Quotes</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalQuotes)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Accepted Value</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(acceptedValue)}</h2>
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
                placeholder="Search quotations..."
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
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Quote No</th>
                <th className="px-5 py-4">Order No</th>
                <th className="px-5 py-4">Date</th>
                <th className="px-5 py-4">Valid Until</th>
                <th className="px-5 py-4">Customer</th>
                <th className="px-5 py-4">Items</th>
                <th className="px-5 py-4">Subtotal</th>
                <th className="px-5 py-4">Tax</th>
                <th className="px-5 py-4">Discount</th>
                <th className="px-5 py-4">Total</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Prepared By</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredQuotes.map(quote => (
                <tr key={quote.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700 font-medium">{quote.quoteNo}</td>
                  <td className="px-5 py-4 font-mono text-slate-500 text-xs">{quote.orderNo || "-"}</td>
                  <td className="px-5 py-4 text-slate-600">{quote.date}</td>
                  <td className="px-5 py-4 text-slate-600">{quote.validUntil}</td>
                  <td className="px-5 py-4">
                    <p className="font-medium text-slate-800">{quote.customer}</p>
                    <p className="text-xs text-slate-500">{quote.customerCode}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{quote.items}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(quote.subtotal)}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(quote.tax)}</td>
                  <td className="px-5 py-4 text-slate-600">{formatCurrency(quote.discount)}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{formatCurrency(quote.total)}</td>
                  <td className="px-5 py-4">{getStatusBadge(quote.status)}</td>
                  <td className="px-5 py-4 text-slate-500 text-sm">{quote.preparedBy}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(quote)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(quote)} title="Edit">
                        <Edit size={16} />
                      </button>
                      {(quote.status === "Draft" || quote.status === "Sent") && (
                        <button className="p-2 text-slate-400 hover:text-purple-600 hover:bg-purple-50 rounded-lg transition" title="Convert to Order" onClick={() => handleConvertToOrder(quote)}>
                          <Send size={16} />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(quote.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredQuotes.length} of {mockQuotations.length} quotations</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingQuote ? "Edit Quotation" : "Create Quotation"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InputField label="Quote No" name="quoteNo" value={formData.quoteNo} onChange={(e) => setFormData({...formData, quoteNo: e.target.value})} required />
            <InputField label="Date" name="date" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
            <InputField label="Valid Until" name="validUntil" type="date" value={formData.validUntil} onChange={(e) => setFormData({...formData, validUntil: e.target.value})} required />
            <SelectField
              label="Customer"
              name="customer"
              value={formData.customer}
              onChange={(e) => setFormData({...formData, customer: e.target.value})}
              options={["Ahmed Hassan", "Fatima Rahman", "Karim Enterprise", "Walk-in Customer", "Rahim Traders"]}
              placeholder="Select customer"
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

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Quotation Items</label>
            <div className="border border-slate-200 rounded-lg">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-medium text-sm text-slate-700 grid grid-cols-12 gap-4">
                <span className="col-span-5">Product</span>
                <span className="col-span-2">Qty</span>
                <span className="col-span-2">Unit Price</span>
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
            <CommonButton type="submit" label={editingQuote ? "Update Quotation" : "Create Quotation"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewQuote && (
        <CommonModal
          isOpen={!!viewQuote}
          onClose={() => setViewQuote(null)}
          title="Quotation Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div><label className="text-sm text-slate-500">Quote No</label><p className="font-medium">{viewQuote.quoteNo}</p></div>
              <div><label className="text-sm text-slate-500">Order No</label><p>{viewQuote.orderNo || "-"}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewQuote.date}</p></div>
              <div><label className="text-sm text-slate-500">Valid Until</label><p>{viewQuote.validUntil}</p></div>
              <div><label className="text-sm text-slate-500">Customer</label><p>{viewQuote.customer} ({viewQuote.customerCode})</p></div>
              <div><label className="text-sm text-slate-500">Items</label><p>{viewQuote.items}</p></div>
              <div><label className="text-sm text-slate-500">Subtotal</label><p>{formatCurrency(viewQuote.subtotal)}</p></div>
              <div><label className="text-sm text-slate-500">Tax</label><p>{formatCurrency(viewQuote.tax)}</p></div>
              <div><label className="text-sm text-slate-500">Discount</label><p>{formatCurrency(viewQuote.discount)}</p></div>
              <div><label className="text-sm text-slate-500">Total</label><p className="font-bold">{formatCurrency(viewQuote.total)}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewQuote.status)}</p></div>
              <div><label className="text-sm text-slate-500">Prepared By</label><p>{viewQuote.preparedBy}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewQuote.notes || "-"}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewQuote(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewQuote(null); handleOpenModal(viewQuote); }} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
              <CommonButton label="Send Email" color="outline" icon={Send} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default SalesQuotations;