import { useState } from "react";
import { Search, Plus, Edit, Trash2, Eye, User, Mail, Phone, MapPin, CheckCircle, XCircle, AlertCircle, FileText, Building2 } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockVendors = [
  { id: 1, vendorCode: "VND-001", name: "Tech Solutions Ltd.", contactPerson: "Rahim Ahmed", email: "rahim@techsolutions.com", phone: "+880 1712-345678", address: "123 Tech Park, Gulshan, Dhaka", city: "Dhaka", country: "Bangladesh", taxNumber: "1234567890", paymentTerms: "Net 30", status: "Active", totalOrders: 45, totalAmount: 2500000, currency: "BDT", notes: "Primary IT equipment supplier" },
  { id: 2, vendorCode: "VND-002", name: "Global Stationery Co.", contactPerson: "Karim Hassan", email: "karim@globalstationery.com", phone: "+880 1812-456789", address: "456 Stationery Lane, Banani, Dhaka", city: "Dhaka", country: "Bangladesh", taxNumber: "2345678901", paymentTerms: "Net 15", status: "Active", totalOrders: 32, totalAmount: 850000, currency: "BDT", notes: "Office supplies vendor" },
  { id: 3, vendorCode: "VND-003", name: "Fresh Foods Distribution", contactPerson: "Salam Uddin", email: "salam@freshfoods.com", phone: "+880 1912-567890", address: "789 Food Court, Motijheel, Dhaka", city: "Dhaka", country: "Bangladesh", taxNumber: "3456789012", paymentTerms: "COD", status: "Active", totalOrders: 28, totalAmount: 1200000, currency: "BDT", notes: "Fresh produce supplier" },
  { id: 4, vendorCode: "VND-004", name: "Prime Packaging Ltd.", contactPerson: "Jamal Hossain", email: "jamal@primepackaging.com", phone: "+880 1612-678901", address: "321 Packaging Zone, Narayanganj", city: "Narayanganj", country: "Bangladesh", taxNumber: "4567890123", paymentTerms: "Net 45", status: "Inactive", totalOrders: 15, totalAmount: 450000, currency: "BDT", notes: "Packaging materials - contract ended" },
  { id: 5, vendorCode: "VND-005", name: "Modern Furniture Works", contactPerson: "Nasir Khan", email: "nasir@modernfurniture.com", phone: "+880 1512-789012", address: "654 Furniture Road, Gazipur", city: "Gazipur", country: "Bangladesh", taxNumber: "5678901234", paymentTerms: "Net 60", status: "Active", totalOrders: 12, totalAmount: 3200000, currency: "BDT", notes: "Office furniture supplier" },
  { id: 6, vendorCode: "VND-006", name: "Alpha Chemicals", contactPerson: "Farid Uddin", email: "farid@alphachemicals.com", phone: "+880 1312-890123", address: "987 Chemical Ave, Chittagong", city: "Chittagong", country: "Bangladesh", taxNumber: "6789012345", paymentTerms: "Net 30", status: "Pending", totalOrders: 8, totalAmount: 750000, currency: "BDT", notes: "Cleaning chemicals vendor - under review" },
];

const mockCities = ["Dhaka", "Chittagong", "Narayanganj", "Gazipur", "Khulna", "Rajshahi", "Sylhet", "Barisal"];
const statusOptions = ["All", "Active", "Inactive", "Pending"];
const paymentTermsOptions = ["COD", "Net 15", "Net 30", "Net 45", "Net 60", "Net 90"];

