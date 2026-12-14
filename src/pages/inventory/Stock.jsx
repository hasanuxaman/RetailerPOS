import { useState } from "react";
import { Search, Plus, Edit, Trash2, Filter, Download, AlertTriangle, Eye, ChevronDown, Package, Barcode, Tag, Box, Warehouse } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const categories = ["All", "Electronics", "Clothing", "Groceries", "Home & Garden", "Beauty", "Sports", "Automotive"];
const brands = ["All", "Apple", "Samsung", "Nike", "Adidas", "Sony", "LG", "Dell", "HP", "Local Brand"];
const units = ["PCS", "BOX", "KG", "LTR", "MTR", "SET", "DOZ", "PKT"];
const warehouses = ["All", "Main Warehouse", "Branch 1", "Branch 2", "Online Store"];

const mockStock = [
  { id: 1, sku: "SKU001", barcode: "8901234567890", name: "iPhone 15 Pro 128GB", category: "Electronics", brand: "Apple", unit: "PCS", warehouse: "Main Warehouse", qty: 45, minQty: 10, maxQty: 100, costPrice: 95000, sellPrice: 119999, status: "In Stock" },
  { id: 2, sku: "SKU002", barcode: "8901234567891", name: "Samsung Galaxy S24", category: "Electronics", brand: "Samsung", unit: "PCS", warehouse: "Main Warehouse", qty: 32, minQty: 10, maxQty: 80, costPrice: 75000, sellPrice: 89999, status: "In Stock" },
  { id: 3, sku: "SKU003", barcode: "8901234567892", name: "Nike Air Max 270", category: "Sports", brand: "Nike", unit: "PCS", warehouse: "Branch 1", qty: 8, minQty: 15, maxQty: 50, costPrice: 8500, sellPrice: 12999, status: "Low Stock" },
  { id: 4, sku: "SKU004", barcode: "8901234567893", name: "Adidas Ultraboost 22", category: "Sports", brand: "Adidas", unit: "PCS", warehouse: "Branch 1", qty: 0, minQty: 10, maxQty: 40, costPrice: 12000, sellPrice: 17999, status: "Out of Stock" },
  { id: 5, sku: "SKU005", barcode: "8901234567894", name: "Sony WH-1000XM5", category: "Electronics", brand: "Sony", unit: "PCS", warehouse: "Main Warehouse", qty: 25, minQty: 5, maxQty: 60, costPrice: 25000, sellPrice: 34999, status: "In Stock" },
  { id: 6, sku: "SKU006", barcode: "8901234567895", name: "LG 55\" OLED TV", category: "Electronics", brand: "LG", unit: "PCS", warehouse: "Main Warehouse", qty: 12, minQty: 3, maxQty: 20, costPrice: 85000, sellPrice: 119999, status: "In Stock" },
  { id: 7, sku: "SKU007", barcode: "8901234567896", name: "Dell XPS 13 Laptop", category: "Electronics", brand: "Dell", unit: "PCS", warehouse: "Branch 2", qty: 18, minQty: 5, maxQty: 30, costPrice: 78000, sellPrice: 99999, status: "In Stock" },
  { id: 8, sku: "SKU008", barcode: "8901234567897", name: "HP LaserJet Pro", category: "Electronics", brand: "HP", unit: "PCS", warehouse: "Branch 2", qty: 6, minQty: 8, maxQty: 25, costPrice: 18000, sellPrice: 24999, status: "Low Stock" },
  { id: 9, sku: "SKU009", barcode: "8901234567898", name: "Nike Dri-FIT Shirt", category: "Clothing", brand: "Nike", unit: "PCS", warehouse: "Online Store", qty: 150, minQty: 20, maxQty: 200, costPrice: 800, sellPrice: 1499, status: "In Stock" },
  { id: 10, sku: "SKU010", barcode: "8901234567899", name: "Adidas Tracksuit", category: "Clothing", brand: "Adidas", unit: "PCS", warehouse: "Online Store", qty: 75, minQty: 15, maxQty: 100, costPrice: 2200, sellPrice: 3999, status: "In Stock" },
];

const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
};

const getStatusBadge = (status) => {
  const styles = {
    "In Stock": "bg-green-100 text-green-700",
    "Low Stock": "bg-yellow-100 text-yellow-700",
    "Out of Stock": "bg-red-100 text-red-700",
  };
  const icons = {
    "In Stock": <Package size={12} className="text-green-600" />,
    "Low Stock": <AlertTriangle size={12} className="text-yellow-600" />,
    "Out of Stock": <Box size={12} className="text-red-600" />,
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
      {icons[status]} {status}
    </span>
  );
};

