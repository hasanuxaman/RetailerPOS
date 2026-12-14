import { useState, useMemo } from "react";
import { Search, Download, Printer, Filter, ChevronDown, Calendar, ArrowUpDown, Eye, FileText, RefreshCw } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockLedgerEntries = [
  { id: 1, date: "2024-12-10", journalNo: "JV-2024-001", ref: "CR-001", description: "Cash sales deposit", debit: 125000, credit: 0, balance: 125000, accountCode: "1110", accountName: "Cash in Hand" },
  { id: 2, date: "2024-12-10", journalNo: "JV-2024-002", ref: "PY-001", description: "Vendor payment - BRAC Bank", debit: 0, credit: 80000, balance: 45000, accountCode: "1110", accountName: "Cash in Hand" },
  { id: 3, date: "2024-12-09", journalNo: "JV-2024-003", ref: "JR-001", description: "Rent expense accrual", debit: 0, credit: 120000, balance: 325000, accountCode: "2110", accountName: "Accounts Payable" },
  { id: 4, date: "2024-12-08", journalNo: "JV-2024-004", ref: "CR-002", description: "Customer payment received", debit: 50000, credit: 0, balance: 50000, accountCode: "1121", accountName: "Dhaka Bank - Main" },
  { id: 5, date: "2024-12-08", journalNo: "JV-2024-005", ref: "PY-002", description: "Salary payment", debit: 0, credit: 150000, balance: -70000, accountCode: "1122", accountName: "BRAC Bank - Salary" },
  { id: 6, date: "2024-12-07", journalNo: "JV-2024-006", ref: "JR-002", description: "Depreciation expense", debit: 25000, credit: 0, balance: 25000, accountCode: "5230", accountName: "Utilities Expense" },
  { id: 7, date: "2024-12-07", journalNo: "JV-2024-006", ref: "JR-002", description: "Depreciation expense", debit: 0, credit: 25000, balance: -25000, accountCode: "1200", accountName: "Fixed Assets" },
  { id: 8, date: "2024-12-06", journalNo: "JV-2024-007", ref: "CR-003", description: "Service revenue", debit: 75000, credit: 0, balance: 125000, accountCode: "1121", accountName: "Dhaka Bank - Main" },
  { id: 9, date: "2024-12-06", journalNo: "JV-2024-007", ref: "CR-003", description: "Service revenue", debit: 0, credit: 75000, balance: 75000, accountCode: "4200", accountName: "Service Revenue" },
  { id: 10, date: "2024-12-05", journalNo: "JV-2024-008", ref: "PY-003", description: "Inventory purchase", debit: 0, credit: 200000, balance: -200000, accountCode: "1122", accountName: "BRAC Bank - Salary" },
];

const mockAccounts = [
  { code: "1110", name: "Cash in Hand", type: "Asset", parent: null },
  { code: "1121", name: "Dhaka Bank - Main", type: "Asset", parent: "1110" },
  { code: "1122", name: "BRAC Bank - Salary", type: "Asset", parent: "1110" },
  { code: "1130", name: "Accounts Receivable", type: "Asset", parent: null },
  { code: "1200", name: "Fixed Assets", type: "Asset", parent: null },
  { code: "2110", name: "Accounts Payable", type: "Liability", parent: null },
  { code: "2120", name: "Tax Payable", type: "Liability", parent: null },
  { code: "3100", name: "Capital", type: "Equity", parent: null },
  { code: "3200", name: "Retained Earnings", type: "Equity", parent: null },
  { code: "4100", name: "Sales Revenue", type: "Income", parent: null },
  { code: "4200", name: "Service Revenue", type: "Income", parent: null },
  { code: "5100", name: "Cost of Goods Sold", type: "Expense", parent: null },
  { code: "5210", name: "Rent Expense", type: "Expense", parent: null },
  { code: "5220", name: "Salary Expense", type: "Expense", parent: null },
  { code: "5230", name: "Utilities Expense", type: "Expense", parent: null },
];

const typeOptions = ["All", "Asset", "Liability", "Equity", "Income", "Expense"];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 2 }).format(amount);
};

const getTypeColor = (type) => {
  const colors = {
    Asset: "bg-blue-100 text-blue-700",
    Liability: "bg-red-100 text-red-700",
    Equity: "bg-purple-100 text-purple-700",
    Income: "bg-green-100 text-green-700",
    Expense: "bg-orange-100 text-orange-700",
  };
  return colors[type] || "bg-gray-100 text-gray-700";
};

