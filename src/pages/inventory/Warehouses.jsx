import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, Warehouse, MapPin, Package, AlertTriangle } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockWarehouses = [
  { id: 1, name: "Main Warehouse", code: "WH-001", address: "123 Industrial Blvd, Dhaka", city: "Dhaka", country: "Bangladesh", phone: "+880 1711-123456", email: "main@retailer.com", manager: "Rahim Ahmed", capacity: 50000, currentStock: 35000, status: "Active" },
  { id: 2, name: "Chittagong Branch", code: "WH-002", address: "456 Port Road, Chittagong", city: "Chittagong", country: "Bangladesh", phone: "+880 1811-234567", email: "ctg@retailer.com", manager: "Karim Hassan", capacity: 30000, currentStock: 22000, status: "Active" },
  { id: 3, name: "Sylhet Depot", code: "WH-003", address: "789 Tea Garden Road, Sylhet", city: "Sylhet", country: "Bangladesh", phone: "+880 1911-345678", email: "sylhet@retailer.com", manager: "Salam Uddin", capacity: 15000, currentStock: 14500, status: "Active" },
  { id: 4, name: "Rajshahi Center", code: "WH-004", address: "321 Silk Road, Rajshahi", city: "Rajshahi", country: "Bangladesh", phone: "+880 1611-456789", email: "rajshahi@retailer.com", manager: "Jamal Hossain", capacity: 20000, currentStock: 8000, status: "Inactive" },
  { id: 5, name: "Khulna Store", code: "WH-005", address: "555 River View, Khulna", city: "Khulna", country: "Bangladesh", phone: "+880 1511-567890", email: "khulna@retailer.com", manager: "Nasir Khan", capacity: 25000, currentStock: 18000, status: "Active" },
];

const statusOptions = ["Active", "Inactive"];
const cities = ["Dhaka", "Chittagong", "Sylhet", "Rajshahi", "Khulna", "Barishal", "Rangpur", "Mymensingh"];

