import { useState } from "react";
import { Search, Plus, Minus, Trash2, Eye, ShoppingBag, CreditCard, DollarSign, Receipt, Barcode, X, Check, Package, User, AlertCircle, ChevronLeft, ChevronRight,Smartphone } from "lucide-react";
import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

const mockProducts = [
  { id: 1, name: "Laptop Dell Inspiron 15", code: "LAP-001", barcode: "1234567890123", category: "Electronics", brand: "Dell", unit: "Piece", price: 65000, cost: 52000, stock: 15, tax: 15, image: null },
  { id: 2, name: "Wireless Mouse Logitech", code: "MOU-001", barcode: "1234567890124", category: "Electronics", brand: "Logitech", unit: "Piece", price: 1200, cost: 800, stock: 50, tax: 15, image: null },
  { id: 3, name: "Mechanical Keyboard", code: "KEY-001", barcode: "1234567890125", category: "Electronics", brand: "Keychron", unit: "Piece", price: 8500, cost: 6000, stock: 25, tax: 15, image: null },
  { id: 4, name: "Monitor 24 inch", code: "MON-001", barcode: "1234567890126", category: "Electronics", brand: "Samsung", unit: "Piece", price: 22000, cost: 18000, stock: 10, tax: 15, image: null },
  { id: 5, name: "USB Cable Type-C", code: "CAB-001", barcode: "1234567890127", category: "Accessories", brand: "Anker", unit: "Piece", price: 350, cost: 200, stock: 100, tax: 15, image: null },
  { id: 6, name: "Laptop Stand", code: "STD-001", barcode: "1234567890128", category: "Accessories", brand: "Rain Design", unit: "Piece", price: 2500, cost: 1500, stock: 30, tax: 15, image: null },
  { id: 7, name: "Headphones Sony WH-1000XM5", code: "HDP-001", barcode: "1234567890129", category: "Electronics", brand: "Sony", unit: "Piece", price: 35000, cost: 28000, stock: 8, tax: 15, image: null },
  { id: 8, name: "Webcam HD 1080p", code: "CAM-001", barcode: "1234567890130", category: "Electronics", brand: "Logitech", unit: "Piece", price: 4500, cost: 3200, stock: 20, tax: 15, image: null },
];

const mockCustomers = [
  { id: 1, name: "Walk-in Customer", code: "WALK-IN", phone: "", email: "", loyaltyPoints: 0, creditLimit: 0 },
  { id: 2, name: "Ahmed Hassan", code: "CUS-001", phone: "01712345678", email: "ahmed@example.com", loyaltyPoints: 1250, creditLimit: 50000 },
  { id: 3, name: "Fatima Rahman", code: "CUS-002", phone: "01812345679", email: "fatima@example.com", loyaltyPoints: 890, creditLimit: 30000 },
  { id: 4, name: "Karim Enterprise", code: "CUS-003", phone: "01912345670", email: "karim@enterprise.com", loyaltyPoints: 5000, creditLimit: 200000 },
];

const paymentMethods = [
  { id: "cash", name: "Cash", icon: DollarSign },
  { id: "card", name: "Card", icon: CreditCard },
  { id: "mobile", name: "Mobile Banking", icon: Smartphone },
  { id: "mixed", name: "Mixed", icon: DollarSign },
];

const categoryOptions = ["All", "Electronics", "Accessories", "Computers", "Mobile", "Audio"];

