import { useState } from "react";
import { Search, Plus, Edit, Trash2, Shield, User, Eye, Mail, Phone, Key } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockUsers = [
  { id: 1, name: "Ahmed Hassan", email: "ahmed@retailerpos.com", phone: "+8801712345678", role: "Admin", status: "Active", lastLogin: "2026-12-14 10:30" },
  { id: 2, name: "Fatima Rahman", email: "fatima@retailerpos.com", phone: "+8801712345679", role: "Manager", status: "Active", lastLogin: "2026-12-14 09:15" },
  { id: 3, name: "Mohammad Ali", email: "mohammad@retailerpos.com", phone: "+8801712345680", role: "Cashier", status: "Active", lastLogin: "2026-12-14 08:45" },
  { id: 4, name: "Ayesha Begum", email: "ayesha@retailerpos.com", phone: "+8801712345681", role: "Sales Rep", status: "Inactive", lastLogin: "2026-12-10 16:20" },
  { id: 5, name: "Rashid Khan", email: "rashid@retailerpos.com", phone: "+8801712345682", role: "Inventory", status: "Active", lastLogin: "2026-12-14 07:30" },
];

const roles = ["Admin", "Manager", "Cashier", "Sales Rep", "Inventory", "Accountant", "Viewer"];

function Users() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", role: "Cashier", password: "", confirmPassword: "", status: "Active"
  });

  const filteredUsers = mockUsers.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user);
      setFormData({ name: user.name, email: user.email, phone: user.phone, role: user.role, password: "", confirmPassword: "", status: user.status });
    } else {
      setEditingUser(null);
      setFormData({ name: "", email: "", phone: "", role: "Cashier", password: "", confirmPassword: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save user:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      console.log("Delete user:", id);
    }
  };

  const getStatusBadge = (status) => (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${status === "Active" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
      {status}
    </span>
  );

  const getRoleBadge = (role) => (
    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700">
      {role}
    </span>
  );

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">User Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage system users and access permissions</p>
        </div>
        <CommonButton label="Add New User" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search users..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">User</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Role</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Last Login</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map(user => (
                <tr key={user.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                        <User size={18} className="text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{user.name}</p>
                        <p className="text-xs text-slate-500">ID: {user.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-slate-700">{user.email}</p>
                    <p className="text-xs text-slate-500">{user.phone}</p>
                  </td>
                  <td className="px-5 py-4">{getRoleBadge(user.role)}</td>
                  <td className="px-5 py-4">{getStatusBadge(user.status)}</td>
                  <td className="px-5 py-4 text-slate-500">{user.lastLogin}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(user)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(user.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredUsers.length} of {mockUsers.length} users</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingUser ? "Edit User" : "Add New User"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Full Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
            <SelectField label="Role" name="role" value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})} options={roles} required />
            <InputField label="Password" name="password" type="password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required={!editingUser} />
            <InputField label="Confirm Password" name="confirmPassword" type="password" value={formData.confirmPassword} onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} required={!editingUser} />
          </div>
          <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={["Active", "Inactive"]} required />
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingUser ? "Update User" : "Create User"} color="primary" />
          </div>
        </form>
      </CommonModal>
    </div>
  );
}

export default Users;