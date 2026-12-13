import { useState } from "react";
import { Search, Plus, Edit, Trash2, Tag, Eye, Shield, Target } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockBrands = [
  { id: 1, name: "Apple", code: "APL", logo: "🍎", description: "Premium electronics and smartphones", productCount: 28, country: "USA", status: "Active" },
  { id: 2, name: "Samsung", code: "SAM", logo: "📱", description: "Consumer electronics and mobile devices", productCount: 45, country: "South Korea", status: "Active" },
  { id: 3, name: "Nike", code: "NIK", logo: "✓", description: "Sportswear and athletic footwear", productCount: 67, country: "USA", status: "Active" },
  { id: 4, name: "Adidas", code: "ADI", logo: "🏀", description: "Sports apparel and equipment", productCount: 42, country: "Germany", status: "Active" },
  { id: 5, name: "Sony", code: "SNY", logo: "🎮", description: "Electronics, gaming, and entertainment", productCount: 31, country: "Japan", status: "Active" },
  { id: 6, name: "LG", code: "LGE", logo: "📺", description: "Home appliances and electronics", productCount: 24, country: "South Korea", status: "Active" },
  { id: 7, name: "Dell", code: "DEL", logo: "💻", description: "Computers and peripherals", productCount: 19, country: "USA", status: "Active" },
  { id: 8, name: "HP", code: "HPI", logo: "🖨️", description: "Computers, printers, and imaging", productCount: 22, country: "USA", status: "Inactive" },
  { id: 9, name: "Zara", code: "ZAR", logo: "👗", description: "Fast fashion clothing", productCount: 38, country: "Spain", status: "Active" },
  { id: 10, name: "H&M", code: "HNM", logo: "👕", description: "Affordable fashion", productCount: 41, country: "Sweden", status: "Active" },
];

const statusOptions = ["Active", "Inactive"];

function Brands() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingBrand, setEditingBrand] = useState(null);
  const [viewBrand, setViewBrand] = useState(null);
  const [formData, setFormData] = useState({
    name: "", code: "", logo: "", description: "", country: "", status: "Active"
  });

  const filteredBrands = mockBrands.filter(brand => {
    const matchesSearch = brand.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      brand.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || brand.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = filteredBrands.filter(b => b.status === "Active").length;
  const inactiveCount = filteredBrands.filter(b => b.status === "Inactive").length;
  const totalProducts = filteredBrands.reduce((sum, b) => sum + b.productCount, 0);
  const countries = [...new Set(filteredBrands.map(b => b.country))].length;

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-gray-100 text-gray-700"
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
  };

  const handleOpenModal = (brand = null) => {
    if (brand) {
      setEditingBrand(brand);
      setFormData({ ...brand });
    } else {
      setEditingBrand(null);
      setFormData({ name: "", code: "", logo: "", description: "", country: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleView = (brand) => {
    setViewBrand(brand);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save brand:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this brand?")) {
      console.log("Delete brand:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Brand Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage product brands and manufacturers</p>
        </div>
        <CommonButton label="Add Brand" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><Target size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Brands</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredBrands.length}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Shield size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Active Brands</p>
              <h2 className="text-2xl font-bold text-slate-800">{activeCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Tag size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Products</p>
              <h2 className="text-2xl font-bold text-slate-800">{totalProducts}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><Shield size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Countries</p>
              <h2 className="text-2xl font-bold text-slate-800">{countries}</h2>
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
                placeholder="Search brands..."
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
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Brand</th>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Logo</th>
                <th className="px-5 py-4">Country</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBrands.map(brand => (
                <tr key={brand.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center text-2xl">
                        {brand.logo}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{brand.name}</p>
                        <p className="text-xs text-slate-500">ID: {brand.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-700">{brand.code}</td>
                  <td className="px-5 py-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-2xl">
                      {brand.logo}
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{brand.country}</td>
                  <td className="px-5 py-4 text-slate-600">{brand.productCount}</td>
                  <td className="px-5 py-4">{getStatusBadge(brand.status)}</td>
                  <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{brand.description}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(brand)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(brand)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(brand.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredBrands.length} of {mockBrands.length} brands</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingBrand ? "Edit Brand" : "Add New Brand"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Brand Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})} required />
            <InputField label="Logo/Emoji" name="logo" value={formData.logo} onChange={(e) => setFormData({...formData, logo: e.target.value})} placeholder="🍎" />
            <SelectField label="Country" name="country" value={formData.country} onChange={(e) => setFormData({...formData, country: e.target.value})} options={["", "USA", "South Korea", "Germany", "Japan", "Spain", "Sweden", "China", "Taiwan", "Other"]} placeholder="Select country" />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={statusOptions} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Brand description..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingBrand ? "Update Brand" : "Add Brand"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewBrand && (
        <CommonModal
          isOpen={!!viewBrand}
          onClose={() => setViewBrand(null)}
          title="Brand Details"
          size="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewBrand.name}</p></div>
              <div><label className="text-sm text-slate-500">Code</label><p className="font-mono">{viewBrand.code}</p></div>
              <div><label className="text-sm text-slate-500">Country</label><p>{viewBrand.country}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewBrand.status)}</p></div>
              <div><label className="text-sm text-slate-500">Product Count</label><p>{viewBrand.productCount}</p></div>
              <div><label className="text-sm text-slate-500">ID</label><p>{viewBrand.id}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Logo</label>
              <p className="text-4xl mt-1">{viewBrand.logo}</p>
            </div>
            <div>
              <label className="text-sm text-slate-500">Description</label>
              <p className="text-slate-700 mt-1">{viewBrand.description}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewBrand(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewBrand(null); handleOpenModal(viewBrand); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Brands;