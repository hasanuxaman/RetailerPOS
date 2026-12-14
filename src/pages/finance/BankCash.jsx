import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Building, Banknote, CreditCard, Smartphone, Download, Printer, AlertCircle, CheckCircle, Clock, DollarSign, RefreshCw, MoreHorizontal, Wallet, ArrowRightLeft } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockBankAccounts = [
  { id: 1, name: "Dhaka Bank - Main", type: "Bank", accountNo: "2015501234", branch: "Gulshan", currency: "BDT", openingBalance: 500000, currentBalance: 1250000, status: "Active", bankCode: "DHBL", swiftCode: "DHBLBDDH", ifsc: "", contactPerson: "Rahim Khan", phone: "01711-123456", email: "rahman@dhakabank.com", lastReconciled: "2024-12-10" },
  { id: 2, name: "BRAC Bank - Salary", type: "Bank", accountNo: "1501201234567890", branch: "Dhanmondi", currency: "BDT", openingBalance: 200000, currentBalance: 450000, status: "Active", bankCode: "BRAC", swiftCode: "BRACBDDH", ifsc: "", contactPerson: "Salma Begum", phone: "01812-234567", email: "salma@bracbank.com", lastReconciled: "2024-12-10" },
  { id: 3, name: "Cash in Hand", type: "Cash", accountNo: "CASH-001", branch: "Head Office", currency: "BDT", openingBalance: 50000, currentBalance: 125000, status: "Active", bankCode: "", swiftCode: "", ifsc: "", contactPerson: "Petty Cashier", phone: "", email: "", lastReconciled: "2024-12-10" },
  { id: 4, name: "Islami Bank - USD", type: "Bank", accountNo: "2050123456789012", branch: "Motijheel", currency: "USD", openingBalance: 10000, currentBalance: 25000, status: "Active", bankCode: "IBBL", swiftCode: "IBBLBDDH", ifsc: "", contactPerson: "Ahmed Ali", phone: "01913-345678", email: "ahmed@iblbd.com", lastReconciled: "2024-12-08" },
  { id: 5, name: "Petty Cash - Branch 1", type: "Cash", accountNo: "CASH-002", branch: "Uttara", currency: "BDT", openingBalance: 20000, currentBalance: 35000, status: "Active", bankCode: "", swiftCode: "", ifsc: "", contactPerson: "Karim", phone: "01714-456789", email: "", lastReconciled: "2024-12-09" },
  { id: 6, name: "Standard Chartered - EUR", type: "Bank", accountNo: "01123456701", branch: "Banani", currency: "EUR", openingBalance: 5000, currentBalance: 12000, status: "Inactive", bankCode: "SCBL", swiftCode: "SCBLBDDH", ifsc: "", contactPerson: "Maria", phone: "01815-567890", email: "maria@sc.com", lastReconciled: "2024-11-20" },
];

const mockTransactions = [
  { id: 1, date: "2024-12-10", accountId: 1, type: "Deposit", ref: "CR-001", description: "Cash sales deposit", amount: 125000, balance: 1250000, status: "Cleared", category: "Sales" },
  { id: 2, date: "2024-12-10", accountId: 2, type: "Withdrawal", ref: "PY-001", description: "Vendor payment", amount: -80000, balance: 450000, status: "Cleared", category: "Purchase" },
  { id: 3, date: "2024-12-09", accountId: 1, type: "Transfer Out", ref: "TR-001", description: "Transfer to Salary Account", amount: -100000, balance: 1125000, status: "Cleared", category: "Transfer" },
  { id: 4, date: "2024-12-09", accountId: 2, type: "Transfer In", ref: "TR-001", description: "Transfer from Main Account", amount: 100000, balance: 530000, status: "Cleared", category: "Transfer" },
  { id: 5, date: "2024-12-08", accountId: 3, type: "Deposit", ref: "CR-002", description: "Cash sales", amount: 75000, balance: 125000, status: "Pending", category: "Sales" },
  { id: 6, date: "2024-12-08", accountId: 1, type: "Withdrawal", ref: "PY-002", description: "Salary payment", amount: -150000, balance: 1225000, status: "Cleared", category: "Expense" },
  { id: 7, date: "2024-12-07", accountId: 4, type: "Deposit", ref: "EX-001", description: "Export proceeds", amount: 5000, balance: 25000, status: "Cleared", category: "Sales" },
  { id: 8, date: "2024-12-07", accountId: 5, type: "Withdrawal", ref: "PC-001", description: "Office supplies", amount: -5000, balance: 35000, status: "Cleared", category: "Expense" },
  { id: 9, date: "2024-12-06", accountId: 1, type: "Deposit", ref: "CR-003", description: "Service revenue", amount: 75000, balance: 1375000, status: "Cleared", category: "Sales" },
  { id: 10, date: "2024-12-06", accountId: 2, type: "Withdrawal", ref: "PY-003", description: "Inventory purchase", amount: -200000, balance: 430000, status: "Pending", category: "Purchase" },
];

