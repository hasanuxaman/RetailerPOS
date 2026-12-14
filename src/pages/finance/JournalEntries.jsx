import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, FileText, Download, Printer, AlertCircle, CheckCircle, Clock, DollarSign, RefreshCw, MoreHorizontal, BookOpen } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockJournals = [
  { id: 1, journalNo: "JV-2024-001", date: "2024-12-10", ref: "CR-001", description: "Cash sales deposit", type: "Receipt", status: "Posted", totalDebit: 125000, totalCredit: 125000, createdBy: "John Doe", postedBy: "John Doe", postedDate: "2024-12-10", lines: [
    { accountCode: "1110", accountName: "Cash in Hand", debit: 125000, credit: 0 },
    { accountCode: "4100", accountName: "Sales Revenue", debit: 0, credit: 125000 }
  ]},
  { id: 2, journalNo: "JV-2024-002", date: "2024-12-10", ref: "PY-001", description: "Vendor payment - BRAC Bank", type: "Payment", status: "Posted", totalDebit: 80000, totalCredit: 80000, createdBy: "Jane Smith", postedBy: "Jane Smith", postedDate: "2024-12-10", lines: [
    { accountCode: "2110", accountName: "Accounts Payable", debit: 80000, credit: 0 },
    { accountCode: "1122", accountName: "BRAC Bank - Salary", debit: 0, credit: 80000 }
  ]},
  { id: 3, journalNo: "JV-2024-003", date: "2024-12-09", ref: "JR-001", description: "Rent expense accrual", type: "Journal", status: "Posted", totalDebit: 120000, totalCredit: 120000, createdBy: "John Doe", postedBy: "John Doe", postedDate: "2024-12-09", lines: [
    { accountCode: "5210", accountName: "Rent Expense", debit: 120000, credit: 0 },
    { accountCode: "2110", accountName: "Accounts Payable", debit: 0, credit: 120000 }
  ]},
  { id: 4, journalNo: "JV-2024-004", date: "2024-12-08", ref: "CR-002", description: "Customer payment received", type: "Receipt", status: "Draft", totalDebit: 50000, totalCredit: 50000, createdBy: "Jane Smith", postedBy: "", postedDate: "", lines: [
    { accountCode: "1121", accountName: "Dhaka Bank - Main", debit: 50000, credit: 0 },
    { accountCode: "1130", accountName: "Accounts Receivable", debit: 0, credit: 50000 }
  ]},
  { id: 5, journalNo: "JV-2024-005", date: "2024-12-08", ref: "PY-002", description: "Salary payment", type: "Payment", status: "Posted", totalDebit: 150000, totalCredit: 150000, createdBy: "John Doe", postedBy: "John Doe", postedDate: "2024-12-08", lines: [
    { accountCode: "5220", accountName: "Salary Expense", debit: 150000, credit: 0 },
    { accountCode: "1122", accountName: "BRAC Bank - Salary", debit: 0, credit: 150000 }
  ]},
  { id: 6, journalNo: "JV-2024-006", date: "2024-12-07", ref: "JR-002", description: "Depreciation expense", type: "Journal", status: "Posted", totalDebit: 25000, totalCredit: 25000, createdBy: "Jane Smith", postedBy: "Jane Smith", postedDate: "2024-12-07", lines: [
    { accountCode: "5230", accountName: "Utilities Expense", debit: 25000, credit: 0 },
    { accountCode: "1200", accountName: "Fixed Assets", debit: 0, credit: 25000 }
  ]},
];

