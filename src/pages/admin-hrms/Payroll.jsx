import { useState } from "react";
import { Search, Plus, Edit, Trash2, DollarSign, Calendar, FileText, Eye, Download,CheckCircle, Clock,AlertCircle, Filter, ChevronDown, ChevronRight } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const months = [
  { value: "2026-01", label: "January 2026" },
  { value: "2026-02", label: "February 2026" },
  { value: "2026-03", label: "March 2026" },
  { value: "2026-04", label: "April 2026" },
  { value: "2026-05", label: "May 2026" },
  { value: "2026-06", label: "June 2026" },
  { value: "2026-07", label: "July 2026" },
  { value: "2026-08", label: "August 2026" },
  { value: "2026-09", label: "September 2026" },
  { value: "2026-10", label: "October 2026" },
  { value: "2026-11", label: "November 2026" },
  { value: "2026-12", label: "December 2026" },
];

const departments = ["All", "Administration", "Sales", "Inventory", "Finance", "HR", "IT", "Management"];
const statuses = ["Paid", "Pending", "Processing", "Hold"];
const payGrades = ["Grade A", "Grade B", "Grade C", "Grade D", "Grade E"];

const mockPayroll = [
  { id: 1, employeeId: "EMP001", name: "Ahmed Hassan", department: "Management", designation: "CEO", month: "2026-12", basicSalary: 100000, allowances: 35000, deductions: 15000, netSalary: 120000, status: "Paid", payDate: "2026-12-05", payGrade: "Grade A" },
  { id: 2, employeeId: "EMP002", name: "Fatima Rahman", department: "Sales", designation: "Manager", month: "2026-12", basicSalary: 50000, allowances: 20000, deductions: 5000, netSalary: 65000, status: "Paid", payDate: "2026-12-05", payGrade: "Grade B" },
  { id: 3, employeeId: "EMP003", name: "Mohammad Ali", department: "Sales", designation: "Senior Executive", month: "2026-12", basicSalary: 30000, allowances: 10000, deductions: 3000, netSalary: 37000, status: "Paid", payDate: "2026-12-05", payGrade: "Grade C" },
  { id: 4, employeeId: "EMP004", name: "Ayesha Begum", department: "Inventory", designation: "Executive", month: "2026-12", basicSalary: 25000, allowances: 8000, deductions: 2000, netSalary: 31000, status: "Paid", payDate: "2026-12-05", payGrade: "Grade C" },
  { id: 5, employeeId: "EMP005", name: "Rashid Khan", department: "Finance", designation: "Manager", month: "2026-12", basicSalary: 50000, allowances: 18000, deductions: 4000, netSalary: 64000, status: "Paid", payDate: "2026-12-05", payGrade: "Grade B" },
  { id: 6, employeeId: "EMP006", name: "Karim Uddin", department: "IT", designation: "Senior Executive", month: "2026-12", basicSalary: 35000, allowances: 12000, deductions: 2500, netSalary: 44500, status: "Paid", payDate: "2026-12-05", payGrade: "Grade C" },
  { id: 7, employeeId: "EMP007", name: "Nasreen Akter", department: "HR", designation: "Assistant Manager", month: "2026-12", basicSalary: 35000, allowances: 10000, deductions: 3000, netSalary: 42000, status: "Pending", payDate: "--", payGrade: "Grade B" },
  { id: 8, employeeId: "EMP008", name: "Sabbir Hossain", department: "Sales", designation: "Executive", month: "2026-12", basicSalary: 20000, allowances: 5000, deductions: 1500, netSalary: 23500, status: "Processing", payDate: "--", payGrade: "Grade D" },
];

const currentMonth = new Date().toISOString().slice(0, 7);

