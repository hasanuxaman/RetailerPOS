import { useState } from "react";
import { Search, Plus, Edit, Trash2, Calendar, Clock, CheckCircle, XCircle, AlertCircle, Eye, Filter, Download, ChevronDown, ChevronRight } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const statuses = ["Present", "Absent", "Late", "Half Day", "On Leave", "Holiday"];
const departments = ["All", "Administration", "Sales", "Inventory", "Finance", "HR", "IT", "Management"];

const mockAttendance = [
  { id: 1, employeeId: "EMP001", name: "Ahmed Hassan", department: "Management", date: "2026-12-14", checkIn: "08:55", checkOut: "17:30", status: "Present", hours: "8.5" },
  { id: 2, employeeId: "EMP002", name: "Fatima Rahman", department: "Sales", date: "2026-12-14", checkIn: "09:05", checkOut: "17:35", status: "Late", hours: "8.5" },
  { id: 3, employeeId: "EMP003", name: "Mohammad Ali", department: "Sales", date: "2026-12-14", checkIn: "08:58", checkOut: "17:25", status: "Present", hours: "8.5" },
  { id: 4, employeeId: "EMP004", name: "Ayesha Begum", department: "Inventory", date: "2026-12-14", checkIn: "09:00", checkOut: "13:00", status: "Half Day", hours: "4.0" },
  { id: 5, employeeId: "EMP005", name: "Rashid Khan", department: "Finance", date: "2026-12-14", checkIn: "08:50", checkOut: "17:40", status: "Present", hours: "8.8" },
  { id: 6, employeeId: "EMP006", name: "Karim Uddin", department: "IT", date: "2026-12-14", checkIn: "--", checkOut: "--", status: "Absent", hours: "0.0" },
  { id: 7, employeeId: "EMP007", name: "Nasreen Akter", department: "HR", date: "2026-12-14", checkIn: "09:00", checkOut: "17:30", status: "Present", hours: "8.5" },
  { id: 8, employeeId: "EMP008", name: "Sabbir Hossain", department: "Sales", date: "2026-12-14", checkIn: "--", checkOut: "--", status: "On Leave", hours: "0.0" },
];

const today = new Date().toISOString().split('T')[0];

function Attendance() {
  const [selectedDate, setSelectedDate] = useState(today);
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({
    employeeId: "", name: "", date: today, checkIn: "09:00", checkOut: "17:30", status: "Present", notes: ""
  });

  const filteredAttendance = mockAttendance.filter(record => {
    const matchesDate = record.date === selectedDate;
    const matchesDept = departmentFilter === "All" || record.department === departmentFilter;
    const matchesStatus = !statusFilter || record.status === statusFilter;
    const matchesSearch = record.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.employeeId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesDate && matchesDept && matchesStatus && matchesSearch;
  });

  const presentCount = filteredAttendance.filter(r => r.status === "Present").length;
  const lateCount = filteredAttendance.filter(r => r.status === "Late").length;
  const absentCount = filteredAttendance.filter(r => r.status === "Absent").length;
  const onLeaveCount = filteredAttendance.filter(r => r.status === "On Leave").length;

  const getStatusBadge = (status) => {
    const styles = {
      Present: "bg-green-100 text-green-700",
      Late: "bg-yellow-100 text-yellow-700",
      Absent: "bg-red-100 text-red-700",
      "Half Day": "bg-blue-100 text-blue-700",
      "On Leave": "bg-purple-100 text-purple-700",
      Holiday: "bg-gray-100 text-gray-700"
    };
    const icons = {
      Present: <CheckCircle size={12} className="text-green-600" />,
      Late: <Clock size={12} className="text-yellow-600" />,
      Absent: <XCircle size={12} className="text-red-600" />,
      "Half Day": <Clock size={12} className="text-blue-600" />,
      "On Leave": <AlertCircle size={12} className="text-purple-600" />,
      Holiday: <Calendar size={12} className="text-gray-600" />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${styles[status] || "bg-gray-100 text-gray-700"}`}>
        {icons[status]} {status}
      </span>
    );
  };

  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingRecord(record);
      setFormData({ employeeId: record.employeeId, name: record.name, date: record.date, checkIn: record.checkIn, checkOut: record.checkOut, status: record.status, notes: "" });
    } else {
      setEditingRecord(null);
      setFormData({ employeeId: "", name: "", date: selectedDate, checkIn: "09:00", checkOut: "17:30", status: "Present", notes: "" });
    }
    setShowModal(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save attendance:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this attendance record?")) {
      console.log("Delete attendance:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Attendance Management</h1>
          <p className="text-sm text-slate-500 mt-1">Track employee attendance and working hours</p>
        </div>
        <CommonButton label="Add Record" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Present</p>
              <h2 className="text-2xl font-bold text-slate-800">{presentCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><Clock size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Late</p>
              <h2 className="text-2xl font-bold text-slate-800">{lateCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-red-100 text-red-600"><XCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Absent</p>
              <h2 className="text-2xl font-bold text-slate-800">{absentCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-100 text-purple-600"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">On Leave</p>
              <h2 className="text-2xl font-bold text-slate-800">{onLeaveCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Calendar size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredAttendance.length}</h2>
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-5 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex items-center gap-4">
              <label className="text-sm font-medium text-slate-700">Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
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
                <th className="px-5 py-4">Check In</th>
                <th className="px-5 py-4">Check Out</th>
                <th className="px-5 py-4">Hours</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredAttendance.map(record => (
                <tr key={record.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-sm font-medium">
                        {record.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{record.name}</p>
                        <p className="text-xs text-slate-500">{record.employeeId}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{record.department}</td>
                  <td className="px-5 py-4 font-mono text-slate-700">{record.checkIn}</td>
                  <td className="px-5 py-4 font-mono text-slate-700">{record.checkOut}</td>
                  <td className="px-5 py-4 font-semibold text-slate-800">{record.hours}h</td>
                  <td className="px-5 py-4">{getStatusBadge(record.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View">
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
          <p className="text-sm text-slate-500">Showing {filteredAttendance.length} records for {selectedDate}</p>
          <div className="flex gap-2">
            <CommonButton label="Export" color="outline" size="small" icon={Download} />
            <CommonButton label="Bulk Edit" color="outline" size="small" icon={Edit} />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingRecord ? "Edit Attendance" : "Add Attendance Record"}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField label="Employee ID" name="employeeId" value={formData.employeeId} onChange={(e) => setFormData({...formData, employeeId: e.target.value})} required />
            <InputField label="Employee Name" name="name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
            <InputField label="Date" name="date" type="date" value={formData.date} onChange={(e) => setFormData({...formData, date: e.target.value})} required />
            <SelectField label="Status" name="status" value={formData.status} onChange={(e) => setFormData({...formData, status: e.target.value})} options={statuses} required />
            <InputField label="Check In" name="checkIn" type="time" value={formData.checkIn} onChange={(e) => setFormData({...formData, checkIn: e.target.value})} />
            <InputField label="Check Out" name="checkOut" type="time" value={formData.checkOut} onChange={(e) => setFormData({...formData, checkOut: e.target.value})} />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Notes</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Additional notes..."
            />
          </div>
          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton type="button" label="Cancel" color="outline" onClick={() => setShowModal(false)} />
            <CommonButton type="submit" label={editingRecord ? "Update Record" : "Save Record"} color="primary" />
          </div>
        </form>
      </CommonModal>
    </div>
  );
}

export default Attendance;