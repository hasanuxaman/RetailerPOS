import { useState } from "react";
import { Search, Plus, Edit, Trash2, Tag, ChevronDown, Eye, FolderOpen } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockCategories = [
  { id: 1, name: "Electronics", code: "ELEC", parent: null, description: "Electronic devices and accessories", productCount: 245, status: "Active" },
  { id: 2, name: "Clothing", code: "CLTH", parent: null, description: "Apparel and fashion items", productCount: 189, status: "Active" },
  { id: 3, name: "Groceries", code: "GROC", parent: null, description: "Food and household items", productCount: 312, status: "Active" },
  { id: 4, name: "Home & Garden", code: "HOME", parent: null, description: "Home improvement and garden supplies", productCount: 156, status: "Active" },
  { id: 5, name: "Beauty & Personal Care", code: "BEAU", parent: null, description: "Cosmetics and personal care products", productCount: 98, status: "Active" },
  { id: 6, name: "Sports & Outdoors", code: "SPOR", parent: null, description: "Sports equipment and outdoor gear", productCount: 76, status: "Active" },
  { id: 7, name: "Mobile Phones", code: "MOB", parent: "Electronics", description: "Smartphones and mobile accessories", productCount: 45, status: "Active" },
  { id: 8, name: "Laptops", code: "LAP", parent: "Electronics", description: "Laptops and notebooks", productCount: 32, status: "Active" },
  { id: 9, name: "Men's Clothing", code: "MCL", parent: "Clothing", description: "Men's apparel", productCount: 89, status: "Active" },
  { id: 10, name: "Women's Clothing", code: "WCL", parent: "Clothing", description: "Women's apparel", productCount: 100, status: "Active" },
];

const statusOptions = ["Active", "Inactive"];

function Categories() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [viewCategory, setViewCategory] = useState(null);
  const [formData, setFormData] = useState({
    name: "", code: "", parent: null, description: "", status: "Active"
  });

  const parentCategories = mockCategories.filter(c => !c.parent).map(c => c.name);

  const filteredCategories = mockCategories.filter(cat => {
    const matchesSearch = cat.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      cat.code.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || cat.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const activeCount = filteredCategories.filter(c => c.status === "Active").length;
  const inactiveCount = filteredCategories.filter(c => c.status === "Inactive").length;
  const rootCount = filteredCategories.filter(c => !c.parent).length;
  const subCount = filteredCategories.filter(c => c.parent).length;

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-gray-100 text-gray-700"
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
  };

  const handleOpenModal = (cat = null) => {
    if (cat) {
      setEditingCategory(cat);
      setFormData({ ...cat });
    } else {
      setEditingCategory(null);
      setFormData({ name: "", code: "", parent: null, description: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleView = (cat) => {
    setViewCategory(cat);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save category:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      console.log("Delete category:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Category Management</h1>
          <p className="text-sm text-slate-500 mt-1">Organize products with categories and subcategories</p>
        </div>
        <CommonButton label="Add Category" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><FolderOpen size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Categories</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredCategories.length}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Tag size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Root Categories</p>
              <h2 className="text-2xl font-bold text-slate-800">{rootCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><FolderOpen size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Subcategories</p>
              <h2 className="text-2xl font-bold text-slate-800">{subCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-orange-100 text-orange-600"><Tag size={24} /></div>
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
                placeholder="Search categories..."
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
                <th className="px-5 py-4">Category</th>
                <th className="px-5 py-4">Code</th>
                <th className="px-5 py-4">Parent</th>
                <th className="px-5 py-4">Products</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredCategories.map(cat => (
                <tr key={cat.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                        {cat.parent ? <FolderOpen size={18} className="text-purple-600" /> : <Tag size={18} className="text-purple-600" />}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{cat.name}</p>
                        <p className="text-xs text-slate-500">ID: {cat.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 font-mono text-sm text-slate-700">{cat.code}</td>
                  <td className="px-5 py-4">
                    {cat.parent ? (
                      <span className="text-slate-600 flex items-center gap-1">
                        <ChevronDown size={12} className="text-slate-400" />
                        {cat.parent}
                      </span>
                    ) : (
                      <span className="text-slate-400">— Root —</span>
                    )}
                  </td>
                  <td className="px-5 py-4 text-slate-600">{cat.productCount}</td>
                  <td className="px-5 py-4">{getStatusBadge(cat.status)}</td>
                  <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{cat.description}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(cat)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(cat)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(cat.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredCategories.length} of {mockCategories.length} categories</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingCategory ? "Edit Category" : "Add New Category"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Category Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Code" name="code" value={formData.code} onChange={(e) => setFormData({...formData, code: e.target.value.toUpperCase()})} required />
            <SelectField label="Parent Category" name="parent" value={formData.parent} onChange={(e) => setFormData({...formData, parent: e.target.value || null})} options={["", ...parentCategories]} placeholder="None (Root Category)" />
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
              placeholder="Category description..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingCategory ? "Update Category" : "Add Category"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewCategory && (
        <CommonModal
          isOpen={!!viewCategory}
          onClose={() => setViewCategory(null)}
          title="Category Details"
          size="md"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewCategory.name}</p></div>
              <div><label className="text-sm text-slate-500">Code</label><p className="font-mono">{viewCategory.code}</p></div>
              <div><label className="text-sm text-slate-500">Parent</label><p>{viewCategory.parent || "Root Category"}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewCategory.status)}</p></div>
              <div><label className="text-sm text-slate-500">Product Count</label><p>{viewCategory.productCount}</p></div>
              <div><label className="text-sm text-slate-500">ID</label><p>{viewCategory.id}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Description</label>
              <p className="text-slate-700 mt-1">{viewCategory.description}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewCategory(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewCategory(null); handleOpenModal(viewCategory); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Categories;