const mockAccounts = [
  { code: "1110", name: "Cash in Hand", type: "Asset" },
  { code: "1121", name: "Dhaka Bank - Main", type: "Asset" },
  { code: "1122", name: "BRAC Bank - Salary", type: "Asset" },
  { code: "1130", name: "Accounts Receivable", type: "Asset" },
  { code: "1200", name: "Fixed Assets", type: "Asset" },
  { code: "2110", name: "Accounts Payable", type: "Liability" },
  { code: "2120", name: "Tax Payable", type: "Liability" },
  { code: "3100", name: "Capital", type: "Equity" },
  { code: "3200", name: "Retained Earnings", type: "Equity" },
  { code: "4100", name: "Sales Revenue", type: "Income" },
  { code: "4200", name: "Service Revenue", type: "Income" },
  { code: "5100", name: "Cost of Goods Sold", type: "Expense" },
  { code: "5210", name: "Rent Expense", type: "Expense" },
  { code: "5220", name: "Salary Expense", type: "Expense" },
  { code: "5230", name: "Utilities Expense", type: "Expense" },
];

const typeOptions = ["All", "Receipt", "Payment", "Journal", "Contra"];
const statusOptions = ["All", "Draft", "Posted", "Cancelled"];

const getTypeBadge = (type) => {
  const styles = {
    Receipt: "bg-green-100 text-green-700",
    Payment: "bg-red-100 text-red-700",
    Journal: "bg-blue-100 text-blue-700",
    Contra: "bg-purple-100 text-purple-700"
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getStatusBadge = (status) => {
  const styles = {
    Draft: "bg-yellow-100 text-yellow-700",
    Posted: "bg-green-100 text-green-700",
    Cancelled: "bg-red-100 text-red-700"
  };
  const icons = { Draft: Clock, Posted: CheckCircle, Cancelled: AlertCircle };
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

function JournalEntries() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingJournal, setEditingJournal] = useState(null);
  const [viewJournal, setViewJournal] = useState(null);
  const [formData, setFormData] = useState({
    journalNo: "", date: new Date().toISOString().split('T')[0], ref: "", description: "", type: "Journal", status: "Draft", lines: [{ accountCode: "", debit: 0, credit: 0 }]
  });

  const filteredJournals = mockJournals.filter(j => {
    const matchesSearch = j.journalNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.ref.toLowerCase().includes(searchTerm.toLowerCase()) ||
      j.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || j.type === typeFilter;
    const matchesStatus = statusFilter === "All" || j.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const draftCount = mockJournals.filter(j => j.status === "Draft").length;
  const postedCount = mockJournals.filter(j => j.status === "Posted").length;
  const totalDebit = mockJournals.filter(j => j.status === "Posted").reduce((sum, j) => sum + j.totalDebit, 0);
  const totalCredit = mockJournals.filter(j => j.status === "Posted").reduce((sum, j) => sum + j.totalCredit, 0);

  const handleOpenModal = (j = null) => {
    if (j) {
      setEditingJournal(j);
      setFormData({ ...j, lines: j.lines.map(l => ({ ...l })) });
    } else {
      setEditingJournal(null);
      const newNo = `JV-2024-${String(mockJournals.length + 1).padStart(3, '0')}`;
      setFormData({
        journalNo: newNo, date: new Date().toISOString().split('T')[0], ref: "", description: "", type: "Journal", status: "Draft", lines: [{ accountCode: "", debit: 0, credit: 0 }]
      });
    }
    setShowModal(true);
  };

  const handleView = (j) => setViewJournal(j);

  const handleSubmit = (e) => {
    e.preventDefault();
    const totalDebit = formData.lines.reduce((sum, l) => sum + (l.debit || 0), 0);
    const totalCredit = formData.lines.reduce((sum, l) => sum + (l.credit || 0), 0);
    if (totalDebit !== totalCredit) {
      alert("Debit and Credit totals must match!");
      return;
    }
    console.log("Save journal:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this journal entry?")) {
      console.log("Delete journal:", id);
    }
  };

  const addLine = () => setFormData({ ...formData, lines: [...formData.lines, { accountCode: "", debit: 0, credit: 0 }] });
  const removeLine = (index) => {
    if (formData.lines.length <= 1) return;
    setFormData({ ...formData, lines: formData.lines.filter((_, i) => i !== index) });
  };

  const updateLine = (index, field, value) => {
    const newLines = [...formData.lines];
    newLines[index] = { ...newLines[index], [field]: value };
    setFormData({ ...formData, lines: newLines });
  };

  const calculateLineTotal = (line) => (line.debit || 0) - (line.credit || 0);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Journal Entries</h1>
          <p className="text-sm text-slate-500 mt-1">Manage general ledger journal entries</p>
        </div>
        <CommonButton label="New Journal" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-yellow-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Draft Entries</p>
              <h2 className="text-2xl font-bold text-slate-800">{draftCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-green-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Posted Entries</p>
              <h2 className="text-2xl font-bold text-slate-800">{postedCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Debit (Posted)</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalDebit)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Credit (Posted)</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalCredit)}</h2>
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
                placeholder="Search journals..."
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
                <th className="px-5 py-3 w-48">Journal No</th>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3 w-32">Ref</th>
                <th className="px-5 py-3">Description</th>
                <th className="px-5 py-3 w-32">Type</th>
                <th className="px-5 py-3 w-32">Status</th>
                <th className="px-5 py-3 w-48 text-right">Debit</th>
                <th className="px-5 py-3 w-48 text-right">Credit</th>
                <th className="px-5 py-3 w-36">Created By</th>
                <th className="px-5 py-3 w-36">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJournals.map(j => (
                <tr key={j.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-3 font-mono font-medium text-slate-800">{j.journalNo}</td>
                  <td className="px-5 py-3 text-slate-600">{j.date}</td>
                  <td className="px-5 py-3 text-slate-500">{j.ref || "-"}</td>
                  <td className="px-5 py-3 text-slate-700 max-w-xs truncate">{j.description}</td>
                  <td className="px-5 py-3">{getTypeBadge(j.type)}</td>
                  <td className="px-5 py-3">{getStatusBadge(j.status)}</td>
                  <td className="px-5 py-3 text-right font-mono font-medium text-green-600">{formatCurrency(j.totalDebit)}</td>
                  <td className="px-5 py-3 text-right font-mono font-medium text-red-600">{formatCurrency(j.totalCredit)}</td>
                  <td className="px-5 py-3 text-slate-500">{j.createdBy}</td>
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(j)}>
                        <Eye size={16} />
                      </button>
                      {j.status === "Draft" && (
                        <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(j)} title="Edit">
                          <Edit size={16} />
                        </button>
                      )}
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(j.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredJournals.length} of {mockJournals.length} journal entries</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingJournal ? "Edit Journal Entry" : "New Journal Entry"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <InputField label="Journal No" name="journalNo" value={formData.journalNo} onChange={(e) => setFormData({...formData, journalNo: e.target.value})} required />
            <InputField label="Date" type="date" name="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
            <InputField label="Reference" name="ref" value={formData.ref} onChange={(e) => setFormData({...formData, ref: e.target.value})} />
            <SelectField
              label="Type"
              name="type"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              options={["Receipt", "Payment", "Journal", "Contra"]}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={2}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Journal entry description..."
              required
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="block text-sm font-medium text-slate-700">Journal Lines</label>
              <CommonButton type="button" label="Add Line" color="outline" size="small" icon={Plus} onClick={addLine} />
            </div>
            <div className="border border-slate-200 rounded-lg overflow-hidden">
              <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 grid grid-cols-12 gap-4 font-medium text-sm text-slate-700">
                <span className="col-span-5">Account</span>
                <span className="col-span-2">Debit</span>
                <span className="col-span-2">Credit</span>
                <span className="col-span-2">Net Amount</span>
                <span className="col-span-1"></span>
              </div>
              {formData.lines.map((line, index) => (
                <div key={index} className="px-4 py-3 border-b border-slate-100 grid grid-cols-12 gap-4 items-center">
                  <SelectField
                    name={`line_account_${index}`}
                    value={line.accountCode}
                    onChange={(e) => updateLine(index, 'accountCode', e.target.value)}
                    options={mockAccounts.map(a => a.code)}
                    optionLabels={mockAccounts.map(a => `${a.code} - ${a.name}`)}
                    placeholder="Select account"
                    className="col-span-5"
                  />
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={line.debit || 0}
                    onChange={(e) => updateLine(index, 'debit', parseFloat(e.target.value) || 0)}
                    className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-right"
                  />
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    value={line.credit || 0}
                    onChange={(e) => updateLine(index, 'credit', parseFloat(e.target.value) || 0)}
                    className="col-span-2 px-3 py-2 border border-slate-200 rounded-lg text-sm text-right"
                  />
                  <span className="col-span-2 font-medium text-slate-800 text-right">
                    {formatCurrency(calculateLineTotal(line))}
                  </span>
                  <button
                    type="button"
                    className="col-span-1 p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition"
                    onClick={() => removeLine(index)}
                    disabled={formData.lines.length <= 1}
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-100 bg-slate-50 rounded-lg p-4">
            <div className="text-right">
              <p className="text-sm text-slate-500">Total Debit</p>
              <p className="text-2xl font-bold text-green-600">
                {formatCurrency(formData.lines.reduce((sum, l) => sum + (l.debit || 0), 0))}
              </p>
            </div>
            <div className="text-right">
              <p className="text-sm text-slate-500">Total Credit</p>
              <p className="text-2xl font-bold text-red-600">
                {formatCurrency(formData.lines.reduce((sum, l) => sum + (l.credit || 0), 0))}
              </p>
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingJournal ? "Update Journal" : "Create Journal"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewJournal && (
        <CommonModal
          isOpen={!!viewJournal}
          onClose={() => setViewJournal(null)}
          title="Journal Entry Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Journal No</label><p className="font-mono font-medium">{viewJournal.journalNo}</p></div>
              <div><label className="text-sm text-slate-500">Date</label><p>{viewJournal.date}</p></div>
              <div><label className="text-sm text-slate-500">Reference</label><p>{viewJournal.ref || "-"}</p></div>
              <div><label className="text-sm text-slate-500">Type</label><p>{getTypeBadge(viewJournal.type)}</p></div>
              <div className="md:col-span-2"><label className="text-sm text-slate-500">Description</label><p className="font-medium">{viewJournal.description}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewJournal.status)}</p></div>
              <div><label className="text-sm text-slate-500">Created By</label><p>{viewJournal.createdBy}</p></div>
              <div><label className="text-sm text-slate-500">Posted By</label><p>{viewJournal.postedBy || "-"}</p></div>
              <div><label className="text-sm text-slate-500">Posted Date</label><p>{viewJournal.postedDate || "-"}</p></div>
            </div>

            <div className="border-t border-slate-100 pt-4">
              <h4 className="font-medium text-slate-800 mb-3">Journal Lines</h4>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-slate-50 text-slate-500">
                    <tr>
                      <th className="px-4 py-3 text-left">Account</th>
                      <th className="px-4 py-3 text-right">Debit</th>
                      <th className="px-4 py-3 text-right">Credit</th>
                    </tr>
                  </thead>
                  <tbody>
                    {viewJournal.lines.map((line, index) => (
                      <tr key={index} className="border-t border-slate-100">
                        <td className="px-4 py-3">
                          <div className="font-medium">{line.accountCode}</div>
                          <div className="text-sm text-slate-500">{mockAccounts.find(a => a.code === line.accountCode)?.name || ""}</div>
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-green-600">
                          {line.debit ? formatCurrency(line.debit) : "-"}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-red-600">
                          {line.credit ? formatCurrency(line.credit) : "-"}
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-slate-50 font-bold">
                      <td className="px-4 py-3">Total</td>
                      <td className="px-4 py-3 text-right text-green-600">{formatCurrency(viewJournal.totalDebit)}</td>
                      <td className="px-4 py-3 text-right text-red-600">{formatCurrency(viewJournal.totalCredit)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewJournal(null)} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
              {viewJournal.status === "Draft" && (
                <CommonButton label="Post" color="primary" icon={CheckCircle} onClick={() => alert("Post functionality to be implemented")} />
              )}
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default JournalEntries;