const typeOptions = ["All", "Bank", "Cash"];
const statusOptions = ["All", "Active", "Inactive"];
const transactionTypeOptions = ["All", "Deposit", "Withdrawal", "Transfer In", "Transfer Out"];
const transactionStatusOptions = ["All", "Cleared", "Pending", "Bounced"];

const getTypeBadge = (type) => {
  const styles = {
    Bank: "bg-blue-100 text-blue-700",
    Cash: "bg-green-100 text-green-700",
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getStatusBadge = (status) => {
  const styles = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-red-100 text-red-700",
    Cleared: "bg-green-100 text-green-700",
    Pending: "bg-yellow-100 text-yellow-700",
    Bounced: "bg-red-100 text-red-700",
  };
  const icons = { Active: CheckCircle, Inactive: AlertCircle, Cleared: CheckCircle, Pending: Clock, Bounced: AlertCircle };
  const Icon = icons[status] || Clock;
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      <Icon size={10} />
      {status}
    </span>
  );
};

const getTransactionTypeIcon = (type) => {
  const icons = {
    Deposit: Banknote,
    Withdrawal: Wallet,
    "Transfer In": ArrowRightLeft,
    "Transfer Out": ArrowRightLeft,
  };
  return icons[type] || Banknote;
};

const formatCurrency = (amount, currency = "BDT") => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency, maximumFractionDigits: 2 }).format(amount);
};

