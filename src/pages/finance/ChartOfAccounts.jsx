import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, FolderOpen, FolderClosed, FileText, DollarSign, Download, Printer, ArrowRight, ArrowLeft, AlertCircle, CheckCircle, Minus, PlusCircle } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockAccounts = [
  { id: 1, code: "1000", name: "Assets", type: "Asset", parentCode: "", parentName: "", isGroup: true, balance: 5000000, status: "Active", description: "All company assets" },
  { id: 2, code: "1100", name: "Current Assets", type: "Asset", parentCode: "1000", parentName: "Assets", isGroup: true, balance: 3000000, status: "Active", description: "Short term assets" },
  { id: 3, code: "1110", name: "Cash in Hand", type: "Asset", parentCode: "1100", parentName: "Current Assets", isGroup: false, balance: 50000, status: "Active", description: "Physical cash" },
  { id: 4, code: "1120", name: "Bank Accounts", type: "Asset", parentCode: "1100", parentName: "Current Assets", isGroup: true, balance: 1500000, status: "Active", description: "All bank accounts" },
  { id: 5, code: "1121", name: "Dhaka Bank - Main", type: "Asset", parentCode: "1120", parentName: "Bank Accounts", isGroup: false, balance: 1000000, status: "Active", description: "Main operating account" },
  { id: 6, code: "1122", name: "BRAC Bank - Salary", type: "Asset", parentCode: "1120", parentName: "Bank Accounts", isGroup: false, balance: 500000, status: "Active", description: "Salary disbursement account" },
  { id: 7, code: "1130", name: "Accounts Receivable", type: "Asset", parentCode: "1100", parentName: "Current Assets", isGroup: false, balance: 1450000, status: "Active", description: "Customer receivables" },
  { id: 8, code: "1200", name: "Fixed Assets", type: "Asset", parentCode: "1000", parentName: "Assets", isGroup: true, balance: 2000000, status: "Active", description: "Long term assets" },
  { id: 9, code: "2000", name: "Liabilities", type: "Liability", parentCode: "", parentName: "", isGroup: true, balance: 2000000, status: "Active", description: "All company liabilities" },
  { id: 10, code: "2100", name: "Current Liabilities", type: "Liability", parentCode: "2000", parentName: "Liabilities", isGroup: true, balance: 1500000, status: "Active", description: "Short term liabilities" },
  { id: 11, code: "2110", name: "Accounts Payable", type: "Liability", parentCode: "2100", parentName: "Current Liabilities", isGroup: false, balance: 800000, status: "Active", description: "Vendor payables" },
  { id: 12, code: "2120", name: "Tax Payable", type: "Liability", parentCode: "2100", parentName: "Current Liabilities", isGroup: false, balance: 700000, status: "Active", description: "VAT and tax liabilities" },
  { id: 13, code: "3000", name: "Equity", type: "Equity", parentCode: "", parentName: "", isGroup: true, balance: 3000000, status: "Active", description: "Owner's equity" },
  { id: 14, code: "3100", name: "Capital", type: "Equity", parentCode: "3000", parentName: "Equity", isGroup: false, balance: 2000000, status: "Active", description: "Paid up capital" },
  { id: 15, code: "3200", name: "Retained Earnings", type: "Equity", parentCode: "3000", parentName: "Equity", isGroup: false, balance: 1000000, status: "Active", description: "Accumulated profits" },
  { id: 16, code: "4000", name: "Revenue", type: "Income", parentCode: "", parentName: "", isGroup: true, balance: 10000000, status: "Active", description: "All revenue accounts" },
  { id: 17, code: "4100", name: "Sales Revenue", type: "Income", parentCode: "4000", parentName: "Revenue", isGroup: false, balance: 9500000, status: "Active", description: "Product sales" },
  { id: 18, code: "4200", name: "Service Revenue", type: "Income", parentCode: "4000", parentName: "Revenue", isGroup: false, balance: 500000, status: "Active", description: "Service income" },
  { id: 19, code: "5000", name: "Expenses", type: "Expense", parentCode: "", parentName: "", isGroup: true, balance: 7000000, status: "Active", description: "All expense accounts" },
  { id: 20, code: "5100", name: "Cost of Goods Sold", type: "Expense", parentCode: "5000", parentName: "Expenses", isGroup: false, balance: 4000000, status: "Active", description: "Direct costs" },
  { id: 21, code: "5200", name: "Operating Expenses", type: "Expense", parentCode: "5000", parentName: "Expenses", isGroup: true, balance: 3000000, status: "Active", description: "Operating costs" },
  { id: 22, code: "5210", name: "Rent Expense", type: "Expense", parentCode: "5200", parentName: "Operating Expenses", isGroup: false, balance: 1200000, status: "Active", description: "Office rent" },
  { id: 23, code: "5220", name: "Salary Expense", type: "Expense", parentCode: "5200", parentName: "Operating Expenses", isGroup: false, balance: 1500000, status: "Active", description: "Staff salaries" },
  { id: 24, code: "5230", name: "Utilities Expense", type: "Expense", parentCode: "5200", parentName: "Operating Expenses", isGroup: false, balance: 300000, status: "Active", description: "Electricity, water, internet" },
];