function POSTerminal() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [cart, setCart] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(mockCustomers[0]);
  const [paymentMethod, setPaymentMethod] = useState("cash");
  const [cashReceived, setCashReceived] = useState(0);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showCustomerModal, setShowCustomerModal] = useState(false);
  const [showBarcodeScanner, setShowBarcodeScanner] = useState(false);
  const [scannedBarcode, setScannedBarcode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState({ type: "amount", value: 0 });
  const [notes, setNotes] = useState("");

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.barcode.includes(searchTerm);
    const matchesCategory = categoryFilter === "All" || product.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        if (existing.quantity < product.stock) {
          return prev.map(item =>
            item.productId === product.id
              ? { ...item, quantity: item.quantity + 1, total: (item.quantity + 1) * item.price }
              : item
          );
        }
        return prev;
      }
      return [...prev, {
        id: Date.now(),
        productId: product.id,
        name: product.name,
        code: product.code,
        price: product.price,
        cost: product.cost,
        tax: product.tax,
        quantity: 1,
        total: product.price,
        discount: 0,
        stock: product.stock
      }];
    });
  };

  const updateQuantity = (cartItemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prev => prev.map(item =>
      item.id === cartItemId
        ? { ...item, quantity: newQuantity, total: newQuantity * item.price }
        : item
    ));
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.id !== cartItemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
  const totalTax = cart.reduce((sum, item) => sum + (item.total * item.tax / 100), 0);
  const discountAmount = appliedDiscount.type === "percent"
    ? subtotal * appliedDiscount.value / 100
    : appliedDiscount.value;
  const grandTotal = subtotal + totalTax - discountAmount;
  const changeAmount = cashReceived - grandTotal;

  const getStatusBadge = (stock) => {
    if (stock <= 0) return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-red-100 text-red-700">Out of Stock</span>;
    if (stock <= 5) return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-yellow-100 text-yellow-700">Low Stock</span>;
    return <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">In Stock</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-BD', { style: 'currency', currency: 'BDT', maximumFractionDigits: 2 }).format(amount);
  };

  const handleBarcodeScan = () => {
    const product = mockProducts.find(p => p.barcode === scannedBarcode);
    if (product) {
      addToCart(product);
      setScannedBarcode("");
      setShowBarcodeScanner(false);
    } else {
      alert("Product not found for this barcode");
    }
  };

  const handlePayment = () => {
    if (cart.length === 0) {
      alert("Cart is empty!");
      return;
    }
    setShowPaymentModal(true);
  };

  const handleCompleteSale = () => {
    if (paymentMethod === "cash" && cashReceived < grandTotal) {
      alert("Cash received is less than total amount!");
      return;
    }

    console.log("Complete Sale:", {
      customer: selectedCustomer,
      items: cart,
      subtotal,
      tax: totalTax,
      discount: discountAmount,
      total: grandTotal,
      paymentMethod,
      cashReceived,
      change: changeAmount,
      notes
    });

    setCart([]);
    setSelectedCustomer(mockCustomers[0]);
    setPaymentMethod("cash");
    setCashReceived(0);
    setAppliedDiscount({ type: "amount", value: 0 });
    setNotes("");
    setShowPaymentModal(false);
    alert("Sale completed successfully!");
  };

  const handleSuspendSale = () => {
    console.log("Suspend Sale:", { customer: selectedCustomer, items: cart, notes });
    setCart([]);
    setSelectedCustomer(mockCustomers[0]);
    setNotes("");
    alert("Sale suspended!");
  };

  return (
    <div className="h-screen flex flex-col bg-slate-50">
      {/* Top Bar */}
      <div className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold text-slate-800">POS Terminal</h1>
          <SelectField
            label="Warehouse"
            name="warehouse"
            value="Main Warehouse"
            onChange={() => {}}
            options={["Main Warehouse", "Branch 1", "Branch 2"]}
            className="w-48"
          />
        </div>
        <div className="flex items-center gap-3">
          <CommonButton label="Suspend" color="outline" icon={Pause} onClick={handleSuspendSale} />
          <CommonButton label="New Sale" color="secondary" icon={Plus} onClick={() => { setCart([]); setSelectedCustomer(mockCustomers[0]); }} />
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Products */}
        <div className="w-full lg:w-2/3 flex flex-col border-r border-slate-200 bg-white">
          {/* Search & Filter */}
          <div className="p-4 border-b border-slate-200">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  type="text"
                  placeholder="Search products or scan barcode..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && e.target.value.length >= 8) {
                      setScannedBarcode(e.target.value);
                      handleBarcodeScan();
                      setSearchTerm("");
                    }
                  }}
                  className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                />
              </div>
              <div className="flex gap-2">
                <SelectField
                  label="Category"
                  name="categoryFilter"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  options={categoryOptions}
                  placeholder="All Categories"
                  className="w-40"
                />
                <CommonButton label="Scanner" color="outline" icon={Barcode} onClick={() => setShowBarcodeScanner(true)} />
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {filteredProducts.map(product => (
                <button
                  key={product.id}
                  onClick={() => addToCart(product)}
                  disabled={product.stock <= 0}
                  className={`p-3 border rounded-xl text-left transition ${product.stock <= 0
                    ? "border-slate-200 bg-slate-50 opacity-50 cursor-not-allowed"
                    : "border-slate-200 hover:border-blue-300 hover:bg-blue-50 hover:shadow-md"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <Package size={16} className="text-slate-400" />
                    {getStatusBadge(product.stock)}
                  </div>
                  <p className="font-medium text-slate-800 text-sm line-clamp-1">{product.name}</p>
                  <p className="text-xs text-slate-500">{product.code}</p>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-slate-100">
                    <span className="font-bold text-slate-800">{formatCurrency(product.price)}</span>
                    <span className="text-xs text-slate-500">Stock: {product.stock}</span>
                  </div>
                </button>
              ))}
            </div>

            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <Package size={48} className="mx-auto mb-4 text-slate-300" />
                <p>No products found</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Panel - Cart & Payment */}
        <div className="w-full lg:w-1/3 flex flex-col border-l border-slate-200 bg-slate-50 min-w-0">
          {/* Customer Selection */}
          <div className="p-4 border-b border-slate-200 bg-white">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-slate-800">Customer</h3>
              <CommonButton size="small" label="Change" color="outline" onClick={() => setShowCustomerModal(true)} />
            </div>
            <div className="p-3 bg-slate-50 rounded-lg">
              <p className="font-medium text-slate-800">{selectedCustomer.name}</p>
              <p className="text-sm text-slate-500">{selectedCustomer.code}</p>
              {selectedCustomer.phone && <p className="text-xs text-slate-500">{selectedCustomer.phone}</p>}
              {selectedCustomer.loyaltyPoints > 0 && (
                <p className="text-xs text-amber-600 mt-1">Loyalty: {selectedCustomer.loyaltyPoints} pts</p>
              )}
            </div>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-4">
            <h3 className="font-semibold text-slate-800 mb-3 flex items-center justify-between">
              Cart ({cart.length} items)
              {cart.length > 0 && (
                <CommonButton size="small" label="Clear" color="outline" variant="ghost" onClick={() => setCart([])} />
              )}
            </h3>

            {cart.length === 0 ? (
              <div className="text-center py-12 text-slate-500">
                <ShoppingBag size={48} className="mx-auto mb-4 text-slate-300" />
                <p>Cart is empty</p>
                <p className="text-sm">Add products from the left panel</p>
              </div>
            ) : (
              <div className="space-y-3">
                {cart.map(item => (
                  <div key={item.id} className="bg-white rounded-lg border border-slate-200 p-3">
                    <div className="flex items-start gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-slate-800 text-sm truncate">{item.name}</p>
                        <p className="text-xs text-slate-500">{item.code}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <CommonButton
                            size="small"
                            variant="ghost"
                            icon={Minus}
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                            className="p-1.5"
                          />
                          <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                          <CommonButton
                            size="small"
                            variant="ghost"
                            icon={Plus}
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            disabled={item.quantity >= item.stock}
                            className="p-1.5"
                          />
                          <span className="text-xs text-slate-500 ml-2">Max: {item.stock}</span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-1">
                        <p className="font-bold text-slate-800 text-sm">{formatCurrency(item.total)}</p>
                        <CommonButton
                          size="small"
                          variant="ghost"
                          icon={Trash2}
                          onClick={() => removeFromCart(item.id)}
                          className="text-red-500 hover:bg-red-50 p-1.5"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Cart Summary */}
          <div className="p-4 border-t border-slate-200 bg-white space-y-3">
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Subtotal</span>
              <span className="font-medium">{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Tax</span>
              <span className="font-medium">{formatCurrency(totalTax)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-slate-600">Discount</span>
              <span className="font-medium text-red-600">- {formatCurrency(discountAmount)}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-slate-100">
              <span className="text-slate-600">Total</span>
              <span className="font-bold text-lg">{formatCurrency(grandTotal)}</span>
            </div>

            {/* Discount */}
            <div className="p-3 bg-slate-50 rounded-lg">
              <label className="block text-sm font-medium text-slate-700 mb-2">Discount</label>
              <div className="flex gap-2">
                <SelectField
                  name="discountType"
                  value={appliedDiscount.type}
                  onChange={(e) => setAppliedDiscount(prev => ({ ...prev, type: e.target.value }))}
                  options={["amount", "percent"]}
                  className="w-24"
                />
                <input
                  type="number"
                  step="0.01"
                  value={appliedDiscount.value}
                  onChange={(e) => setAppliedDiscount(prev => ({ ...prev, value: parseFloat(e.target.value) || 0 }))}
                  className="flex-1 px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                  placeholder={appliedDiscount.type === "percent" ? "%" : "Amount"}
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Notes</label>
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-300"
                placeholder="Sale notes..."
              />
            </div>

            {/* Payment Button */}
            <CommonButton
              label={`Pay ${formatCurrency(grandTotal)}`}
              color="primary"
              className="w-full py-3 text-lg"
              icon={CreditCard}
              onClick={handlePayment}
              disabled={cart.length === 0}
            />
          </div>
        </div>
      </div>

      {/* Customer Selection Modal */}
      <CommonModal
        isOpen={showCustomerModal}
        onClose={() => setShowCustomerModal(false)}
        title="Select Customer"
        size="md"
      >
        <div className="space-y-2 max-h-96 overflow-y-auto">
          {mockCustomers.map(customer => (
            <button
              key={customer.id}
              onClick={() => { setSelectedCustomer(customer); setShowCustomerModal(false); }}
              className={`w-full p-3 text-left rounded-lg border transition ${
                selectedCustomer.id === customer.id
                  ? "border-blue-300 bg-blue-50"
                  : "border-slate-200 hover:bg-slate-50"
              }`}
            >
              <p className="font-medium text-slate-800">{customer.name}</p>
              <p className="text-sm text-slate-500">{customer.code}</p>
              {customer.phone && <p className="text-xs text-slate-500">{customer.phone}</p>}
            </button>
          ))}
          <button
            onClick={() => { setSelectedCustomer(mockCustomers[0]); setShowCustomerModal(false); }}
            className="w-full p-3 text-left rounded-lg border border-slate-200 hover:bg-slate-50 transition"
          >
            <p className="font-medium text-slate-800 flex items-center gap-2">
              <User size={16} /> Walk-in Customer
            </p>
          </button>
        </div>
      </CommonModal>

      {/* Barcode Scanner Modal */}
      <CommonModal
        isOpen={showBarcodeScanner}
        onClose={() => { setShowBarcodeScanner(false); setScannedBarcode(""); }}
        title="Barcode Scanner"
        size="md"
      >
        <div className="space-y-4">
          <div className="text-center py-8">
            <Barcode size={64} className="mx-auto text-slate-400 mb-4" />
            <p className="text-slate-600">Point camera at barcode or enter manually</p>
          </div>
          <InputField
            label="Barcode"
            name="barcode"
            value={scannedBarcode}
            onChange={(e) => setScannedBarcode(e.target.value)}
            placeholder="Enter or scan barcode"
            autoFocus
          />
          <div className="flex gap-3 pt-4">
            <CommonButton label="Scan" color="primary" icon={Check} onClick={handleBarcodeScan} className="flex-1" />
            <CommonButton label="Cancel" color="outline" onClick={() => { setShowBarcodeScanner(false); setScannedBarcode(""); }} className="flex-1" />
          </div>
        </div>
      </CommonModal>

      {/* Payment Modal */}
      <CommonModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        title="Payment"
        size="lg"
      >
        <div className="space-y-6">
          {/* Payment Method Selection */}
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-3">Payment Method</label>
            <div className="grid grid-cols-2 gap-3">
              {paymentMethods.map(method => (
                <button
                  key={method.id}
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-4 rounded-xl border-2 transition flex flex-col items-center gap-2 ${
                    paymentMethod === method.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                >
                  <method.icon size={24} className={paymentMethod === method.id ? "text-blue-600" : "text-slate-400"} />
                  <span className="font-medium text-sm">{method.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cash Payment Details */}
          {paymentMethod === "cash" || paymentMethod === "mixed" ? (
            <div className="p-4 bg-slate-50 rounded-xl space-y-4">
              <h4 className="font-medium text-slate-800">Cash Payment</h4>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Total Amount"
                  name="totalAmount"
                  type="number"
                  value={grandTotal.toFixed(2)}
                  onChange={() => {}}
                  readOnly
                />
                <InputField
                  label="Cash Received"
                  name="cashReceived"
                  type="number"
                  step="0.01"
                  value={cashReceived}
                  onChange={(e) => setCashReceived(parseFloat(e.target.value) || 0)}
                  placeholder="Enter cash received"
                />
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200">
                <div className="flex justify-between text-lg">
                  <span className="font-medium text-slate-700">Change</span>
                  <span className={`font-bold ${changeAmount >= 0 ? "text-green-600" : "text-red-600"}`}>
                    {formatCurrency(changeAmount)}
                  </span>
                </div>
              </div>
            </div>
          ) : null}

          {/* Card/Mobile Payment Details */}
          {(paymentMethod === "card" || paymentMethod === "mobile") && (
            <div className="p-4 bg-slate-50 rounded-xl space-y-4">
              <h4 className="font-medium text-slate-800">{paymentMethod === "card" ? "Card Payment" : "Mobile Banking"}</h4>
              <InputField
                label="Amount"
                name="cardAmount"
                type="number"
                step="0.01"
                value={grandTotal}
                onChange={() => {}}
                readOnly
              />
              <InputField
                label="Reference/Transaction ID"
                name="reference"
                placeholder="Enter reference number"
              />
            </div>
          )}

          {/* Mixed Payment */}
          {paymentMethod === "mixed" && (
            <div className="p-4 bg-slate-50 rounded-xl space-y-4 border-t border-slate-200 pt-4">
              <h4 className="font-medium text-slate-800">Split Payment</h4>
              <div className="grid grid-cols-2 gap-4">
                <InputField
                  label="Cash Amount"
                  name="mixedCash"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                />
                <InputField
                  label="Card Amount"
                  name="mixedCard"
                  type="number"
                  step="0.01"
                  placeholder="0.00"
                />
              </div>
            </div>
          )}

          <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
            <CommonButton label="Cancel" color="outline" onClick={() => setShowPaymentModal(false)} />
            <CommonButton label="Complete Sale" color="primary" icon={Check} onClick={handleCompleteSale} />
          </div>
        </div>
      </CommonModal>
    </div>
  );
}

export default POSTerminal;