function Stock() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [brandFilter, setBrandFilter] = useState("All");
  const [warehouseFilter, setWarehouseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [viewItem, setViewItem] = useState(null);
  const [formData, setFormData] = useState({
    sku: "", barcode: "", name: "", category: "", brand: "", unit: "PCS", warehouse: "Main Warehouse",
    qty: 0, minQty: 0, maxQty: 0, costPrice: 0, sellPrice: 0, description: "", status: "In Stock"
  });

  const filteredStock = mockStock.filter(item => {
    const matchesSearch = (item.name || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sku || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.barcode || "").toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "All" || item.category === categoryFilter;
    const matchesBrand = brandFilter === "All" || item.brand === brandFilter;
    const matchesWarehouse = warehouseFilter === "All" || item.warehouse === warehouseFilter;
    const matchesStatus = !statusFilter || item.status === statusFilter;
    return matchesSearch && matchesCategory && matchesBrand && matchesWarehouse && matchesStatus;
  });

  const inStockCount = filteredStock.filter(i => i.status === "In Stock").length;
  const lowStockCount = filteredStock.filter(i => i.status === "Low Stock").length;
  const outOfStockCount = filteredStock.filter(i => i.status === "Out of Stock").length;
  const totalValue = filteredStock.reduce((sum, i) => sum + (i.qty * i.costPrice), 0);

  const handleOpenModal = (item = null) => {
    if (item) {
      setEditingItem(item);
      setFormData({ ...item });
    } else {
      setEditingItem(null);
      const newId = `SKU${String(mockStock.length + 1).padStart(3, '0')}`;
      setFormData({ sku: newId, barcode: "", name: "", category: "", brand: "", unit: "PCS", warehouse: "Main Warehouse", qty: 0, minQty: 0, maxQty: 0, costPrice: 0, sellPrice: 0, description: "", status: "In Stock" });
    }
    setShowModal(true);
  };

  const handleView = (item) => {
    setViewItem(item);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save stock:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this stock item?")) {
      console.log("Delete stock:", id);
    }
  };

  const handleAdjustStock = (item) => {
    const newQty = prompt(`Adjust stock for ${item.name} (Current: ${item.qty} ${item.unit}):`);
    if (newQty !== null && !isNaN(newQty)) {
      console.log("Adjust stock:", item.id, newQty);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Stock Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage product inventory and stock levels</p>
        </div>
        <div className="flex gap-2">
          <CommonButton label="Stock Adjustment" color="warning" icon={Package} onClick={() => alert("Stock Adjustment Feature")} />
          <CommonButton label="Add Product" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Package size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">In Stock</p>
              <h2 className="text-2xl font-bold text-slate-800">{inStockCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><AlertTriangle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Low Stock</p>
              <h2 className="text-2xl font-bold text-slate-800">{lowStockCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><Box size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Out of Stock</p>
              <h2 className="text-2xl font-bold text-slate-800">{outOfStockCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Tag size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Value</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalValue)}</h2>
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
                placeholder="Search products (name, SKU, barcode)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <SelectField
                label="Category"
                name="categoryFilter"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                options={categories}
                placeholder="All Categories"
              />
              <SelectField
                label="Brand"
                name="brandFilter"
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                options={brands}
                placeholder="All Brands"
              />
              <SelectField
                label="Warehouse"
                name="warehouseFilter"
                value={warehouseFilter}
                onChange={(e) => setWarehouseFilter(e.target.value)}
                options={warehouses}
                placeholder="All Warehouses"
              />
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={["", "In Stock", "Low Stock", "Out of Stock"]}
                placeholder="All Status"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Product</th>
                <th className="px-5 py-4">SKU / Barcode</th>
                <th className="px-5 py-4">Category / Brand</th>
                <th className="px-5 py-4">Warehouse</th>
                <th className="px-5 py-4">Stock</th>
                <th className="px-5 py-4">Min / Max</th>
                <th className="px-5 py-4">Cost / Sell</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStock.map(item => (
                <tr key={item.id} className={`border-t border-slate-100 hover:bg-slate-50 ${item.status === "Out of Stock" ? "bg-red-50" : item.status === "Low Stock" ? "bg-yellow-50" : ""}`}>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center">
                        <Package size={18} className="text-slate-500" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.description || "No description"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="font-mono text-sm text-slate-700">{item.sku}</p>
                    <p className="font-mono text-xs text-slate-500 flex items-center gap-1">
                      <Barcode size={10} /> {item.barcode}
                    </p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-slate-700">{item.category}</p>
                    <p className="text-xs text-slate-500">{item.brand}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1 text-slate-600">
                      <Warehouse size={14} />
                      <span>{item.warehouse}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`font-semibold ${item.qty <= item.minQty && item.qty > 0 ? "text-yellow-600" : item.qty === 0 ? "text-red-600" : "text-slate-800"}`}>
                        {item.qty} {item.unit}
                      </span>
                      <CommonButton
                        size="small"
                        color="outline"
                        icon={Package}
                        onClick={() => handleAdjustStock(item)}
                        className="h-7 px-2"
                      />
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    {item.minQty} / {item.maxQty} {item.unit}
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-slate-700 font-medium">{formatCurrency(item.costPrice)}</p>
                    <p className="text-xs text-green-600">{formatCurrency(item.sellPrice)}</p>
                  </td>
                  <td className="px-5 py-4">{getStatusBadge(item.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(item)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(item)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(item.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredStock.length} of {mockStock.length} products</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingItem ? "Edit Product" : "Add New Product"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="SKU" name="sku" value={formData.sku} onChange={(e) => setFormData({...formData, sku: e.target.value})} readOnly={!!editingItem} required />
            <InputField label="Barcode" name="barcode" value={formData.barcode} onChange={(e) => setFormData({...formData, barcode: e.target.value})} />
            <InputField label="Product Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <SelectField label="Category" name="category" value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} options={categories.filter(c => c !== "All")} required />
            <SelectField label="Brand" name="brand" value={formData.brand} onChange={(e) => setFormData({...formData, brand: e.target.value})} options={brands.filter(b => b !== "All")} required />
            <SelectField label="Unit" name="unit" value={formData.unit} onChange={(e) => setFormData({...formData, unit: e.target.value})} options={units} required />
            <SelectField label="Warehouse" name="warehouse" value={formData.warehouse} onChange={(e) => setFormData({...formData, warehouse: e.target.value})} options={warehouses.filter(w => w !== "All")} required />
            <InputField label="Quantity" name="qty" type="number" value={formData.qty} onChange={(e) => setFormData({...formData, qty: parseInt(e.target.value) || 0})} required min="0" />
            <InputField label="Min Quantity" name="minQty" type="number" value={formData.minQty} onChange={(e) => setFormData({...formData, minQty: parseInt(e.target.value) || 0})} required min="0" />
            <InputField label="Max Quantity" name="maxQty" type="number" value={formData.maxQty} onChange={(e) => setFormData({...formData, maxQty: parseInt(e.target.value) || 0})} required min="0" />
            <InputField label="Cost Price" name="costPrice" type="number" value={formData.costPrice} onChange={(e) => setFormData({...formData, costPrice: parseFloat(e.target.value) || 0})} required min="0" step="0.01" />
            <InputField label="Sell Price" name="sellPrice" type="number" value={formData.sellPrice} onChange={(e) => setFormData({...formData, sellPrice: parseFloat(e.target.value) || 0})} required min="0" step="0.01" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Product description..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingItem ? "Update Product" : "Add Product"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewItem && (
        <CommonModal
          isOpen={!!viewItem}
          onClose={() => setViewItem(null)}
          title="Product Details"
          size="lg"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">SKU</label><p className="font-medium">{viewItem.sku}</p></div>
              <div><label className="text-sm text-slate-500">Barcode</label><p className="font-mono text-sm">{viewItem.barcode}</p></div>
              <div><label className="text-sm text-slate-500">Product Name</label><p className="font-medium">{viewItem.name}</p></div>
              <div><label className="text-sm text-slate-500">Category</label><p>{viewItem.category}</p></div>
              <div><label className="text-sm text-slate-500">Brand</label><p>{viewItem.brand}</p></div>
              <div><label className="text-sm text-slate-500">Unit</label><p>{viewItem.unit}</p></div>
              <div><label className="text-sm text-slate-500">Warehouse</label><p>{viewItem.warehouse}</p></div>
              <div><label className="text-sm text-slate-500">Quantity</label><p className="font-semibold">{viewItem.qty} {viewItem.unit}</p></div>
              <div><label className="text-sm text-slate-500">Min / Max</label><p>{viewItem.minQty} / {viewItem.maxQty} {viewItem.unit}</p></div>
              <div><label className="text-sm text-slate-500">Cost Price</label><p>{formatCurrency(viewItem.costPrice)}</p></div>
              <div><label className="text-sm text-slate-500">Sell Price</label><p className="text-green-600 font-medium">{formatCurrency(viewItem.sellPrice)}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewItem.status)}</p></div>
            </div>
            <div>
              <label className="text-sm text-slate-500">Description</label>
              <p className="text-slate-700 mt-1">{viewItem.description || "No description"}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewItem(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewItem(null); handleOpenModal(viewItem); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Stock;