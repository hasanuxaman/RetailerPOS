import { useState } from "react";
import { Search, Plus, Edit, Trash2, User, Mail, Phone, Calendar, DollarSign, Building2, Award, Eye, Filter, ChevronDown } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const departments = ["Administration", "Sales", "Inventory", "Finance", "HR", "IT", "Management"];
const designations = ["CEO", "CTO", "Manager", "Assistant Manager", "Senior Executive", "Executive", "Junior Executive", "Trainee"];
const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"];
const bloodGroups = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

const mockEmployees = [
  { id: "EMP001", name: "Ahmed Hassan", email: "ahmed@retailerpos.com", phone: "+8801712345678", department: "Management", designation: "CEO", employmentType: "Full-time", joiningDate: "2020-01-15", salary: "৳ 150,000", bloodGroup: "A+", status: "Active" },
  { id: "EMP002", name: "Fatima Rahman", email: "fatima@retailerpos.com", phone: "+8801712345679", department: "Sales", designation: "Manager", employmentType: "Full-time", joiningDate: "2021-03-20", salary: "৳ 80,000", bloodGroup: "B+", status: "Active" },
  { id: "EMP003", name: "Mohammad Ali", email: "mohammad@retailerpos.com", phone: "+8801712345680", department: "Sales", designation: "Senior Executive", employmentType: "Full-time", joiningDate: "2022-06-10", salary: "৳ 45,000", bloodGroup: "O+", status: "Active" },
  { id: "EMP004", name: "Ayesha Begum", email: "ayesha@retailerpos.com", phone: "+8801712345681", department: "Inventory", designation: "Executive", employmentType: "Full-time", joiningDate: "2022-11-05", salary: "৳ 35,000", bloodGroup: "A-", status: "On Leave" },
  { id: "EMP005", name: "Rashid Khan", email: "rashid@retailerpos.com", phone: "+8801712345682", department: "Finance", designation: "Manager", employmentType: "Full-time", joiningDate: "2021-09-12", salary: "৳ 75,000", bloodGroup: "AB+", status: "Active" },
  { id: "EMP006", name: "Karim Uddin", email: "karim@retailerpos.com", phone: "+8801712345683", department: "IT", designation: "Senior Executive", employmentType: "Contract", joiningDate: "2023-02-28", salary: "৳ 55,000", bloodGroup: "B-", status: "Active" },
  { id: "EMP007", name: "Nasreen Akter", email: "nasreen@retailerpos.com", phone: "+8801712345684", department: "HR", designation: "Assistant Manager", employmentType: "Full-time", joiningDate: "2022-04-18", salary: "৳ 50,000", bloodGroup: "O-", status: "Active" },
  { id: "EMP008", name: "Sabbir Hossain", email: "sabbir@retailerpos.com", phone: "+8801712345685", department: "Sales", designation: "Executive", employmentType: "Part-time", joiningDate: "2023-07-01", salary: "৳ 25,000", bloodGroup: "A+", status: "Inactive" },
];

function Employees() {
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [formData, setFormData] = useState({
    employeeId: "", name: "", email: "", phone: "", department: "", designation: "",
    employmentType: "Full-time", joiningDate: "", salary: "", bloodGroup: "", address: "", emergencyContact: "", status: "Active"
  });

  const filteredEmployees = mockEmployees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = !departmentFilter || emp.department === departmentFilter;
    const matchesStatus = !statusFilter || emp.status === statusFilter;
    return matchesSearch && matchesDept && matchesStatus;
  });

  const handleOpenModal = (emp = null) => {
    if (emp) {
      setEditingEmployee(emp);
      setFormData({ ...emp });
    } else {
      setEditingEmployee(null);
      const newId = `EMP${String(mockEmployees.length + 1).padStart(3, '0')}`;
      setFormData({ employeeId: newId, name: "", email: "", phone: "", department: "", designation: "", employmentType: "Full-time", joiningDate: "", salary: "", bloodGroup: "", address: "", emergencyContact: "", status: "Active" });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save employee:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      console.log("Delete employee:", id);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      "On Leave": "bg-yellow-100 text-yellow-700",
      Inactive: "bg-red-100 text-red-700",
      Terminated: "bg-gray-100 text-gray-700"
    };
    return <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"}`}>{status}</span>;
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Employee Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage employee records and information</p>
        </div>
        <CommonButton label="Add Employee" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex gap-2">
              <SelectField
                label="Department"
                name="departmentFilter"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                options={["", ...departments]}
                placeholder="All Departments"
              />
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={["", "Active", "On Leave", "Inactive", "Terminated"]}
                placeholder="All Status"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">Department / Designation</th>
                <th className="px-5 py-4">Joining Date</th>
                <th className="px-5 py-4">Salary</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map(emp => (
                <tr key={emp.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                        <User size={18} className="text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{emp.name}</p>
                        <p className="text-xs text-slate-500">{emp.employeeId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-slate-700">{emp.email}</p>
                    <p className="text-xs text-slate-500">{emp.phone}</p>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-slate-700 font-medium">{emp.department}</p>
                    <p className="text-xs text-slate-500">{emp.designation} • {emp.employmentType}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{emp.joiningDate}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{emp.salary}</td>
                  <td className="px-5 py-4">{getStatusBadge(emp.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(emp)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(emp.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredEmployees.length} of {mockEmployees.length} employees</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingEmployee ? "Edit Employee" : "Add New Employee"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Employee ID" name="employeeId" value={formData.employeeId} onChange={(e) => setFormData({...formData, employeeId: e.target.value})} readOnly={!!editingEmployee} required />
            <InputField label="Full Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Email" name="email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
            <InputField label="Phone" name="phone" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} required />
            <SelectField label="Department" name="department" value={formData.department} onChange={(e) => setFormData({...formData, department: e.target.value})} options={departments} required />
            <SelectField label="Designation" name="designation" value={formData.designation} onChange={(e) => setFormData({...formData, designation: e.target.value})} options={designations} required />
            <SelectField label="Employment Type" name="employmentType" value={formData.employmentType} onChange={(e) => setFormData({...formData, employmentType: e.target.value})} options={employmentTypes} required />
            <InputField label="Joining Date" name="joiningDate" type="date" value={formData.joiningDate} onChange={(e) => setFormData({...formData, joiningDate: e.target.value})} required />
            <InputField label="Salary" name="salary" value={formData.salary} onChange={(e) => setFormData({...formData, salary: e.target.value})} required />
            <SelectField label="Blood Group" name="bloodGroup" value={formData.bloodGroup} onChange={(e) => setFormData({...formData, bloodGroup: e.target.value})} options={bloodGroups} />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={["Active", "On Leave", "Inactive", "Terminated"]} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Enter full address"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Emergency Contact</label>
            <input
              type="text"
              name="emergencyContact"
              value={formData.emergencyContact}
              onChange={(e) => setFormData({...formData, emergencyContact: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Name, relationship, phone number"
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingEmployee ? "Update Employee" : "Add Employee"} color="primary" />
          </div>
        </form>
      </CommonModal>
    </div>
  );
}

export default Employees;