function BankCash() {
  const [activeTab, setActiveTab] = useState("accounts");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingAccount, setEditingAccount] = useState(null);
  const [viewAccount, setViewAccount] = useState(null);
  const [formData, setFormData] = useState({
    name: "", type: "Bank", accountNo: "", branch: "", currency: "BDT", openingBalance: 0,
    bankCode: "", swiftCode: "", ifsc: "", contactPerson: "", phone: "", email: "", status: "Active"
  });

  const [txSearchTerm, setTxSearchTerm] = useState("");
  const [txTypeFilter, setTxTypeFilter] = useState("All");
  const [txStatusFilter, setTxStatusFilter] = useState("All");
  const [txAccountFilter, setTxAccountFilter] = useState("All");
  const [txDateFrom, setTxDateFrom] = useState("");
  const [txDateTo, setTxDateTo] = useState("");

  const filteredAccounts = mockBankAccounts.filter(acc => {
    const matchesSearch = acc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.accountNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      acc.branch.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || acc.type === typeFilter;
    const matchesStatus = statusFilter === "All" || acc.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const filteredTransactions = mockTransactions.filter(tx => {
    const matchesSearch = tx.description.toLowerCase().includes(txSearchTerm.toLowerCase()) ||
      tx.ref.toLowerCase().includes(txSearchTerm.toLowerCase());
    const matchesType = txTypeFilter === "All" || tx.type === txTypeFilter;
    const matchesStatus = txStatusFilter === "All" || tx.status === txStatusFilter;
    const matchesAccount = txAccountFilter === "All" || tx.accountId == txAccountFilter;
    const matchesDateFrom = !txDateFrom || tx.date >= txDateFrom;
    const matchesDateTo = !txDateTo || tx.date <= txDateTo;
    return matchesSearch && matchesType && matchesStatus && matchesAccount && matchesDateFrom && matchesDateTo;
  });

  const totalBankBalance = mockBankAccounts
    .filter(a => a.type === "Bank" && a.status === "Active")
    .reduce((sum, a) => sum + a.currentBalance, 0);
  const totalCashBalance = mockBankAccounts
    .filter(a => a.type === "Cash" && a.status === "Active")
    .reduce((sum, a) => sum + a.currentBalance, 0);
  const activeAccounts = mockBankAccounts.filter(a => a.status === "Active").length;
  const pendingTx = mockTransactions.filter(t => t.status === "Pending").length;

  const handleOpenModal = (acc = null) => {
    if (acc) {
      setEditingAccount(acc);
      setFormData({ ...acc });
    } else {
      setEditingAccount(null);
      setFormData({ name: "", type: "Bank", accountNo: "", branch: "", currency: "BDT", openingBalance: 0, bankCode: "", swiftCode: "", ifsc: "", contactPerson: "", phone: "", email: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleView = (acc) => {
    const txns = mockTransactions.filter(t => t.accountId === acc.id);
    setViewAccount({ ...acc, transactions: txns });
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

  const getAccountName = (id) => mockBankAccounts.find(a => a.id === id)?.name || "Unknown";

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Bank & Cash Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage bank accounts, cash accounts, and transactions</p>
        </div>
        <CommonButton label={activeTab === "accounts" ? "New Account" : "New Transaction"} color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="border-b border-slate-200">
        <nav className="flex gap-4 -mb-px" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("accounts")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "accounts" ? "border-blue-500 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            Bank & Cash Accounts
          </button>
          <button
            onClick={() => setActiveTab("transactions")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "transactions" ? "border-blue-500 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            Transactions
          </button>
        </nav>
      </div>

      {activeTab === "accounts" && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-blue-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Building size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Total Bank Balance</p>
                  <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalBankBalance)}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-green-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-green-100 text-green-600"><Wallet size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Total Cash Balance</p>
                  <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalCashBalance)}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-purple-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Building size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Active Accounts</p>
                  <h2 className="text-2xl font-bold text-slate-800">{activeAccounts}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-yellow-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Pending Transactions</p>
                  <h2 className="text-2xl font-bold text-slate-800">{pendingTx}</h2>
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
                    <th className="px-5 py-3">Account Name</th>
                    <th className="px-5 py-3 w-32">Type</th>
                    <th className="px-5 py-3">Account No</th>
                    <th className="px-5 py-3 w-32">Branch</th>
                    <th className="px-5 py-3 w-28">Currency</th>
                    <th className="px-5 py-3 w-48 text-right">Opening Balance</th>
                    <th className="px-5 py-3 w-48 text-right">Current Balance</th>
                    <th className="px-5 py-3 w-32">Status</th>
                    <th className="px-5 py-3 w-28">Last Reconciled</th>
                    <th className="px-5 py-3 w-36">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAccounts.map(acc => (
                    <tr key={acc.id} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="px-5 py-3">
                        <div className="font-medium text-slate-800">{acc.name}</div>
                        {acc.bankCode && <div className="text-xs text-slate-500">Bank: {acc.bankCode}</div>}
                      </td>
                      <td className="px-5 py-3">{getTypeBadge(acc.type)}</td>
                      <td className="px-5 py-3 font-mono text-sm text-slate-600">{acc.accountNo}</td>
                      <td className="px-5 py-3 text-slate-500">{acc.branch}</td>
                      <td className="px-5 py-3 font-medium text-slate-700">{acc.currency}</td>
                      <td className="px-5 py-3 text-right font-mono text-slate-600">{formatCurrency(acc.openingBalance, acc.currency)}</td>
                      <td className="px-5 py-3 text-right font-mono font-medium text-slate-800">{formatCurrency(acc.currentBalance, acc.currency)}</td>
                      <td className="px-5 py-3">{getStatusBadge(acc.status)}</td>
                      <td className="px-5 py-3 text-sm text-slate-500">{acc.lastReconciled || "-"}</td>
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
                  ))}
                </tbody>
              </table>
            </div>

            {filteredAccounts.length === 0 && (
              <div className="p-12 text-center">
                <Building className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500">No accounts found</p>
              </div>
            )}

            <div className="p-5 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing {filteredAccounts.length} of {mockBankAccounts.length} accounts</p>
              <div className="flex gap-2">
                <CommonButton label="Previous" color="outline" size="small" />
                <CommonButton label="Next" color="outline" size="small" />
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "transactions" && (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search transactions..."
                    value={txSearchTerm}
                    onChange={(e) => setTxSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <SelectField
                    label="Type"
                    name="txTypeFilter"
                    value={txTypeFilter}
                    onChange={(e) => setTxTypeFilter(e.target.value)}
                    options={transactionTypeOptions}
                    placeholder="All Types"
                  />
                  <SelectField
                    label="Status"
                    name="txStatusFilter"
                    value={txStatusFilter}
                    onChange={(e) => setTxStatusFilter(e.target.value)}
                    options={transactionStatusOptions}
                    placeholder="All Status"
                  />
                  <SelectField
                    label="Account"
                    name="txAccountFilter"
                    value={txAccountFilter}
                    onChange={(e) => setTxAccountFilter(e.target.value)}
                    options={["All", ...mockBankAccounts.map(a => a.id)]}
                    optionLabels={["All Accounts", ...mockBankAccounts.map(a => `${a.name} (${a.accountNo})`)]}
                    placeholder="All Accounts"
                  />
                  <div className="flex items-end gap-2">
                    <label className="block">
                      <span className="text-xs text-slate-500">From</span>
                      <input type="date" value={txDateFrom} onChange={(e) => setTxDateFrom(e.target.value)} className="w-40 mt-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                    </label>
                    <label className="block">
                      <span className="text-xs text-slate-500">To</span>
                      <input type="date" value={txDateTo} onChange={(e) => setTxDateTo(e.target.value)} className="w-40 mt-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 w-32">Date</th>
                    <th className="px-4 py-3 w-40">Account</th>
                    <th className="px-4 py-3 w-36">Type</th>
                    <th className="px-4 py-3 w-32">Ref</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 w-32">Category</th>
                    <th className="px-4 py-3 w-48 text-right">Amount</th>
                    <th className="px-4 py-3 w-48 text-right">Balance</th>
                    <th className="px-4 py-3 w-32">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(tx => {
                    const account = mockBankAccounts.find(a => a.id === tx.accountId);
                    const Icon = getTransactionTypeIcon(tx.type);
                    const isCredit = tx.amount > 0;
                    return (
                      <tr key={tx.id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-slate-600">{tx.date}</td>
                        <td className="px-4 py-3">
                          <div className="font-medium text-slate-800">{account?.name || "Unknown"}</div>
                          <div className="text-xs text-slate-500 font-mono">{account?.accountNo}</div>
                        </td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1">
                            <Icon size={14} className={isCredit ? "text-green-600" : "text-red-600"} />
                            {tx.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-sm text-slate-600">{tx.ref}</td>
                        <td className="px-4 py-3 text-slate-700">{tx.description}</td>
                        <td className="px-4 py-3 text-slate-500">{tx.category}</td>
                        <td className="px-4 py-3 text-right font-mono font-medium">
                          {isCredit ? (
                            <span className="text-green-600">+{formatCurrency(tx.amount, account?.currency)}</span>
                          ) : (
                            <span className="text-red-600">{formatCurrency(tx.amount, account?.currency)}</span>
                          )}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-slate-700">{formatCurrency(tx.balance, account?.currency)}</td>
                        <td className="px-4 py-3">{getStatusBadge(tx.status)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {filteredTransactions.length === 0 && (
              <div className="p-12 text-center">
                <ArrowRightLeft className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500">No transactions found</p>
              </div>
            )}

            <div className="p-5 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing {filteredTransactions.length} of {mockTransactions.length} transactions</p>
              <div className="flex gap-2">
                <CommonButton label="Previous" color="outline" size="small" />
                <CommonButton label="Next" color="outline" size="small" />
              </div>
            </div>
          </div>
        </>
      )}

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingAccount ? "Edit Account" : "New Bank/Cash Account"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Account Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <SelectField
              label="Type"
              name="type"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              options={["Bank", "Cash"]}
              required
            />
            <InputField label="Account Number" name="accountNo" value={formData.accountNo} onChange={(e) => setFormData({...formData, accountNo: e.target.value})} required />
            <InputField label="Branch" name="branch" value={formData.branch} onChange={(e) => setFormData({...formData, branch: e.target.value})} required />
            <SelectField
              label="Currency"
              name="currency"
              value={formData.currency}
              onChange={(e) => setFormData({...formData, currency: e.target.value})}
              options={["BDT", "USD", "EUR", "GBP"]}
              required
            />
            <InputField label="Opening Balance" type="number" step="0.01" name="openingBalance" value={formData.openingBalance} onChange={(e) => setFormData({...formData, openingBalance: parseFloat(e.target.value) || 0})} required />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" style={{ display: formData.type === "Bank" ? "grid" : "none" }}>
            <InputField label="Bank Code" name="bankCode" value={formData.bankCode} onChange={(e) => setFormData({...formData, bankCode: e.target.value})} />
            <InputField label="SWIFT Code" name="swiftCode" value={formData.swiftCode} onChange={(e) => setFormData({...formData, swiftCode: e.target.value})} />
            <InputField label="IFSC Code" name="ifsc" value={formData.ifsc} onChange={(e) => setFormData({...formData, ifsc: e.target.value})} />
            <div></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Contact Person" name="contactPerson" value={formData.contactPerson} onChange={(e) => setFormData({...formData, contactPerson: e.target.value})} />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            <InputField label="Email" type="email" name="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={["Active", "Inactive"]}
              required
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
          title={`Account Details: ${viewAccount.name}`}
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Account Name</label>
                <p className="font-medium text-lg">{viewAccount.name}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Type</label>
                <p>{getTypeBadge(viewAccount.type)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Status</label>
                <p>{getStatusBadge(viewAccount.status)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Account No</label>
                <p className="font-mono">{viewAccount.accountNo}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Branch</label>
                <p>{viewAccount.branch}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Currency</label>
                <p className="font-medium">{viewAccount.currency}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Opening Balance</label>
                <p className="font-mono text-slate-600">{formatCurrency(viewAccount.openingBalance, viewAccount.currency)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Current Balance</label>
                <p className="font-mono font-bold text-2xl text-slate-800">{formatCurrency(viewAccount.currentBalance, viewAccount.currency)}</p>
              </div>
              <div className="md:col-span-4 grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                {viewAccount.bankCode && (
                  <div><label className="text-sm text-slate-500">Bank Code</label><p>{viewAccount.bankCode}</p></div>
                )}
                {viewAccount.swiftCode && (
                  <div><label className="text-sm text-slate-500">SWIFT Code</label><p>{viewAccount.swiftCode}</p></div>
                )}
                {viewAccount.ifsc && (
                  <div><label className="text-sm text-slate-500">IFSC Code</label><p>{viewAccount.ifsc}</p></div>
                )}
                {viewAccount.contactPerson && (
                  <div className="md:col-span-3"><label className="text-sm text-slate-500">Contact Person</label><p>{viewAccount.contactPerson} - {viewAccount.phone} - {viewAccount.email}</p></div>
                )}
                <div><label className="text-sm text-slate-500">Last Reconciled</label><p>{viewAccount.lastReconciled || "-"}</p></div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <h4 className="font-medium text-slate-800 mb-3">Recent Transactions</h4>
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 w-32">Date</th>
                    <th className="px-4 py-3 w-36">Type</th>
                    <th className="px-4 py-3 w-32">Ref</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 w-32">Category</th>
                    <th className="px-4 py-3 w-48 text-right">Amount</th>
                    <th className="px-4 py-3 w-48 text-right">Balance</th>
                    <th className="px-4 py-3 w-32">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {viewAccount.transactions.slice(0, 20).map(tx => {
                    const isCredit = tx.amount > 0;
                    const Icon = getTransactionTypeIcon(tx.type);
                    return (
                      <tr key={tx.id} className="border-t border-slate-100 hover:bg-slate-50">
                        <td className="px-4 py-3 text-slate-600">{tx.date}</td>
                        <td className="px-4 py-3">
                          <span className="flex items-center gap-1">
                            <Icon size={14} className={isCredit ? "text-green-600" : "text-red-600"} />
                            {tx.type}
                          </span>
                        </td>
                        <td className="px-4 py-3 font-mono text-sm text-slate-600">{tx.ref}</td>
                        <td className="px-4 py-3 text-slate-700">{tx.description}</td>
                        <td className="px-4 py-3 text-slate-500">{tx.category}</td>
                        <td className="px-4 py-3 text-right font-mono font-medium">
                          {isCredit ? <span className="text-green-600">+{formatCurrency(tx.amount, viewAccount.currency)}</span> : <span className="text-red-600">{formatCurrency(tx.amount, viewAccount.currency)}</span>}
                        </td>
                        <td className="px-4 py-3 text-right font-mono text-slate-700">{formatCurrency(tx.balance, viewAccount.currency)}</td>
                        <td className="px-4 py-3">{getStatusBadge(tx.status)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewAccount(null)} />
              <CommonButton label="Print Statement" color="outline" icon={Printer} onClick={() => window.print()} />
              <CommonButton label="Reconcile" color="primary" icon={CheckCircle} onClick={() => alert("Reconciliation functionality to be implemented")} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default BankCash;