function Payroll() {
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [viewRecord, setViewRecord] = useState(null);
  const [formData, setFormData] = useState({
    employeeId: "", name: "", month: currentMonth, basicSalary: "", allowances: "", deductions: "", status: "Pending", payDate: "", payGrade: "Grade C"
  });

  const filteredPayroll = mockPayroll.filter(record => {
    const matchesMonth = record.month === selectedMonth;
    const matchesDept = departmentFilter === "All" || record.department === departmentFilter;
    const matchesStatus = !statusFilter || record.status === statusFilter;
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesMonth && matchesDept && matchesStatus && matchesSearch;
  });

  const totalBasic = filteredPayroll.reduce((sum, r) => sum + r.basicSalary, 0);
  const totalAllowances = filteredPayroll.reduce((sum, r) => sum + r.allowances, 0);
  const totalDeductions = filteredPayroll.reduce((sum, r) => sum + r.deductions, 0);
  const totalNet = filteredPayroll.reduce((sum, r) => sum + r.netSalary, 0);
  const paidCount = filteredPayroll.filter(r => r.status === "Paid").length;
  const pendingCount = filteredPayroll.filter(r => r.status === "Pending").length;

  const getStatusBadge = (status) => {
    const styles = {
      Paid: "bg-green-100 text-green-700",
      Pending: "bg-yellow-100 text-yellow-700",
      Processing: "bg-blue-100 text-blue-700",
      Hold: "bg-red-100 text-red-700"
    };
    const icons = {
      Paid: <CheckCircle size={12} className="text-green-600" />,
      Pending: <Clock size={12} className="text-yellow-600" />,
      Processing: <FileText size={12} className="text-blue-600" />,
      Hold: <AlertCircle size={12} className="text-red-600" />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
        {icons[status]} {status}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', minimumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingRecord(record);
      setFormData({ employeeId: record.employeeId, name: record.name, month: record.month, basicSalary: record.basicSalary, allowances: record.allowances, deductions: record.deductions, status: record.status, payDate: record.payDate, payGrade: record.payGrade });
    } else {
      setEditingRecord(null);
      setFormData({ employeeId: "", name: "", month: selectedMonth, basicSalary: "", allowances: "", deductions: "", status: "Pending", payDate: "", payGrade: "Grade C" });
    }
    setShowModal(true);
  };

  const handleView = (record) => {
    setViewRecord(record);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const netSalary = parseFloat(formData.basicSalary) + parseFloat(formData.allowances) - parseFloat(formData.deductions);
    console.log("Save payroll:", { ...formData, netSalary });
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this payroll record?")) {
      console.log("Delete payroll:", id);
    }
  };

  const handleProcessPayroll = () => {
    if (window.confirm(`Process payroll for ${months.find(m => m.value === selectedMonth)?.label}? This will generate payslips for all employees.`)) {
      console.log("Process payroll for:", selectedMonth);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Payroll Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage employee salaries and payroll processing</p>
        </div>
        <div className="flex gap-2">
          <CommonButton label="Add Record" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
          <CommonButton label="Process Payroll" color="success" icon={FileText} onClick={handleProcessPayroll} />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><DollarSign size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Basic</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalBasic)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><Plus size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Allowances</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAllowances)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><Trash2 size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Deductions</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalDeductions)}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><FileText size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Net Payable</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalNet)}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Paid</p>
              <h2 className="text-2xl font-bold text-slate-800">{paidCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Pending</p>
              <h2 className="text-2xl font-bold text-slate-800">{pendingCount}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-slate-700">Month:</label>
              <SelectField
                label="Month"
                name="selectedMonth"
                value={selectedMonth}
                onChange={(e) => setSelectedMonth(e.target.value)}
                options={months.map(m => m.value)}
                placeholder="Select Month"
              />
            </div>
            <div className="flex gap-2">
              <SelectField
                label="Department"
                name="departmentFilter"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
                options={departments}
                placeholder="All Departments"
              />
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={["", ...statuses]}
                placeholder="All Status"
              />
            </div>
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
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Employee</th>
                <th className="px-5 py-4">Department</th>
                <th className="px-5 py-4">Basic Salary</th>
                <th className="px-5 py-4">Allowances</th>
                <th className="px-5 py-4">Deductions</th>
                <th className="px-5 py-4">Net Salary</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Pay Date</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayroll.map(record => (
                <tr key={record.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 text-sm font-medium">
                        {record.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{record.name}</p>
                        <p className="text-xs text-slate-500">{record.employeeId} • {record.designation}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{record.department}</td>
                  <td className="px-5 py-4 font-mono text-slate-700">{formatCurrency(record.basicSalary)}</td>
                  <td className="px-5 py-4 font-mono text-green-700">{formatCurrency(record.allowances)}</td>
                  <td className="px-5 py-4 font-mono text-red-700">{formatCurrency(record.deductions)}</td>
                  <td className="px-5 py-4 font-bold text-slate-800">{formatCurrency(record.netSalary)}</td>
                  <td className="px-5 py-4">{getStatusBadge(record.status)}</td>
                  <td className="px-5 py-4 text-slate-600">{record.payDate}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" onClick={() => handleView(record)} title="View Payslip">
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(record)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(record.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredPayroll.length} records for {months.find(m => m.value === selectedMonth)?.label}</p>
          <div className="flex gap-2">
            <CommonButton label="Export" color="outline" size="small" icon={Download} />
            <CommonButton label="Generate Payslips" color="outline" size="small" icon={FileText} />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingRecord ? "Edit Payroll Record" : "Add Payroll Record"}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Employee ID" name="employeeId" value={formData.employeeId} onChange={(e) => setFormData({...formData, employeeId: e.target.value})} required />
            <InputField label="Employee Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <SelectField label="Month" name="month" value={formData.month} onChange={(e) => setFormData({...formData, month: e.target.value})} options={months.map(m => m.value)} required />
            <SelectField label="Pay Grade" name="payGrade" value={formData.payGrade} onChange={(e) => setFormData({...formData, payGrade: e.target.value})} options={payGrades} required />
            <InputField label="Basic Salary" name="basicSalary" type="number" value={formData.basicSalary} onChange={(e) => setFormData({...formData, basicSalary: e.target.value})} required placeholder="0" />
            <InputField label="Allowances" name="allowances" type="number" value={formData.allowances} onChange={(e) => setFormData({...formData, allowances: e.target.value})} placeholder="0" />
            <InputField label="Deductions" name="deductions" type="number" value={formData.deductions} onChange={(e) => setFormData({...formData, deductions: e.target.value})} placeholder="0" />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={statuses} required />
            <InputField label="Pay Date" name="payDate" type="date" value={formData.payDate} onChange={(e) => setFormData({...formData, payDate: e.target.value})} />
          </div>
          <div className="bg-slate-50 rounded-lg p-4">
            <div className="flex justify-between items-center">
              <span className="font-medium text-slate-700">Calculated Net Salary</span>
              <span className="text-2xl font-bold text-purple-600">
                {formatCurrency((parseFloat(formData.basicSalary) || 0) + (parseFloat(formData.allowances) || 0) - (parseFloat(formData.deductions) || 0))}
              </span>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingRecord ? "Update Record" : "Save Record"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewRecord && (
        <CommonModal
          isOpen={true}
          onClose={() => setViewRecord(null)}
          title="Payslip Preview"
          size="lg"
        >
          <div className="space-y-4">
            <div className="text-center border-b border-slate-200 pb-4">
              <h2 className="text-xl font-bold text-slate-800">RETAILER POS - PAYSLIP</h2>
              <p className="text-sm text-slate-500">Month: {months.find(m => m.value === viewRecord.month)?.label}</p>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div><span className="text-slate-500">Employee ID:</span> <span className="font-medium ml-2">{viewRecord.employeeId}</span></div>
              <div><span className="text-slate-500">Name:</span> <span className="font-medium ml-2">{viewRecord.name}</span></div>
              <div><span className="text-slate-500">Department:</span> <span className="font-medium ml-2">{viewRecord.department}</span></div>
              <div><span className="text-slate-500">Designation:</span> <span className="font-medium ml-2">{viewRecord.designation}</span></div>
              <div><span className="text-slate-500">Pay Grade:</span> <span className="font-medium ml-2">{viewRecord.payGrade}</span></div>
              <div><span className="text-slate-500">Pay Date:</span> <span className="font-medium ml-2">{viewRecord.payDate}</span></div>
            </div>
            <div className="border-t border-slate-200 pt-4">
              <h3 className="font-semibold text-slate-800 mb-3">Earnings & Deductions</h3>
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-slate-500">Basic Salary</p>
                  <p className="font-bold text-green-700">{formatCurrency(viewRecord.basicSalary)}</p>
                </div>
                <div className="bg-green-50 p-3 rounded-lg">
                  <p className="text-slate-500">Allowances</p>
                  <p className="font-bold text-green-700">{formatCurrency(viewRecord.allowances)}</p>
                </div>
                <div className="bg-red-50 p-3 rounded-lg">
                  <p className="text-slate-500">Deductions</p>
                  <p className="font-bold text-red-700">{formatCurrency(viewRecord.deductions)}</p>
                </div>
              </div>
            </div>
            <div className="border-t border-slate-200 pt-4 text-right">
              <div className="text-2xl font-bold text-purple-600">
                Net Payable: {formatCurrency(viewRecord.netSalary)}
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewRecord(null)} />
              <CommonButton label="Print Payslip" color="primary" icon={FileText} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Payroll;