function Warehouses() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingWarehouse, setEditingWarehouse] = useState(null);
  const [viewWarehouse, setViewWarehouse] = useState(null);
  const [formData, setFormData] = useState({
    name: "", code: "", address: "", city: "", country: "Bangladesh", phone: "", email: "", manager: "", capacity: 0, status: "Active"
  });

  const filteredWarehouses = mockWarehouses.filter(wh => {
    const matchesSearch = wh.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      wh.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || wh.status === statusFilter;
    const matchesCity = !cityFilter || wh.city === cityFilter;
    return matchesSearch && matchesStatus && matchesCity;
  });

  const activeCount = filteredWarehouses.filter(w => w.status === "Active").length;
  const inactiveCount = filteredWarehouses.filter(w => w.status === "Inactive").length;
  const totalCapacity = filteredWarehouses.reduce((sum, w) => sum + w.capacity, 0);
  const totalStock = filteredWarehouses.reduce((sum, w) => sum + w.currentStock, 0);
  const utilizationRate = totalCapacity > 0 ? ((totalStock / totalCapacity) * 100).toFixed(1) : 0;

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-gray-100 text-gray-700"
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
  };

  const getUtilizationBadge = (current, capacity) => {
    const rate = capacity > 0 ? (current / capacity) * 100 : 0;
    if (rate >= 90) return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">{rate.toFixed(1)}%</span>;
    if (rate >= 70) return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">{rate.toFixed(1)}%</span>;
    return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">{rate.toFixed(1)}%</span>;
  };

  const handleOpenModal = (warehouse = null) => {
    if (warehouse) {
      setEditingWarehouse(warehouse);
      setFormData({ ...warehouse });
    } else {
      setEditingWarehouse(null);
      setFormData({ name: "", code: "", address: "", city: "", country: "Bangladesh", phone: "", email: "", manager: "", capacity: 0, status: "Active" });
    }
    setShowModal(true);
  };

  const handleView = (warehouse) => {
    setViewWarehouse(warehouse);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save warehouse:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this warehouse?")) {
      console.log("Delete warehouse:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Warehouse Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage warehouse locations and storage facilities</p>
        </div>
        <CommonButton label="Add Warehouse" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Warehouse size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Warehouses</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredWarehouses.length}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Warehouse size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Active</p>
              <h2 className="text-2xl font-bold text-slate-800">{activeCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Package size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Capacity</p>
              <h2 className="text-2xl font-bold text-slate-800">{totalCapacity.toLocaleString()}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><AlertTriangle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Utilization</p>
              <h2 className="text-2xl font-bold text-slate-800">{utilizationRate}%</h2>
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
                placeholder="Search warehouses..."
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
                options={["", ...statusOptions]}
                placeholder="All Status"
              />
              <SelectField
                label="City"
                name="cityFilter"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                options={["", ...cities]}
                placeholder="All Cities"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Warehouse</th>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Location</th>
                <th className="px-5 py-4">Manager</th>
                <th className="px-5 py-4">Capacity / Stock</th>
                <th className="px-5 py-4">Utilization</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredWarehouses.map(wh => (
                <tr key={wh.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center text-blue-600">
                        <Warehouse size={18} />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{wh.name}</p>
                        <p className="text-xs text-slate-500">ID: {wh.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-700">{wh.code}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 text-slate-600">
                      <MapPin size={14} className="text-slate-400" />
                      <span>{wh.city}, {wh.country}</span>
                    </div>
                    <p className="text-xs text-slate-500 truncate max-w-xs">{wh.address}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{wh.manager}</td>
                  <td className="px-5 py-4 text-slate-600">
                    <div>{wh.currentStock.toLocaleString()} / {wh.capacity.toLocaleString()}</div>
                  </td>
                  <td className="px-5 py-4">{getUtilizationBadge(wh.currentStock, wh.capacity)}</td>
                  <td className="px-5 py-4">{getStatusBadge(wh.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(wh)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(wh)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(wh.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredWarehouses.length} of {mockWarehouses.length} warehouses</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingWarehouse ? "Edit Warehouse" : "Add New Warehouse"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Warehouse Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})} required />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            <InputField label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <SelectField label="City" name="city" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} options={cities} required />
            <InputField label="Country" name="country" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} required />
            <InputField label="Manager" name="manager" value={formData.manager} onChange={(e) => setFormData({...formData, manager: e.target.value})} required />
            <InputField label="Capacity (units)" name="capacity" type="number" value={formData.capacity} onChange={(e) => setFormData({...formData, capacity: parseInt(e.target.value) || 0})} required />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={statusOptions} required />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows={2}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Full address..."
              required
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingWarehouse ? "Update Warehouse" : "Add Warehouse"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewWarehouse && (
        <CommonModal
          isOpen={!!viewWarehouse}
          onClose={() => setViewWarehouse(null)}
          title="Warehouse Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewWarehouse.name}</p></div>
              <div><label className="text-sm text-slate-500">Code</label><p className="font-mono">{viewWarehouse.code}</p></div>
              <div><label className="text-sm text-slate-500">City</label><p>{viewWarehouse.city}</p></div>
              <div><label className="text-sm text-slate-500">Country</label><p>{viewWarehouse.country}</p></div>
              <div><label className="text-sm text-slate-500">Manager</label><p>{viewWarehouse.manager}</p></div>
              <div><label className="text-sm text-slate-500">Phone</label><p>{viewWarehouse.phone}</p></div>
              <div><label className="text-sm text-slate-500">Email</label><p>{viewWarehouse.email}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewWarehouse.status)}</p></div>
              <div><label className="text-sm text-slate-500">Capacity</label><p>{viewWarehouse.capacity.toLocaleString()} units</p></div>
              <div><label className="text-sm text-slate-500">Current Stock</label><p>{viewWarehouse.currentStock.toLocaleString()} units</p></div>
              <div><label className="text-sm text-slate-500">Utilization</label><p>{((viewWarehouse.currentStock / viewWarehouse.capacity) * 100).toFixed(1)}%</p></div>
              <div><label className="text-sm text-slate-500">ID</label><p>{viewWarehouse.id}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Address</label>
              <p className="text-slate-700 mt-1">{viewWarehouse.address}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewWarehouse(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewWarehouse(null); handleOpenModal(viewWarehouse); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Warehouses;