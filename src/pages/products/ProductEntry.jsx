import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Package, Save } from "lucide-react";

import CommonButton from "../../components/buttons/CommonButton";
import InputField from "../../components/inputs/InputField";
import SelectField from "../../components/inputs/SelectField";

import { getProductById } from "../../services/productService";

const initialForm = {
    productCode: "",
    barcode: "",
    productName: "",
    categoryID: "",
    brandID: "",
    unitID: "",
    purchasePrice: "",
    salePrice: "",
    mrp: "",
    openingStock: "0",
    reorderLevel: "0",
    description: "",
    isActive: "true"
};

const categories = [
    { value: "1", label: "Electronics" },
    { value: "2", label: "Furniture" },
    { value: "3", label: "Stationery" }
];

const brands = [
    { value: "1", label: "Logitech" },
    { value: "2", label: "A4Tech" },
    { value: "3", label: "Local" }
];

const units = [
    { value: "1", label: "Pcs" },
    { value: "2", label: "Kg" },
    { value: "3", label: "Box" }
];

const demoProducts = [
    {
        id: 1, productCode: "PRD-001", barcode: "100001",
        productName: "Wireless Mouse", categoryID: "1",
        brandID: "1", unitID: "1", purchasePrice: "650",
        salePrice: "850", mrp: "900", openingStock: "25",
        reorderLevel: "5", description: "Wireless mouse", isActive: "true"
    }
];