const typeOptions = ["All", "Asset", "Liability", "Equity", "Income", "Expense"];
const statusOptions = ["All", "Active", "Inactive"];

const getTypeBadge = (type) => {
  const styles = {
    Asset: "bg-green-100 text-green-700",
    Liability: "bg-red-100 text-red-700",
    Equity: "bg-blue-100 text-blue-700",
    Income: "bg-purple-100 text-purple-700",
    Expense: "bg-orange-100 text-orange-700"
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getStatusBadge = (status) => {
  const styles = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-gray-100 text-gray-700"
  };
  const icons = { Active: CheckCircle, Inactive: AlertCircle };
  const Icon = icons[status] || CheckCircle;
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

function ChartOfAccounts() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [viewAccount, setViewAccount] = useState(null);
  const [expandedRows, setExpandedRows] = useState(new Set([1, 2, 4, 8, 9, 10, 13, 16, 19, 21]));
  const [formData, setFormData] = useState({
    code: "", name: "", type: "Asset", parentCode: "", isGroup: false, status: "Active", description: ""
  });

  const filteredAccounts = mockAccounts.filter(acc => {
    const matchesSearch = acc.code.includes(searchTerm) ||
      acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || acc.type === typeFilter;
    const matchesStatus = statusFilter === "All" || acc.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const topLevelAccounts = filteredAccounts.filter(acc => !acc.parentCode);
  const assetTotal = mockAccounts.filter(a => a.type === "Asset").reduce((sum, a) => sum + (a.isGroup ? 0 : a.balance), 0);
  const liabilityTotal = mockAccounts.filter(a => a.type === "Liability").reduce((sum, a) => sum + (a.isGroup ? 0 : a.balance), 0);
  const equityTotal = mockAccounts.filter(a => a.type === "Equity").reduce((sum, a) => sum + (a.isGroup ? 0 : a.balance), 0);
  const incomeTotal = mockAccounts.filter(a => a.type === "Income").reduce((sum, a) => sum + (a.isGroup ? 0 : a.balance), 0);
  const expenseTotal = mockAccounts.filter(a => a.type === "Expense").reduce((sum, a) => sum + (a.isGroup ? 0 : a.balance), 0);

  const toggleExpand = (id) => {
    setExpandedRows(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const isExpanded = (id) => expandedRows.has(id);

  const getChildren = (parentCode) => filteredAccounts.filter(acc => acc.parentCode === parentCode);

  const getIndent = (code) => {
    const parts = code.split("00");
    return Math.max(0, parts.length - 2) * 20;
  };

  const handleOpenModal = (acc = null) => {
    if (acc) {
      setEditingAccount(acc);
      setFormData({ ...acc });
    } else {
      setEditingAccount(null);
      const newCode = String(Math.max(...mockAccounts.map(a => parseInt(a.code))) + 10);
      setFormData({
        code: newCode, name: "", type: "Asset", parentCode: "", isGroup: false, status: "Active", description: ""
      });
    }
    setShowModal(true);
  };

  const handleView = (acc) => {
    setViewAccount(acc);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save account:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this account?")) {
      console.log("Delete account:", id);
    }
  };

  const renderAccountRow = (acc, level = 0) => {
    const children = getChildren(acc.code);
    const hasChildren = children.length > 0;
    const expanded = isExpanded(acc.id);

    return (
      <tbody key={acc.id}>
        <tr className="border-t border-slate-100 hover:bg-slate-50">
          <td className="px-5 py-3">
            <div style={{ paddingLeft: `${getIndent(acc.code)}px` }} className="flex items-center gap-2">
              {hasChildren && (
                <button
                  className="p-1 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded transition"
                  onClick={() => toggleExpand(acc.id)}
                >
                  {expanded ? <Minus size={14} /> : <PlusCircle size={14} />}
                </button>
              ) || (
                <span className="w-6" />
              )}
              <span className={`font-mono text-sm ${acc.isGroup ? "font-semibold text-slate-800" : "text-slate-600"}`}>
                {acc.code}
              </span>
            </div>
          </td>
          <td className="px-5 py-3">
            <div style={{ paddingLeft: `${level * 20}px` }} className="flex items-center gap-2">
              {acc.isGroup ? <FolderOpen size={16} className="text-yellow-500" /> : <FileText size={16} className="text-slate-400" />}
              <span className={`${acc.isGroup ? "font-medium text-slate-800" : "text-slate-600"}`}>
                {acc.name}
              </span>
            </div>
          </td>
          <td className="px-5 py-3">{getTypeBadge(acc.type)}</td>
          <td className="px-5 py-3 text-slate-500 text-sm">{acc.parentName || "-"}</td>
          <td className="px-5 py-3 text-right font-mono font-medium text-slate-800">
            {formatCurrency(acc.balance)}
          </td>
          <td className="px-5 py-3">{getStatusBadge(acc.status)}</td>
          <td className="px-5 py-3 text-slate-500 text-sm max-w-xs truncate">{acc.description || "-"}</td>
          <td className="px-5 py-3">
            <div className="flex items-center gap-1">
              <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(acc)}>
                <Eye size={16} />
              </button>
              <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(acc)} title="Edit">
                <Edit size={16} />
              </button>
              <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(acc.id)} title="Delete">
                <Trash2 size={16} />
              </button>
            </div>
          </td>
        </tr>
        {hasChildren && expanded && children.map(child => renderAccountRow(child, level + 1))}
      </tbody>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Chart of Accounts</h1>
          <p className="text-sm text-slate-500 mt-1">Manage hierarchical chart of accounts</p>
        </div>
        <CommonButton label="Add Account" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-green-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Assets</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(assetTotal)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-red-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Liabilities</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(liabilityTotal)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Equity</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(equityTotal)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Income</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(incomeTotal)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-orange-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Expenses</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(expenseTotal)}</h2>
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
                placeholder="Search accounts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <SelectField
                label="Type"
                name="typeFilter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                options={typeOptions}
                placeholder="All Types"
              />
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
            <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
              <tr>
                <th className="px-5 py-3 w-48">Code</th>
                <th className="px-5 py-3">Account Name</th>
                <th className="px-5 py-3 w-32">Type</th>
                <th className="px-5 py-3">Parent</th>
                <th className="px-5 py-3 w-48 text-right">Balance</th>
                <th className="px-5 py-3 w-32">Status</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3 w-36">Actions</th>
              </tr>
            </thead>
            {topLevelAccounts.map(acc => renderAccountRow(acc))}
          </table>
        </div>

        <div className="p-5 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing {filteredAccounts.length} of {mockAccounts.length} accounts</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingAccount ? "Edit Account" : "Add Account"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Account Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})} required />
            <InputField label="Account Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <SelectField
              label="Account Type"
              name="type"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              options={["Asset", "Liability", "Equity", "Income", "Expense"]}
              required
            />
            <SelectField
              label="Parent Account"
              name="parentCode"
              value={formData.parentCode}
              onChange={(e) => setFormData({...formData, parentCode: e.target.value})}
              options={["", ...mockAccounts.filter(a => a.isGroup).map(a => a.code)]}
              optionLabels={["None", ...mockAccounts.filter(a => a.isGroup).map(a => `${a.code} - ${a.name}`)]}
              placeholder="Select parent (for sub-accounts)"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isGroup}
                onChange={(e) => setFormData({...formData, isGroup: e.target.checked})}
                className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              />
              <span className="text-sm text-slate-700">Is Group Account (Header)</span>
            </label>
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={["Active", "Inactive"]}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Account description..."
            />
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingAccount ? "Update Account" : "Create Account"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewAccount && (
        <CommonModal
          isOpen={!!viewAccount}
          onClose={() => setViewAccount(null)}
          title="Account Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Code</label><p className="font-mono font-medium">{viewAccount.code}</p></div>
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewAccount.name}</p></div>
              <div><label className="text-sm text-slate-500">Type</label><p>{getTypeBadge(viewAccount.type)}</p></div>
              <div><label className="text-sm text-slate-500">Parent</label><p>{viewAccount.parentName || "None (Top Level)"}</p></div>
              <div><label className="text-sm text-slate-500">Group Account</label><p>{viewAccount.isGroup ? "Yes" : "No"}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewAccount.status)}</p></div>
              <div className="md:col-span-2"><label className="text-sm text-slate-500">Balance</label><p className="text-2xl font-bold text-slate-800">{formatCurrency(viewAccount.balance)}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Description</label>
              <p className="text-slate-700 mt-1">{viewAccount.description || "-"}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewAccount(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewAccount(null); handleOpenModal(viewAccount); }} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default ChartOfAccounts;