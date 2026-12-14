import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Scale, Ruler, Box, Package } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockUnits = [
  { id: 1, name: "Piece", code: "PCS", symbol: "pcs", type: "Count", baseUnit: true, conversionRate: 1, description: "Individual piece or unit", status: "Active" },
  { id: 2, name: "Kilogram", code: "KG", symbol: "kg", type: "Weight", baseUnit: true, conversionRate: 1, description: "Standard weight measurement", status: "Active" },
  { id: 3, name: "Gram", code: "GM", symbol: "g", type: "Weight", baseUnit: false, conversionRate: 0.001, baseUnitName: "Kilogram", description: "Small weight measurement", status: "Active" },
  { id: 4, name: "Liter", code: "LTR", symbol: "L", type: "Volume", baseUnit: true, conversionRate: 1, description: "Standard volume measurement", status: "Active" },
  { id: 5, name: "Milliliter", code: "ML", symbol: "ml", type: "Volume", baseUnit: false, conversionRate: 0.001, baseUnitName: "Liter", description: "Small volume measurement", status: "Active" },
  { id: 6, name: "Meter", code: "MTR", symbol: "m", type: "Length", baseUnit: true, conversionRate: 1, description: "Standard length measurement", status: "Active" },
  { id: 7, name: "Centimeter", code: "CM", symbol: "cm", type: "Length", baseUnit: false, conversionRate: 0.01, baseUnitName: "Meter", description: "Small length measurement", status: "Active" },
  { id: 8, name: "Box", code: "BOX", symbol: "box", type: "Count", baseUnit: false, conversionRate: 12, baseUnitName: "Piece", description: "Box of 12 pieces", status: "Active" },
  { id: 9, name: "Dozen", code: "DOZ", symbol: "dz", type: "Count", baseUnit: false, conversionRate: 12, baseUnitName: "Piece", description: "12 pieces", status: "Active" },
  { id: 10, name: "Pack", code: "PK", symbol: "pack", type: "Count", baseUnit: false, conversionRate: 6, baseUnitName: "Piece", description: "Pack of 6 pieces", status: "Inactive" },
];

const unitTypes = ["Count", "Weight", "Volume", "Length", "Area", "Time"];
const statusOptions = ["Active", "Inactive"];