function ProductEntry() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const productID = searchParams.get("id");
    const isEdit = Boolean(productID);

    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (isEdit) {
            const product = getProductById(productID);

            if (product) {
                setFormData({
                    productCode: product.productCode,
                    barcode: product.barcode || "",
                    productName: product.productName,
                    categoryID: String(product.categoryID),
                    brandID: product.brandID ? String(product.brandID) : "",
                    unitID: String(product.unitID),
                    purchasePrice: String(product.purchasePrice),
                    salePrice: String(product.salePrice),
                    mrp: product.mrp ? String(product.mrp) : "",
                    openingStock: String(product.openingStock ?? 0),
                    reorderLevel: String(product.reorderLevel ?? 0),
                    description: product.description || "",
                    isActive: String(product.isActive)
                });
            }
        }
    }, [isEdit, productID]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const validate = () => {
        const newErrors = {};

        if (!formData.productCode.trim()) {
            newErrors.productCode = "Product code is required";
        }

        if (!formData.productName.trim()) {
            newErrors.productName = "Product name is required";
        }

        if (!formData.categoryID) {
            newErrors.categoryID = "Please select a category";
        }

        if (!formData.unitID) {
            newErrors.unitID = "Please select a unit";
        }

        if (formData.purchasePrice === "" || Number(formData.purchasePrice) < 0) {
            newErrors.purchasePrice = "Enter a valid purchase price";
        }

        if (formData.salePrice === "" || Number(formData.salePrice) < 0) {
            newErrors.salePrice = "Enter a valid sale price";
        }

        if (formData.mrp !== "" && Number(formData.mrp) < Number(formData.salePrice)) {
            newErrors.mrp = "MRP cannot be less than sale price";
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validate()) return;

        setIsSaving(true);

        const payload = {
            ...formData,
            categoryID: Number(formData.categoryID),
            brandID: formData.brandID ? Number(formData.brandID) : null,
            unitID: Number(formData.unitID),
            purchasePrice: Number(formData.purchasePrice),
            salePrice: Number(formData.salePrice),
            mrp: formData.mrp === "" ? null : Number(formData.mrp),
            openingStock: Number(formData.openingStock || 0),
            reorderLevel: Number(formData.reorderLevel || 0),
            isActive: formData.isActive === "true"
        };

        console.log("Product Payload:", payload);

        setTimeout(() => {
            setIsSaving(false);
            alert(isEdit ? "Product updated (demo)" : "Product saved (demo)");
            navigate("/products");
        }, 500);
    };

    return (
        <div className="space-y-5">
            <div className="flex items-center gap-3">
                <CommonButton
                    color="outline"
                    size="small"
                    icon={ArrowLeft}
                    onClick={() => navigate("/products")}
                />
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        {isEdit ? "Edit Product" : "Product Entry"}
                    </h1>
                    <p className="text-sm text-slate-500">
                        {isEdit ? "Update product information" : "Create a new product"}
                    </p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <section className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="mb-5 flex items-center gap-2 font-semibold text-slate-800">
                        <Package size={19} className="text-indigo-600" />
                        Basic Information
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <InputField
                            label="Product Code"
                            name="productCode"
                            value={formData.productCode}
                            onChange={handleChange}
                            placeholder="Enter product code"
                            required
                            error={errors.productCode}
                        />

                        <InputField
                            label="Product Name"
                            name="productName"
                            value={formData.productName}
                            onChange={handleChange}
                            placeholder="Enter product name"
                            required
                            error={errors.productName}
                        />

                        <InputField
                            label="Barcode"
                            name="barcode"
                            value={formData.barcode}
                            onChange={handleChange}
                            placeholder="Enter barcode"
                        />

                        <SelectField
                            label="Category"
                            name="categoryID"
                            value={formData.categoryID}
                            onChange={handleChange}
                            options={categories}
                            required
                            error={errors.categoryID}
                        />

                        <SelectField
                            label="Brand"
                            name="brandID"
                            value={formData.brandID}
                            onChange={handleChange}
                            options={brands}
                            placeholder="Select brand (optional)"
                        />

                        <SelectField
                            label="Unit"
                            name="unitID"
                            value={formData.unitID}
                            onChange={handleChange}
                            options={units}
                            required
                            error={errors.unitID}
                        />
                    </div>
                </section>

                <section className="rounded-xl border border-slate-200 bg-white p-5">
                    <h2 className="mb-5 font-semibold text-slate-800">
                        Pricing & Inventory
                    </h2>

                    <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                        <InputField
                            label="Purchase Price"
                            name="purchasePrice"
                            type="number"
                            value={formData.purchasePrice}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                            error={errors.purchasePrice}
                        />

                        <InputField
                            label="Sale Price"
                            name="salePrice"
                            type="number"
                            value={formData.salePrice}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            required
                            error={errors.salePrice}
                        />

                        <InputField
                            label="MRP"
                            name="mrp"
                            type="number"
                            value={formData.mrp}
                            onChange={handleChange}
                            min="0"
                            step="0.01"
                            error={errors.mrp}
                        />

                        <InputField
                            label="Opening Stock"
                            name="openingStock"
                            type="number"
                            value={formData.openingStock}
                            onChange={handleChange}
                            min="0"
                            step="0.001"
                        />

                        <InputField
                            label="Reorder Level"
                            name="reorderLevel"
                            type="number"
                            value={formData.reorderLevel}
                            onChange={handleChange}
                            min="0"
                            step="0.001"
                        />

                        <SelectField
                            label="Status"
                            name="isActive"
                            value={formData.isActive}
                            onChange={handleChange}
                            options={[
                                { value: "true", label: "Active" },
                                { value: "false", label: "Inactive" }
                            ]}
                        />
                    </div>

                    <div className="mt-5">
                        <label className="mb-1.5 block text-sm font-medium text-slate-700">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Enter product description..."
                            className="w-full rounded-lg border border-slate-200 p-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                        />
                    </div>
                </section>

                <div className="flex justify-end gap-3">
                    <CommonButton
                        label="Cancel"
                        color="outline"
                        onClick={() => navigate("/products")}
                    />
                    <CommonButton
                        type="submit"
                        label={isEdit ? "Update Product" : "Save Product"}
                        color="success"
                        icon={Save}
                        isLoading={isSaving}
                    />
                </div>
            </form>
        </div>
    );
}

export default ProductEntry;