function Vendors() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [cityFilter, setCityFilter] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingVendor, setEditingVendor] = useState(null);
  const [viewVendor, setViewVendor] = useState(null);
  const [formData, setFormData] = useState({
    vendorCode: "",
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    country: "Bangladesh",
    taxNumber: "",
    paymentTerms: "Net 30",
    status: "Active",
    notes: ""
  });

  const filteredVendors = mockVendors.filter(vendor => {
    const matchesSearch = vendor.vendorCode.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.contactPerson.toLowerCase().includes(searchTerm.toLowerCase()) ||
      vendor.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = !statusFilter || vendor.status === statusFilter;
    const matchesCity = !cityFilter || vendor.city === cityFilter;
    return matchesSearch && matchesStatus && matchesCity;
  });

  const activeCount = filteredVendors.filter(v => v.status === "Active").length;
  const inactiveCount = filteredVendors.filter(v => v.status === "Inactive").length;
  const pendingCount = filteredVendors.filter(v => v.status === "Pending").length;
  const totalAmount = filteredVendors.reduce((sum, v) => sum + v.totalAmount, 0);

  const getStatusBadge = (status) => {
    const styles = {
      Active: "bg-green-100 text-green-700",
      Inactive: "bg-gray-100 text-gray-700",
      Pending: "bg-yellow-100 text-yellow-700"
    };
    const icons = {
      Active: <CheckCircle size={12} />,
      Inactive: <XCircle size={12} />,
      Pending: <AlertCircle size={12} />
    };
    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || "bg-gray-100 text-gray-700"} flex items-center gap-1`}>
        {icons[status] || <AlertCircle size={12} />}
        {status}
      </span>
    );
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 0 }).format(amount);
  };

  const handleOpenModal = (vendor = null) => {
    if (vendor) {
      setEditingVendor(vendor);
      setFormData({ ...vendor });
    } else {
      setEditingVendor(null);
      const newCode = `VND-${String(mockVendors.length + 1).padStart(3, '0')}`;
      setFormData({
        vendorCode: newCode,
        name: "",
        contactPerson: "",
        email: "",
        phone: "",
        address: "",
        city: "",
        country: "Bangladesh",
        taxNumber: "",
        paymentTerms: "Net 30",
        status: "Active",
        notes: ""
      });
    }
    setShowModal(true);
  };

  const handleView = (vendor) => {
    setViewVendor(vendor);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Save Vendor:", formData);
    setShowModal(false);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this vendor?")) {
      console.log("Delete Vendor:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Vendor Management</h1>
          <p className="text-sm text-slate-500 mt-1">Manage vendor and supplier information</p>
        </div>
        <CommonButton label="Add Vendor" color="primary" icon={Plus} onClick={() => handleOpenModal()} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-blue-100 text-blue-600"><Building2 size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Vendors</p>
              <h2 className="text-2xl font-bold text-slate-800">{filteredVendors.length}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-green-100 text-green-600"><CheckCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Active</p>
              <h2 className="text-2xl font-bold text-slate-800">{activeCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-gray-100 text-gray-600"><XCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Inactive</p>
              <h2 className="text-2xl font-bold text-slate-800">{inactiveCount}</h2>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-xl p-5 shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-yellow-100 text-yellow-600"><AlertCircle size={24} /></div>
            <div>
              <p className="text-sm text-slate-500">Total Purchases</p>
              <h2 className="text-2xl font-bold text-slate-800">{formatCurrency(totalAmount)}</h2>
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
                placeholder="Search vendors..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <SelectField
                label="Status"
                name="statusFilter"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                options={statusOptions}
                placeholder="All Status"
              />
              <SelectField
                label="City"
                name="cityFilter"
                value={cityFilter}
                onChange={(e) => setCityFilter(e.target.value)}
                options={["", ...mockCities]}
                placeholder="All Cities"
              />
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="px-5 py-4">Vendor Code</th>
                <th className="px-5 py-4">Name</th>
                <th className="px-5 py-4">Contact Person</th>
                <th className="px-5 py-4">Contact</th>
                <th className="px-5 py-4">City</th>
                <th className="px-5 py-4">Payment Terms</th>
                <th className="px-5 py-4">Total Orders</th>
                <th className="px-5 py-4">Total Amount</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredVendors.map(vendor => (
                <tr key={vendor.id} className="border-t border-slate-100 hover:bg-slate-50">
                  <td className="px-5 py-4 font-mono text-slate-700">{vendor.vendorCode}</td>
                  <td className="px-5 py-4 font-medium text-slate-800">{vendor.name}</td>
                  <td className="px-5 py-4 text-slate-600">{vendor.contactPerson}</td>
                  <td className="px-5 py-4 text-slate-600">
                    <div className="flex flex-col">
                      <span className="flex items-center gap-1"><Mail size={12} />{vendor.email}</span>
                      <span className="flex items-center gap-1"><Phone size={12} />{vendor.phone}</span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-slate-600">
                    <span className="flex items-center gap-1"><MapPin size={12} />{vendor.city}</span>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{vendor.paymentTerms}</td>
                  <td className="px-5 py-4 text-slate-600">{vendor.totalOrders}</td>
                  <td className="px-5 py-4 font-medium text-slate-700">{formatCurrency(vendor.totalAmount)}</td>
                  <td className="px-5 py-4">{getStatusBadge(vendor.status)}</td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-1">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition" title="View" onClick={() => handleView(vendor)}>
                        <Eye size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition" onClick={() => handleOpenModal(vendor)} title="Edit">
                        <Edit size={16} />
                      </button>
                      <button className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition" onClick={() => handleDelete(vendor.id)} title="Delete">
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
          <p className="text-sm text-slate-500">Showing {filteredVendors.length} of {mockVendors.length} vendors</p>
          <div className="flex gap-2">
            <CommonButton label="Previous" color="outline" size="small" />
            <CommonButton label="Next" color="outline" size="small" />
          </div>
        </div>
      </div>

      <CommonModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={editingVendor ? "Edit Vendor" : "Add New Vendor"}
        size="xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Vendor Code"
              name="vendorCode"
              value={formData.vendorCode}
              onChange={(e) => setFormData({...formData, vendorCode: e.target.value.toUpperCase()})}
              required
              readOnly={!!editingVendor}
            />
            <InputField
              label="Vendor Name"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              placeholder="Enter vendor name"
            />
            <InputField
              label="Contact Person"
              name="contactPerson"
              value={formData.contactPerson}
              onChange={(e) => setFormData({...formData, contactPerson: e.target.value})}
              required
              placeholder="Contact person name"
            />
            <InputField
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              placeholder="contact@vendor.com"
            />
            <InputField
              label="Phone"
              name="phone"
              value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})}
              required
              placeholder="+880 1XXX-XXXXXX"
            />
            <SelectField
              label="Status"
              name="status"
              value={formData.status}
              onChange={(e) => setFormData({...formData, status: e.target.value})}
              options={statusOptions.filter(s => s !== "All")}
              required
            />
            <SelectField
              label="City"
              name="city"
              value={formData.city}
              onChange={(e) => setFormData({...formData, city: e.target.value})}
              options={mockCities}
              placeholder="Select city"
              required
            />
            <InputField
              label="Country"
              name="country"
              value={formData.country}
              onChange={(e) => setFormData({...formData, country: e.target.value})}
              required
            />
            <InputField
              label="Tax/VAT Number"
              name="taxNumber"
              value={formData.taxNumber}
              onChange={(e) => setFormData({...formData, taxNumber: e.target.value})}
              placeholder="Tax identification number"
            />
            <SelectField
              label="Payment Terms"
              name="paymentTerms"
              value={formData.paymentTerms}
              onChange={(e) => setFormData({...formData, paymentTerms: e.target.value})}
              options={paymentTermsOptions}
              required
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-slate-700 mb-2">Address</label>
            <textarea
              name="address"
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              rows={3}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
              placeholder="Full address..."
              required
            />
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
            <CommonButton type="submit" label={editingVendor ? "Update Vendor" : "Add Vendor"} color="primary" />
          </div>
        </form>
      </CommonModal>

      {viewVendor && (
        <CommonModal
          isOpen={!!viewVendor}
          onClose={() => setViewVendor(null)}
          title="Vendor Details"
          size="xl"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><label className="text-sm text-slate-500">Vendor Code</label><p className="font-mono font-medium">{viewVendor.vendorCode}</p></div>
              <div><label className="text-sm text-slate-500">Name</label><p className="font-medium">{viewVendor.name}</p></div>
              <div><label className="text-sm text-slate-500">Contact Person</label><p><User size={14} className="inline" /> {viewVendor.contactPerson}</p></div>
              <div><label className="text-sm text-slate-500">Email</label><p><Mail size={14} className="inline" /> {viewVendor.email}</p></div>
              <div><label className="text-sm text-slate-500">Phone</label><p><Phone size={14} className="inline" /> {viewVendor.phone}</p></div>
              <div><label className="text-sm text-slate-500">City</label><p><MapPin size={14} className="inline" /> {viewVendor.city}</p></div>
              <div><label className="text-sm text-slate-500">Country</label><p>{viewVendor.country}</p></div>
              <div><label className="text-sm text-slate-500">Tax Number</label><p className="font-mono">{viewVendor.taxNumber}</p></div>
              <div><label className="text-sm text-slate-500">Payment Terms</label><p>{viewVendor.paymentTerms}</p></div>
              <div><label className="text-sm text-slate-500">Status</label><p>{getStatusBadge(viewVendor.status)}</p></div>
              <div><label className="text-sm text-slate-500">Total Orders</label><p>{viewVendor.totalOrders}</p></div>
              <div><label className="text-sm text-slate-500">Total Amount</label><p className="font-bold">{formatCurrency(viewVendor.totalAmount)}</p></div>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-slate-500">Address</label>
              <p className="text-slate-700 mt-1">{viewVendor.address}</p>
            </div>
            <div className="md:col-span-2">
              <label className="text-sm text-slate-500">Notes</label>
              <p className="text-slate-700 mt-1">{viewVendor.notes}</p>
            </div>
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <CommonButton label="Close" color="outline" onClick={() => setViewVendor(null)} />
              <CommonButton label="Edit" color="primary" onClick={() => { setViewVendor(null); handleOpenModal(viewVendor); }} />
            </div>
          </div>
        </CommonModal>
      )}
    </div>
  );
}

export default Vendors;