function Units() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingUnit, setEditingUnit] = useState(null);
  const [viewUnit, setViewUnit] = useState(null);
  const [formData, setFormData] = useState({
    name: "", code: "", symbol: "", type: "Count", baseUnit: true, conversionRate: 1, baseUnitName: "", description: "", status: "Active"
  });

  const filteredUnits = mockUnits.filter(unit => {
    const matchesSearch = unit.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      unit.symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = !typeFilter || unit.type === typeFilter;
    const matchesStatus = !statusFilter || unit.status === statusFilter;
    return matchesSearch && matchesType && matchesStatus;
  });

  const activeCount = filteredUnits.filter(u => u.status === "Active").length;
  const inactiveCount = filteredUnits.filter(u => u.status === "Inactive").length;
  const baseUnitCount = filteredUnits.filter(u => u.baseUnit).length;
  const derivedUnitCount = filteredUnits.filter(u => !u.baseUnit).length;

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-gray-100 text-gray-700"
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
  };

  const getTypeBadge = (type) => {
    const styles = {
      Count: "bg-blue-100 text-blue-700",
      Weight: "bg-green-100 text-green-700",
      Volume: "bg-purple-100 text-purple-700",
      Length: "bg-orange-100 text-orange-700",
      Area: "bg-pink-100 text-pink-700",
      Time: "bg-yellow-100 text-yellow-700"
    };
    return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${styles[type] || "bg-gray-100 text-gray-700"}`}>{type}</span>;
  };

  const handleOpenModal = (unit = null) => {
    if (unit) {
      setEditingUnit(unit);
      setFormData({ ...unit });
    } else {
      setEditingUnit(null);
      setFormData({ name: "", code: "", symbol: "", type: "Count", baseUnit: true, conversionRate: 1, baseUnitName: "", description: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleView = (unit) => {
    setViewUnit(unit);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save unit:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this unit?")) {
      console.log("Delete unit:", id);
    }
  };

  const handleBaseUnitChange = (isBase) => {
    setFormData(prev => ({
      ...prev,
      baseUnit: isBase,
      conversionRate: isBase ? 1 : 0,
      baseUnitName: isBase ? "" : prev.baseUnitName
    }));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Unit Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage units of measurement for products</p>
        </div>
        <CommonButton label="Add Unit" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Scale size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Units</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredUnits.length}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Ruler size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Base Units</p>
              <h2 className="text-2xl font-bold text-slate-800">{baseUnitCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Package size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Derived Units</p>
              <h2 className="text-2xl font-bold text-slate-800">{derivedUnitCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><Scale size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Active / Inactive</p>
              <h2 className="text-2xl font-bold text-slate-800">{activeCount} / {inactiveCount}</h2>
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
                placeholder="Search units..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex gap-2">
              <SelectField
                label="Type"
                name="typeFilter"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                options={["", ...unitTypes]}
                placeholder="All Types"
              />
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={["", ...statusOptions]}
                placeholder="All Status"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Unit</th>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Symbol</th>
                <th className="px-5 py-4">Type</th>
                <th className="px-5 py-4">Base Unit</th>
                <th className="px-5 py-4">Conversion</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUnits.map(unit => (
                <tr key={unit.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                        {unit.baseUnit ? <Scale size={18} /> : <Box size={18} />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{unit.name}</p>
                        <p className="text-xs text-slate-500">ID: {unit.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-700">{unit.code}</td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-600">{unit.symbol}</td>
                  <td className="px-5 py-4">{getTypeBadge(unit.type)}</td>
                  <td className="px-5 py-4">
                    {unit.baseUnit ? (
                      <span className="text-green-600 font-medium flex items-center gap-1">
                        <Scale size={12} /> Base
                      </span>
                    ) : (
                      <span className="text-slate-600">→ {unit.baseUnitName}</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {unit.baseUnit ? "1 (Base)" : `1 ${unit.baseUnitName} = ${unit.conversionRate} ${unit.symbol}`}
                  </td>
                  <td className="px-5 py-4">{getStatusBadge(unit.status)}</td>
                  <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{unit.description}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(unit)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(unit)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(unit.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredUnits.length} of {mockUnits.length} units</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingUnit ? "Edit Unit" : "Add New Unit"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Unit Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})} required />
            <InputField label="Symbol" name="symbol" value={formData.symbol} onChange={(e) => setFormData({...formData, symbol: e.target.value})} required />
            <SelectField label="Type" name="type" value={formData.type} onChange={(e) => setFormData({...formData, type: e.target.value})} options={unitTypes} required />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={statusOptions} required />
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.baseUnit}
                  onChange={(e) => handleBaseUnitChange(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                />
                <span className="text-sm text-slate-700">Base Unit</span>
              </label>
            </div>
          </div>

          {!formData.baseUnit && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-slate-50 rounded-lg">
              <SelectField
                label="Base Unit"
                name="baseUnitName"
                value={formData.baseUnitName}
                onChange={(e) => setFormData({...formData, baseUnitName: e.target.value})}
                options={mockUnits.filter(u => u.baseUnit).map(u => u.name)}
                placeholder="Select base unit"
                required
              />
              <InputField
                label="Conversion Rate"
                name="conversionRate"
                type="number"
                step="any"
                value={formData.conversionRate}
                onChange={(e) => setFormData({...formData, conversionRate: parseFloat(e.target.value) || 0})}
                required
                placeholder="e.g., 1000 for g to kg"
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Unit description..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingUnit ? "Update Unit" : "Add Unit"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewUnit && (
        <CommonModal
          isOpen={!!viewUnit}
          onClose={() => setViewUnit(null)}
          title="Unit Details"
          size="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewUnit.name}</p></div>
              <div><label className="text-sm text-slate-500">Code</label><p className="font-mono">{viewUnit.code}</p></div>
              <div><label className="text-sm text-slate-500">Symbol</label><p className="font-mono">{viewUnit.symbol}</p></div>
              <div><label className="text-sm text-slate-500">Type</label><p>{getTypeBadge(viewUnit.type)}</p></div>
              <div><label className="text-sm text-slate-500">Base Unit</label><p>{viewUnit.baseUnit ? "Yes (Base)" : `No (derived from ${viewUnit.baseUnitName})`}</p></div>
              <div><label className="text-sm text-slate-500">Conversion Rate</label><p>{viewUnit.conversionRate}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewUnit.status)}</p></div>
              <div><label className="text-sm text-slate-500">ID</label><p>{viewUnit.id}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Description</label>
              <p className="text-slate-700 mt-1">{viewUnit.description}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewUnit(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewUnit(null); handleOpenModal(viewUnit); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Units;