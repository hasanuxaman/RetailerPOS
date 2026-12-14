import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Filter, ChevronDown, Building, Banknote, CreditCard, Smartphone, Download, Printer, AlertCircle, CheckCircle, Clock, DollarSign, RefreshCw, MoreHorizontal, Wallet, ArrowRightLeft, FileText, Tag, Percent, Settings, Shield, Calculator } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockTaxRates = [
  { id: 1, name: "Standard VAT", code: "VAT-15", rate: 15, type: "VAT", calculationType: "Percentage", appliesTo: "Sales", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "Standard 15% VAT applicable on all taxable sales", accounts: { output: "2101 - VAT Output", input: "2102 - VAT Input" } },
  { id: 2, name: "Reduced VAT", code: "VAT-5", rate: 5, type: "VAT", calculationType: "Percentage", appliesTo: "Sales", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "Reduced 5% VAT for essential goods", accounts: { output: "2101 - VAT Output", input: "2102 - VAT Input" } },
  { id: 3, name: "Zero Rated VAT", code: "VAT-0", rate: 0, type: "VAT", calculationType: "Percentage", appliesTo: "Sales", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "Zero-rated for exports", accounts: { output: "2101 - VAT Output", input: "2102 - VAT Input" } },
  { id: 4, name: "Service Tax", code: "ST-10", rate: 10, type: "Service Tax", calculationType: "Percentage", appliesTo: "Services", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "10% Service tax on professional services", accounts: { output: "2103 - Service Tax Output", input: "2104 - Service Tax Input" } },
  { id: 5, name: "Excise Duty - Tobacco", code: "EXC-TOB", rate: 65, type: "Excise Duty", calculationType: "Percentage", appliesTo: "Specific Items", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "65% Excise duty on tobacco products", accounts: { output: "2105 - Excise Duty Output", input: "2106 - Excise Duty Input" } },
  { id: 6, name: "Advance Income Tax", code: "AIT-5", rate: 5, type: "AIT", calculationType: "Percentage", appliesTo: "Purchase", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "5% Advance Income Tax on purchases", accounts: { output: "", input: "1105 - Advance Tax" } },
  { id: 7, name: "Supplementary Duty", code: "SD-20", rate: 20, type: "Supplementary Duty", calculationType: "Percentage", appliesTo: "Specific Items", isCompound: true, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Inactive", description: "20% Supplementary duty (compound)", accounts: { output: "2107 - SD Output", input: "2108 - SD Input" } },
  { id: 8, name: "Fixed Stamp Duty", code: "STAMP-500", rate: 500, type: "Stamp Duty", calculationType: "Fixed Amount", appliesTo: "Transactions", isCompound: false, effectiveFrom: "2024-01-01", effectiveTo: "", status: "Active", description: "Fixed 500 BDT stamp duty per transaction", accounts: { output: "2109 - Stamp Duty", input: "" } },
];

const mockTaxGroups = [
  { id: 1, name: "Standard Sales Tax Group", code: "STG-001", taxes: [1, 2], description: "Standard VAT rates for regular sales" },
  { id: 2, name: "Essential Goods Tax Group", code: "STG-002", taxes: [2], description: "Reduced VAT for essential items" },
  { id: 3, name: "Export Tax Group", code: "STG-003", taxes: [3], description: "Zero-rated VAT for exports" },
  { id: 4, name: "Service Tax Group", code: "STG-004", taxes: [4], description: "Service tax for professional services" },
  { id: 5, name: "Tobacco Tax Group", code: "STG-005", taxes: [5], description: "Excise duty for tobacco products" },
];

const typeOptions = ["All", "VAT", "Service Tax", "Excise Duty", "AIT", "Supplementary Duty", "Stamp Duty"];
const calcTypeOptions = ["All", "Percentage", "Fixed Amount"];
const appliesToOptions = ["All", "Sales", "Purchase", "Services", "Specific Items", "Transactions"];
const statusOptions = ["All", "Active", "Inactive"];

const getTypeBadge = (type) => {
  const styles = {
    VAT: "bg-blue-100 text-blue-700",
    "Service Tax": "bg-purple-100 text-purple-700",
    "Excise Duty": "bg-red-100 text-red-700",
    AIT: "bg-green-100 text-green-700",
    "Supplementary Duty": "bg-orange-100 text-orange-700",
    "Stamp Duty": "bg-gray-100 text-gray-700",
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getCalcTypeBadge = (type) => {
  const styles = {
    "Percentage": "bg-blue-100 text-blue-700",
    "Fixed Amount": "bg-green-100 text-green-700",
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getAppliesToBadge = (type) => {
  const styles = {
    Sales: "bg-blue-100 text-blue-700",
    Purchase: "bg-green-100 text-green-700",
    Services: "bg-purple-100 text-purple-700",
    "Specific Items": "bg-orange-100 text-orange-700",
    Transactions: "bg-gray-100 text-gray-700",
  };
  return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
};

const getStatusBadge = (status) => {
  const styles = {
    Active: "bg-green-100 text-green-700",
    Inactive: "bg-red-100 text-red-700",
  };
  const icons = { Active: CheckCircle, Inactive: AlertCircle };
  const Icon = icons[status] || Clock;
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      <Icon size={10} />
      {status}
    </span>
  );
};

const formatRate = (rate, calcType) => {
  return calcType === "Percentage" ? `${rate}%` : `৳${rate.toLocaleString()}`;
};

function TaxManagement() {
  const [activeTab, setActiveTab] = useState("rates");
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [calcTypeFilter, setCalcTypeFilter] = useState("All");
  const [appliesToFilter, setAppliesToFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [editingTax, setEditingTax] = useState(null);
  const [viewTax, setViewTax] = useState(null);
  const [formData, setFormData] = useState({
    name: "", code: "", rate: 0, type: "VAT", calculationType: "Percentage", appliesTo: "Sales",
    isCompound: false, effectiveFrom: "", effectiveTo: "", status: "Active", description: "",
    outputAccount: "", inputAccount: ""
  });

  const [groupSearchTerm, setGroupSearchTerm] = useState("");
  const [showGroupModal, setShowGroupModal] = useState(false);
  const [editingGroup, setEditingGroup] = useState(null);
  const [groupFormData, setGroupFormData] = useState({
    name: "", code: "", taxes: [], description: ""
  });

  const filteredRates = mockTaxRates.filter(tax => {
    const matchesSearch = tax.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tax.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === "All" || tax.type === typeFilter;
    const matchesCalcType = calcTypeFilter === "All" || tax.calculationType === calcTypeFilter;
    const matchesAppliesTo = appliesToFilter === "All" || tax.appliesTo === appliesToFilter;
    const matchesStatus = statusFilter === "All" || tax.status === statusFilter;
    return matchesSearch && matchesType && matchesCalcType && matchesAppliesTo && matchesStatus;
  });

  const filteredGroups = mockTaxGroups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(groupSearchTerm.toLowerCase()) ||
      group.code.toLowerCase().includes(groupSearchTerm.toLowerCase());
    return matchesSearch;
  });

  const activeRates = mockTaxRates.filter(t => t.status === "Active").length;
  const inactiveRates = mockTaxRates.filter(t => t.status === "Inactive").length;
  const compoundRates = mockTaxRates.filter(t => t.isCompound).length;
  const totalGroups = mockTaxGroups.length;

  const handleOpenModal = (tax = null) => {
    if (tax) {
      setEditingTax(tax);
      setFormData({ ...tax });
    } else {
      setEditingTax(null);
      setFormData({ name: "", code: "", rate: 0, type: "VAT", calculationType: "Percentage", appliesTo: "Sales", isCompound: false, effectiveFrom: new Date().toISOString().split('T')[0], effectiveTo: "", status: "Active", description: "", outputAccount: "", inputAccount: "" });
    }
    setShowModal(true);
  };

  const handleView = (tax) => {
    const taxGroups = mockTaxGroups.filter(g => g.taxes.includes(tax.id)).map(g => g.name).join(", ");
    setViewTax({ ...tax, groups: taxGroups || "None" });
  };

  const handleGroupOpenModal = (group = null) => {
    if (group) {
      setEditingGroup(group);
      setGroupFormData({ ...group });
    } else {
      setEditingGroup(null);
      setGroupFormData({ name: "", code: "", taxes: [], description: "" });
    }
    setShowGroupModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save tax rate:", formData);
    setShowModal(false);
  };

  const handleGroupSubmit = (e) => {
    e.preventDefault();
    console.log("Save tax group:", groupFormData);
    setShowGroupModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this tax rate?")) {
      console.log("Delete tax rate:", id);
    }
  };

  const handleGroupDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this tax group?")) {
      console.log("Delete tax group:", id);
    }
  };

  const getTaxName = (id) => mockTaxRates.find(t => t.id === id)?.name || "Unknown";

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Tax Management</h1>
          <p className="text-sm text-slate-500 mt-1">Configure tax rates, groups, and compliance settings</p>
        </div>
        <CommonButton label={activeTab === "rates" ? "New Tax Rate" : "New Tax Group"} color="primary" icon={Plus} onClick={() => activeTab === "rates" ? handleOpenModal() : handleGroupOpenModal()} />
      </div>

      <div className="border-b border-slate-200">
        <nav className="flex gap-4 -mb-px" aria-label="Tabs">
          <button
            onClick={() => setActiveTab("rates")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "rates" ? "border-blue-500 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            <Percent className="inline mr-1" size={14} /> Tax Rates
          </button>
          <button
            onClick={() => setActiveTab("groups")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "groups" ? "border-blue-500 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            <Tag className="inline mr-1" size={14} /> Tax Groups
          </button>
          <button
            onClick={() => setActiveTab("settings")}
            className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${activeTab === "settings" ? "border-blue-500 text-blue-600" : "border-transparent text-slate-500 hover:text-slate-700"}`}
          >
            <Settings className="inline mr-1" size={14} /> Tax Settings
          </button>
        </nav>
      </div>

      {activeTab === "rates" && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-blue-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Percent size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Active Tax Rates</p>
                  <h2 className="text-2xl font-bold text-slate-800">{activeRates}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-red-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-red-100 text-red-600"><AlertCircle size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Inactive Rates</p>
                  <h2 className="text-2xl font-bold text-slate-800">{inactiveRates}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-orange-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><Calculator size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Compound Rates</p>
                  <h2 className="text-2xl font-bold text-slate-800">{compoundRates}</h2>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100 border-l-4 border-l-purple-500">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Tag size={24} /></div>
                <div>
                  <p className="text-sm text-slate-500">Tax Groups</p>
                  <h2 className="text-2xl font-bold text-slate-800">{totalGroups}</h2>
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
                    placeholder="Search tax rates..."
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
                    label="Calculation"
                    name="calcTypeFilter"
                    value={calcTypeFilter}
                    onChange={(e) => setCalcTypeFilter(e.target.value)}
                    options={calcTypeOptions}
                    placeholder="All"
                  />
                  <SelectField
                    label="Applies To"
                    name="appliesToFilter"
                    value={appliesToFilter}
                    onChange={(e) => setAppliesToFilter(e.target.value)}
                    options={appliesToOptions}
                    placeholder="All"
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
                    <th className="px-4 py-3">Tax Name</th>
                    <th className="px-4 py-3 w-32">Code</th>
                    <th className="px-4 py-3 w-32">Type</th>
                    <th className="px-4 py-3 w-36">Rate</th>
                    <th className="px-4 py-3 w-36">Calculation</th>
                    <th className="px-4 py-3 w-36">Applies To</th>
                    <th className="px-4 py-3 w-28">Compound</th>
                    <th className="px-4 py-3 w-40">Effective Period</th>
                    <th className="px-4 py-3 w-32">Status</th>
                    <th className="px-4 py-3 w-36">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredRates.map(tax => (
                    <tr key={tax.id} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3">
                        <div className="font-medium text-slate-800">{tax.name}</div>
                        <div className="text-xs text-slate-500 truncate max-w-xs">{tax.description}</div>
                      </td>
                      <td className="px-4 py-3 font-mono text-sm text-slate-600">{tax.code}</td>
                      <td className="px-4 py-3">{getTypeBadge(tax.type)}</td>
                      <td className="px-4 py-3 font-mono font-medium text-slate-800">{formatRate(tax.rate, tax.calculationType)}</td>
                      <td className="px-4 py-3">{getCalcTypeBadge(tax.calculationType)}</td>
                      <td className="px-4 py-3">{getAppliesToBadge(tax.appliesTo)}</td>
                      <td className="px-4 py-3">
                        {tax.isCompound ? (
                          <span className="inline-flex items-center gap-1 text-orange-600 text-sm font-medium">
                            <Shield size={12} /> Yes
                          </span>
                        ) : (
                          <span className="text-slate-400 text-sm">No</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-sm text-slate-500">
                        {tax.effectiveFrom} {tax.effectiveTo ? `→ ${tax.effectiveTo}` : "→ Ongoing"}
                      </td>
                      <td className="px-4 py-3">{getStatusBadge(tax.status)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(tax)}>
                            <Eye size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(tax)} title="Edit">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(tax.id)} title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredRates.length === 0 && (
              <div className="p-12 text-center">
                <Percent className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500">No tax rates found</p>
              </div>
            )}

            <div className="p-5 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing {filteredRates.length} of {mockTaxRates.length} tax rates</p>
              <div className="flex gap-2">
                <CommonButton label="Previous" color="outline" size="small" />
                <CommonButton label="Next" color="outline" size="small" />
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "groups" && (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="relative flex-1 max-w-md">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search tax groups..."
                    value={groupSearchTerm}
                    onChange={(e) => setGroupSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  />
                </div>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-slate-50 text-slate-500 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3">Group Name</th>
                    <th className="px-4 py-3 w-32">Code</th>
                    <th className="px-4 py-3">Included Tax Rates</th>
                    <th className="px-4 py-3 w-32">Tax Count</th>
                    <th className="px-4 py-3">Description</th>
                    <th className="px-4 py-3 w-36">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredGroups.map(group => (
                    <tr key={group.id} className="border-t border-slate-100 hover:bg-slate-50">
                      <td className="px-4 py-3 font-medium text-slate-800">{group.name}</td>
                      <td className="px-4 py-3 font-mono text-sm text-slate-600">{group.code}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-wrap gap-1">
                          {group.taxes.map(taxId => (
                            <span key={taxId} className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs font-mono">
                              {getTaxName(taxId)}
                            </span>
                          ))}
                          {group.taxes.length === 0 && <span className="text-slate-400 text-xs">No taxes</span>}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-center font-mono text-slate-600">{group.taxes.length}</td>
                      <td className="px-4 py-3 text-slate-500 text-sm">{group.description}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1">
                          <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleGroupOpenModal(group)} title="Edit">
                            <Edit size={16} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleGroupDelete(group.id)} title="Delete">
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {filteredGroups.length === 0 && (
              <div className="p-12 text-center">
                <Tag className="mx-auto text-slate-300 mb-4" size={48} />
                <p className="text-slate-500">No tax groups found</p>
              </div>
            )}

            <div className="p-5 border-t border-slate-100 flex items-center justify-between">
              <p className="text-sm text-slate-500">Showing {filteredGroups.length} of {mockTaxGroups.length} tax groups</p>
              <div className="flex gap-2">
                <CommonButton label="Previous" color="outline" size="small" />
                <CommonButton label="Next" color="outline" size="small" />
              </div>
            </div>
          </div>
        </>
      )}

      {activeTab === "settings" && (
        <>
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-5 border-b border-slate-100">
              <h3 className="text-lg font-semibold text-slate-800">Tax Compliance Settings</h3>
              <p className="text-sm text-slate-500 mt-1">Configure tax compliance and reporting settings</p>
            </div>
            <div className="p-5 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h4 className="font-medium text-slate-800 mb-4 flex items-center gap-2"><FileText size={18} className="text-blue-600" /> VAT Return Settings</h4>
                  <div className="space-y-3">
                    <SelectField
                      label="Return Frequency"
                      name="vatFrequency"
                      value="Monthly"
                      onChange={() => {}}
                      options={["Monthly", "Quarterly", "Annually"]}
                      placeholder="Select frequency"
                    />
                    <InputField label="Return Due Day" type="number" name="vatDueDay" value={15} onChange={() => {}} />
                    <InputField label="Return Form" name="vatForm" value="VAT-9.1" onChange={() => {}} />
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Auto-generate VAT returns</span>
                    </label>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h4 className="font-medium text-slate-800 mb-4 flex items-center gap-2"><Calculator size={18} className="text-green-600" /> Tax Calculation Rules</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Calculate tax on net amount (after discount)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Round tax to 2 decimal places</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-700">Apply compound tax calculation</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Show tax breakdown on invoices</span>
                    </label>
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h4 className="font-medium text-slate-800 mb-4 flex items-center gap-2"><Shield size={18} className="text-purple-600" /> Compliance & Reporting</h4>
                  <div className="space-y-3">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Enable Tax Deduction at Source (TDS)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" defaultChecked />
                      <span className="text-sm text-slate-700">Generate Tax Certificates automatically</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="rounded border-slate-300 text-blue-600 focus:ring-blue-500" />
                      <span className="text-sm text-slate-700">Enable Digital Tax Invoice</span>
                    </label>
                    <InputField label="Company BIN/VAT Reg No" name="binNumber" value="123456789012" onChange={() => {}} />
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <h4 className="font-medium text-slate-800 mb-4 flex items-center gap-2"><Settings size={18} className="text-orange-600" /> Default Tax Accounts</h4>
                  <div className="space-y-3">
                    <SelectField
                      label="Default Output VAT Account"
                      name="defaultOutputVat"
                      value="2101 - VAT Output"
                      onChange={() => {}}
                      options={["2101 - VAT Output", "2102 - VAT Input", "2103 - Service Tax Output", "2105 - Excise Duty Output"]}
                      placeholder="Select account"
                    />
                    <SelectField
                      label="Default Input VAT Account"
                      name="defaultInputVat"
                      value="2102 - VAT Input"
                      onChange={() => {}}
                      options={["2101 - VAT Output", "2102 - VAT Input", "2104 - Service Tax Input", "2106 - Excise Duty Input"]}
                      placeholder="Select account"
                    />
                    <SelectField
                      label="Default AIT Account"
                      name="defaultAit"
                      value="1105 - Advance Tax"
                      onChange={() => {}}
                      options={["1105 - Advance Tax", "1106 - TDS Receivable"]}
                      placeholder="Select account"
                    />
                    <SelectField
                      label="Default Stamp Duty Account"
                      name="defaultStamp"
                      value="2109 - Stamp Duty"
                      onChange={() => {}}
                      options={["2109 - Stamp Duty"]}
                      placeholder="Select account"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex justify-end gap-3">
                <CommonButton label="Reset to Defaults" color="outline" />
                <CommonButton label="Save Settings" color="primary" icon={CheckCircle} />
              </div>
            </div>
          </div>
        </>
      )}

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingTax ? "Edit Tax Rate" : "New Tax Rate"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Tax Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Tax Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value})} required />
            <SelectField
              label="Tax Type"
              name="type"
              value={formData.type}
              onChange={(e) => setFormData({...formData, type: e.target.value})}
              options={["VAT", "Service Tax", "Excise Duty", "AIT", "Supplementary Duty", "Stamp Duty"]}
              required
            />
            <SelectField
              label="Calculation Type"
              name="calculationType"
              value={formData.calculationType}
              onChange={(e) => setFormData({...formData, calculationType: e.target.value})}
              options={["Percentage", "Fixed Amount"]}
              required
            />
            <InputField
              label={formData.calculationType === "Percentage" ? "Rate (%)" : "Fixed Amount (BDT)"}
              type="number"
              step={formData.calculationType === "Percentage" ? "0.01" : "1"}
              name="rate"
              value={formData.rate}
              onChange={(e) => setFormData({...formData, rate: parseFloat(e.target.value) || 0})}
              required
            />
            <SelectField
              label="Applies To"
              name="appliesTo"
              value={formData.appliesTo}
              onChange={(e) => setFormData({...formData, appliesTo: e.target.value})}
              options={["Sales", "Purchase", "Services", "Specific Items", "Transactions"]}
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.isCompound}
                onChange={(e) => setFormData({...formData, isCompound: e.target.checked})}
                className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span className="text-sm text-slate-700">Compound Tax (apply on base + previous taxes)</span>
            </label>
            <div></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Effective From" type="date" name="effectiveFrom" value={formData.effectiveFrom} onChange={(e) => setFormData({...formData, effectiveFrom: e.target.value})} required />
            <InputField label="Effective To (Optional)" type="date" name="effectiveTo" value={formData.effectiveTo} onChange={(e) => setFormData({...formData, effectiveTo: e.target.value})} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Output Account"
              name="outputAccount"
              value={formData.outputAccount}
              onChange={(e) => setFormData({...formData, outputAccount: e.target.value})}
              options={["2101 - VAT Output", "2103 - Service Tax Output", "2105 - Excise Duty Output", "2107 - SD Output", "2109 - Stamp Duty"]}
              placeholder="Select output account"
            />
            <SelectField
              label="Input Account"
              name="inputAccount"
              value={formData.inputAccount}
              onChange={(e) => setFormData({...formData, inputAccount: e.target.value})}
              options={["2102 - VAT Input", "2104 - Service Tax Input", "2106 - Excise Duty Input", "2108 - SD Input", "1105 - Advance Tax", "1106 - TDS Receivable"]}
              placeholder="Select input account"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={["Active", "Inactive"]}
              required
            />
            <div></div>
          </div>

          <InputField label="Description" name="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} multiline rows={3} className="w-full" />

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingTax ? "Update Tax Rate" : "Create Tax Rate"} color="primary" />
          </div>
        </form>
      </CommonModal>

      <CommonModal
        isOpen={showGroupModal}
        onClose={() => setShowGroupModal(false)}
        title={editingGroup ? "Edit Tax Group" : "New Tax Group"}
        size="lg"
      >
        <form onSubmit={handleGroupSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Group Name" name="name" value={groupFormData.name} onChange={(e) => setGroupFormData({...groupFormData, name: e.target.value})} required />
            <InputField label="Group Code" name="code" value={groupFormData.code} onChange={(e) => setGroupFormData({...groupFormData, code: e.target.value})} required />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Select Tax Rates</label>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 max-h-60 overflow-y-auto border border-slate-200 rounded-lg p-3">
              {mockTaxRates.filter(t => t.status === "Active").map(tax => (
                <label key={tax.id} className="flex items-center gap-2 cursor-pointer p-2 hover:bg-slate-50 rounded">
                  <input
                    type="checkbox"
                    checked={groupFormData.taxes.includes(tax.id)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setGroupFormData({...groupFormData, taxes: [...groupFormData.taxes, tax.id]});
                      } else {
                        setGroupFormData({...groupFormData, taxes: groupFormData.taxes.filter(id => id !== tax.id)});
                      }
                    }}
                    className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-sm text-slate-700">{tax.name} ({formatRate(tax.rate, tax.calculationType)})</span>
                  <span className="text-xs text-slate-500 font-mono">{tax.code}</span>
                </label>
              ))}
            </div>
          </div>

          <InputField label="Description" name="description" value={groupFormData.description} onChange={(e) => setGroupFormData({...groupFormData, description: e.target.value})} multiline rows={3} className="w-full" />

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowGroupModal(false)} />
            <CommonButton type="submit" label={editingGroup ? "Update Tax Group" : "Create Tax Group"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewTax && (
        <CommonModal
          isOpen={!!viewTax}
          onClose={() => setViewTax(null)}
          title={`Tax Rate Details: ${viewTax.name}`}
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
              <div>
                <label className="text-sm text-slate-500">Tax Name</label>
                <p className="font-medium text-lg">{viewTax.name}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Code</label>
                <p className="font-mono">{viewTax.code}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Type</label>
                <p>{getTypeBadge(viewTax.type)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Calculation</label>
                <p>{getCalcTypeBadge(viewTax.calculationType)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Rate</label>
                <p className="font-mono font-bold text-xl text-slate-800">{formatRate(viewTax.rate, viewTax.calculationType)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Applies To</label>
                <p>{getAppliesToBadge(viewTax.appliesTo)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Compound</label>
                <p>{viewTax.isCompound ? "Yes" : "No"}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Status</label>
                <p>{getStatusBadge(viewTax.status)}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Effective From</label>
                <p>{viewTax.effectiveFrom}</p>
              </div>
              <div>
                <label className="text-sm text-slate-500">Effective To</label>
                <p>{viewTax.effectiveTo || "Ongoing"}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Output Account</label>
                <p>{viewTax.accounts.output || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Input Account</label>
                <p>{viewTax.accounts.input || "N/A"}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Description</label>
                <p>{viewTax.description}</p>
              </div>
              <div className="md:col-span-2">
                <label className="text-sm text-slate-500">Used in Groups</label>
                <p>{viewTax.groups}</p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewTax(null)} />
              <CommonButton label="Print" color="outline" icon={Printer} onClick={() => window.print()} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default TaxManagement;