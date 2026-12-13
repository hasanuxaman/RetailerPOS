import { useState } from "react";
import { Search, Plus, Edit, Trash2, Shield, Check, X, Eye } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";

const permissions = [
  { group: "Dashboard", items: ["View Dashboard", "View Reports", "View Analytics"] },
  { group: "Sales", items: ["Create Sale", "View Sales", "Edit Sales", "Delete Sales", "Process Refund", "View POS"] },
  { group: "Products", items: ["View Products", "Create Product", "Edit Product", "Delete Product", "Manage Categories", "Manage Brands", "Manage Stock"] },
  { group: "Inventory", items: ["View Inventory", "Stock Adjustment", "Stock Transfer", "Low Stock Alerts", "Manage Warehouses"] },
  { group: "Customers", items: ["View Customers", "Create Customer", "Edit Customer", "Delete Customer", "Manage Groups", "Manage Loyalty"] },
  { group: "Suppliers", items: ["View Suppliers", "Create Supplier", "Edit Supplier", "Delete Supplier", "Manage Purchase Orders"] },
  { group: "Purchases", items: ["View Purchases", "Create Purchase", "Edit Purchase", "Delete Purchase", "Process Payment", "Manage Returns"] },
  { group: "Finance", items: ["View Accounts", "Create Journal", "Edit Journal", "View Reports", "Manage Bank", "Manage Tax"] },
  { group: "Users", items: ["View Users", "Create User", "Edit User", "Delete User", "Manage Roles", "View Audit Log"] },
  { group: "Settings", items: ["View Settings", "Edit Settings", "Manage Backup", "System Configuration"] },
];

const mockRoles = [
  { id: 1, name: "Administrator", description: "Full system access", permissions: ["all"], userCount: 2 },
  { id: 2, name: "Store Manager", description: "Manage store operations", permissions: ["View Dashboard", "View Reports", "Create Sale", "View Sales", "Edit Sales", "View Products", "Edit Product", "Manage Stock", "View Inventory", "View Customers", "Create Customer", "Edit Customer", "View Suppliers", "Create Purchase", "View Purchases", "View Users"], userCount: 5 },
  { id: 3, name: "Cashier", description: "Process sales transactions", permissions: ["View Dashboard", "Create Sale", "View Sales", "View Products", "View Customers", "Create Customer"], userCount: 12 },
  { id: 4, name: "Sales Representative", description: "Handle customer sales", permissions: ["View Dashboard", "Create Sale", "View Sales", "View Products", "View Customers", "Create Customer", "Edit Customer"], userCount: 8 },
  { id: 5, name: "Inventory Clerk", description: "Manage stock and inventory", permissions: ["View Dashboard", "View Products", "Edit Product", "Manage Stock", "View Inventory", "Stock Adjustment", "Stock Transfer", "Low Stock Alerts", "Manage Warehouses", "View Suppliers"], userCount: 4 },
  { id: 6, name: "Accountant", description: "Manage financial records", permissions: ["View Dashboard", "View Reports", "View Products", "View Inventory", "View Customers", "View Suppliers", "View Purchases", "View Accounts", "Create Journal", "Edit Journal", "View Reports", "Manage Bank", "Manage Tax"], userCount: 3 },
];

function Roles() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState(null);
  const [formData, setFormData] = useState({ name: "", description: "", permissions: [] });
  const [expandedGroups, setExpandedGroups] = useState({});

  const filteredRoles = mockRoles.filter(role =>
    role.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    role.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (role = null) => {
    if (role) {
      setEditingRole(role);
      setFormData({ name: role.name, description: role.description, permissions: role.permissions });
    } else {
      setEditingRole(null);
      setFormData({ name: "", description: "", permissions: [] });
    }
    setShowModal(true);
  };

  const handlePermissionChange = (permission) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }));
  };

  const handleGroupToggle = (groupName) => {
    setExpandedGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save role:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this role?")) {
      console.log("Delete role:", id);
    }
  };

  const getAllPermissions = () => permissions.flatMap(g => g.items);

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Role Management</h1>
          <p className="text-sm text-slate-500 mt-1">Define roles and assign permissions</p>
        </div>
        <CommonButton label="Add New Role" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search roles..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Description</th>
                <th className="px-5 py-4">Permissions</th>
                <th className="px-5 py-4">Users</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredRoles.map(role => (
                <tr key={role.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                        <Shield size={18} className="text-purple-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{role.name}</p>
                        <p className="text-xs text-slate-500">ID: {role.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600 max-w-xs truncate">{role.description}</td>
                  <td className="px-5 py-4">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
                      {role.permissions.includes("all") ? "All Permissions" : `${role.permissions.length} permissions`}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{role.userCount} users</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View Permissions">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(role)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(role.id)} title="Delete">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingRole ? "Edit Role" : "Create New Role"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Role Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Description" name="description" value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Permissions</label>
            <div className="space-y-4 max-h-96 overflow-y-auto p-4 border border-slate-200 rounded-lg bg-slate-50">
              {permissions.map((group, groupIndex) => {
                const isExpanded = expandedGroups[group.group] ?? true;
                const groupPermissions = group.items;
                const allSelected = groupPermissions.every(p => formData.permissions.includes(p));
                const someSelected = groupPermissions.some(p => formData.permissions.includes(p));

                return (
                  <div key={group.group} className="bg-white rounded-lg border border-slate-200">
                    <button
                      type="button"
                      onClick={() => handleGroupToggle(group.group)}
                      className="w-full px-4 py-3 flex items-center justify-between bg-slate-50 border-b border-slate-200 rounded-t-lg hover:bg-slate-100 transition"
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={allSelected}
                          onChange={() => {
                            if (allSelected) {
                              setFormData(prev => ({
                                ...prev,
                                permissions: prev.permissions.filter(p => !groupPermissions.includes(p))
                              }));
                            } else {
                              setFormData(prev => ({
                                ...prev,
                                permissions: [...new Set([...prev.permissions, ...groupPermissions])]
                              }));
                            }
                          }}
                          className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                          indeterminate={someSelected && !allSelected}
                        />
                        <span className="font-medium text-slate-800">{group.group}</span>
                        <span className="text-xs text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
                          {formData.permissions.filter(p => groupPermissions.includes(p)).length} / {groupPermissions.length}
                        </span>
                      </div>
                      <span className={`transition-transform ${isExpanded ? "rotate-180" : ""}`}>▼</span>
                    </button>

                    {isExpanded && (
                      <div className="p-4 space-y-2">
                        {groupPermissions.map(permission => (
                          <label key={permission} className="flex items-center gap-3 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.permissions.includes(permission)}
                              onChange={() => handlePermissionChange(permission)}
                              className="w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                            />
                            <span className="text-sm text-slate-700">{permission}</span>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingRole ? "Update Role" : "Create Role"} color="primary" />
          </div>
        </form>
      </CommonModal>
    </div>
  );
}

export default Roles;