function Ledger() {
  const [searchTerm, setSearchTerm] = useState("");
  const [accountFilter, setAccountFilter] = useState("All");
  const [typeFilter, setTypeFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [showFilters, setShowFilters] = useState(true);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [viewAccount, setViewAccount] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'date', direction: 'desc' });

  const filteredEntries = useMemo(() => {
    let result = mockLedgerEntries.filter(entry => {
      const matchesSearch = entry.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.journalNo.toLowerCase().includes(searchTerm.toLowerCase()) ||
        entry.accountCode.includes(searchTerm) ||
        entry.accountName.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesAccount = accountFilter === "All" || entry.accountCode === accountFilter;
      const matchesType = typeFilter === "All" ||
        mockAccounts.find(a => a.code === entry.accountCode)?.type === typeFilter;
      const matchesDateFrom = !dateFrom || entry.date >= dateFrom;
      const matchesDateTo = !dateTo || entry.date <= dateTo;
      return matchesSearch && matchesAccount && matchesType && matchesDateFrom && matchesDateTo;
    });

    result.sort((a, b) => {
      const aVal = a[sortConfig.key];
      const bVal = b[sortConfig.key];
      if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [searchTerm, accountFilter, typeFilter, dateFrom, dateTo, sortConfig]);

  const accountTotals = useMemo(() => {
    const totals = {};
    mockLedgerEntries.forEach(entry => {
      if (!totals[entry.accountCode]) {
        totals[entry.accountCode] = { debit: 0, credit: 0, balance: 0, entries: 0 };
      }
      totals[entry.accountCode].debit += entry.debit;
      totals[entry.accountCode].credit += entry.credit;
      totals[entry.accountCode].balance = totals[entry.accountCode].debit - totals[entry.accountCode].credit;
      totals[entry.accountCode].entries++;
    });
    return totals;
  }, []);

  const totalDebit = filteredEntries.reduce((sum, e) => sum + e.debit, 0);
  const totalCredit = filteredEntries.reduce((sum, e) => sum + e.credit, 0);
  const totalBalance = totalDebit - totalCredit;

  const handleSort = (key) => {
    setSortConfig(current => ({
      key,
      direction: current.key === key && current.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleViewAccount = (accountCode) => {
    const account = mockAccounts.find(a => a.code === accountCode);
    const entries = mockLedgerEntries.filter(e => e.accountCode === accountCode);
    const totals = accountTotals[accountCode] || { debit: 0, credit: 0, balance: 0, entries: 0 };
    setViewAccount({ ...account, entries, totals });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key) return <ArrowUpDown size={14} className="text-slate-300" />;
    return sortConfig.direction === 'asc' ? (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
    ) : (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">General Ledger</h1>
          <p className="text-sm text-slate-500 mt-1">View detailed account transactions and balances</p>
        </div>
        <div className="flex gap-2">
          <CommonButton label="Refresh" color="outline" icon={RefreshCw} />
          <CommonButton label="Export" color="outline" icon={Download} />
          <CommonButton label="Print" color="outline" icon={Printer} />
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-blue-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Debit</p>
              <h2 className="text-2xl font-bold text-slate-800 text-green-600">{formatCurrency(totalDebit)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-red-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Credit</p>
              <h2 className="text-2xl font-bold text-slate-800 text-red-600">{formatCurrency(totalCredit)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-purple-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Net Balance</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalBalance)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-gray-500">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gray-100 text-gray-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Entries Shown</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredEntries.length}</h2>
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
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <SelectField
                label="Account"
                name="accountFilter"
                value={accountFilter}
                onChange={(e) => setAccountFilter(e.target.value)}
                options={["All", ...mockAccounts.map(a => a.code)]}
                optionLabels={["All Accounts", ...mockAccounts.map(a => `${a.code} - ${a.name}`)]}
                placeholder="All Accounts"
              />
              <SelectField
                label="Type"
                name="typeFilter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                options={typeOptions}
                placeholder="All Types"
              />
              <div className="flex items-end gap-2">
                <label className="block">
                  <span className="text-xs text-slate-500">From</span>
                  <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className="w-40 mt-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                </label>
                <label className="block">
                  <span className="text-xs text-slate-500">To</span>
                  <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className="w-40 mt-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" />
                </label>
              </div>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
              <tr>
                <th className="px-4 py-3 w-32 cursor-pointer select-none flex items-center gap-1" onClick={() => handleSort('date')}>
                  Date {getSortIcon('date')}
                </th>
                <th className="px-4 py-3 w-32 cursor-pointer select-none flex items-center gap-1" onClick={() => handleSort('journalNo')}>
                  Journal No {getSortIcon('journalNo')}
                </th>
                <th className="px-4 py-3 w-28 cursor-pointer select-none flex items-center gap-1" onClick={() => handleSort('ref')}>
                  Ref {getSortIcon('ref')}
                </th>
                <th className="px-4 py-3 cursor-pointer select-none flex items-center gap-1" onClick={() => handleSort('description')}>
                  Description {getSortIcon('description')}
                </th>
                <th className="px-4 py-3 w-36 cursor-pointer select-none flex items-center gap-1" onClick={() => handleSort('accountCode')}>
                  Account {getSortIcon('accountCode')}
                </th>
                <th className="px-4 py-3 w-40 text-right cursor-pointer select-none flex items-center justify-end gap-1" onClick={() => handleSort('debit')}>
                  Debit {getSortIcon('debit')}
                </th>
                <th className="px-4 py-3 w-40 text-right cursor-pointer select-none flex items-center justify-end gap-1" onClick={() => handleSort('credit')}>
                  Credit {getSortIcon('credit')}
                </th>
                <th className="px-4 py-3 w-40 text-right cursor-pointer select-none flex items-center justify-end gap-1" onClick={() => handleSort('balance')}>
                  Balance {getSortIcon('balance')}
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredEntries.map(entry => (
                <tr key={entry.id} className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={() => handleViewAccount(entry.accountCode)}>
                  <td className="px-4 py-3 text-slate-600">{entry.date}</td>
                  <td className="px-4 py-3 font-mono font-medium text-slate-800">{entry.journalNo}</td>
                  <td className="px-4 py-3 text-slate-500">{entry.ref || "-"}</td>
                  <td className="px-4 py-3 text-slate-700 max-w-xs truncate">{entry.description}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(mockAccounts.find(a => a.code === entry.accountCode)?.type)}`}>
                      {entry.accountCode}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-green-600">
                    {entry.debit > 0 ? formatCurrency(entry.debit) : "-"}
                  </td>
                  <td className="px-4 py-3 text-right font-mono text-red-600">
                    {entry.credit > 0 ? formatCurrency(entry.credit) : "-"}
                  </td>
                  <td className="px-4 py-3 text-right font-mono font-medium">
                    {formatCurrency(entry.balance)}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 font-bold">
              <tr>
                <td className="px-4 py-3 text-right" colSpan={5}>Totals</td>
                <td className="px-4 py-3 text-right text-green-600">{formatCurrency(totalDebit)}</td>
                <td className="px-4 py-3 text-right text-red-600">{formatCurrency(totalCredit)}</td>
                <td className="px-4 py-3 text-right">{formatCurrency(totalBalance)}</td>
              </tr>
            </tfoot>
          </table>
        </div>

        {filteredEntries.length === 0 && (
          <div className="p-12 text-center">
            <FileText className="mx-auto text-slate-300 mb-4" size={48} />
            <p className="text-slate-500">No ledger entries found</p>
          </div>
        )}

        <div className="p-5 border-t border-slate-100 flex items-center justify-between">
          <p className="text-sm text-slate-500">Showing {filteredEntries.length} of {mockLedgerEntries.length} entries</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-800">Account Summary</h3>
          <CommonButton size="small" label={showFilters ? "Hide Summary" : "Show Summary"} color="outline" icon={showFilters ? ChevronDown : <ChevronDown className="rotate-180" />} onClick={() => setShowFilters(!showFilters)} />
        </div>
        {showFilters && (
          <div className="p-5 overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
                <tr>
                  <th className="px-4 py-3 text-left">Account Code</th>
                  <th className="px-4 py-3 text-left">Account Name</th>
                  <th className="px-4 py-3 text-left">Type</th>
                  <th className="px-4 py-3 text-right">Total Debit</th>
                  <th className="px-4 py-3 text-right">Total Credit</th>
                  <th className="px-4 py-3 text-right">Balance</th>
                  <th className="px-4 py-3 text-center">Entries</th>
                  <th className="px-4 py-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody>
                {mockAccounts.map(account => {
                  const totals = accountTotals[account.code] || { debit: 0, credit: 0, balance: 0, entries: 0 };
                  return (
                    <tr key={account.code} className="border-t border-slate-100 hover:bg-slate-50 cursor-pointer" onClick={() => handleViewAccount(account.code)}>
                      <td className="px-4 py-3 font-mono font-medium text-slate-800">{account.code}</td>
                      <td className="px-4 py-3 text-slate-700">{account.name}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getTypeColor(account.type)}`}>{account.type}</span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-green-600">{formatCurrency(totals.debit)}</td>
                      <td className="px-4 py-3 text-right font-mono text-red-600">{formatCurrency(totals.credit)}</td>
                      <td className="px-4 py-3 text-right font-mono font-medium">
                        {formatCurrency(totals.balance)}
                      </td>
                      <td className="px-4 py-3 text-center text-slate-500">{totals.entries}</td>
                      <td className="px-4 py-3 text-center">
                        <Eye size={16} className="mx-auto text-slate-400 hover:text-blue-600 cursor-pointer" />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {viewAccount && (
        <CommonModal
          isOpen={!!viewAccount}
          onClose={() => setViewAccount(null)}
          title={`Account Ledger: ${viewAccount.code} - ${viewAccount.name}`}
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 p-4 bg-slate-50 rounded-lg">
              <div>
                <label className="text-sm text-slate-500">Account Code</label>
                <p className="font-mono font-medium text-lg">{viewAccount.code}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Account Name</label>
                <p className="font-medium">{viewAccount.name}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Type</label>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getTypeColor(viewAccount.type)}`}>{viewAccount.type}</span>
              </div>
              <div className="md:col-span-4 grid grid-cols-3 gap-4 pt-2 border-t border-slate-200">
                <div className="text-center">
                  <p className="text-sm text-slate-500">Total Debit</p>
                  <p className="text-2xl font-bold text-green-600">{formatCurrency(viewAccount.totals.debit)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-500">Total Credit</p>
                  <p className="text-2xl font-bold text-red-600">{formatCurrency(viewAccount.totals.credit)}</p>
                </div>
                <div className="text-center">
                  <p className="text-sm text-slate-500">Closing Balance</p>
                  <p className="text-2xl font-bold text-slate-800">{formatCurrency(viewAccount.totals.balance)}</p>
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 w-32">Date</th>
                    <th className="px-4 py-3 w-32">Journal No</th>
                    <th className="px-4 py-3 w-28">Ref</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 w-40 text-right">Debit</th>
                    <th className="px-4 py-3 w-40 text-right">Credit</th>
                    <th className="px-4 py-3 w-40 text-right">Balance</th>
                  </tr>
                </thead>
                <tbody>
                  {viewAccount.entries.map((entry, index) => (
                    <tr key={index} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3 text-slate-600">{entry.date}</td>
                      <td className="px-4 py-3 font-mono font-medium text-slate-800">{entry.journalNo}</td>
                      <td className="px-4 py-3 text-slate-500">{entry.ref || "-"}</td>
                      <td className="px-4 py-3 text-slate-700">{entry.description}</td>
                      <td className="px-4 py-3 text-right font-mono text-green-600">
                        {entry.debit > 0 ? formatCurrency(entry.debit) : "-"}
                      </td>
                      <td className="px-4 py-3 text-right font-mono text-red-600">
                        {entry.credit > 0 ? formatCurrency(entry.credit) : "-"}
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-medium">
                        {formatCurrency(entry.balance)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-slate-50 font-bold">
                  <tr>
                    <td className="px-4 py-3 text-right" colSpan={4}>Closing Balance</td>
                    <td className="px-4 py-3 text-right text-green-600">{formatCurrency(viewAccount.totals.debit)}</td>
                    <td className="px-4 py-3 text-right text-red-600">{formatCurrency(viewAccount.totals.credit)}</td>
                    <td className="px-4 py-3 text-right">{formatCurrency(viewAccount.totals.balance)}</td>
                  </tr>
                </tfoot>
              </table>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewAccount(null)} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
              <CommonButton label="Export" color="outline" icon={Download} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Ledger;