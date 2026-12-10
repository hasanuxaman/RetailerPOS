import CommonButton from "../../components/buttons/CommonButton";
import CommonModal from "../../components/common/CommonModal";
import { useState } from "react";
import {
    Plus,
    Search,
    Eye,
    Pencil,
    Trash2,
    Package,
    RotateCcw,
    Power
} from "lucide-react";


function Product() {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleAddProduct = () => {
        setIsModalOpen(true);
    }
    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="space-y-6">

            {/* Page Header */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <h1 className="text-2xl font-bold text-slate-800">
                        Product Management
                    </h1>
                    <p className="mt-1 text-sm text-slate-500">
                        Manage products, prices and stock information.
                    </p>
                </div>

                <CommonButton
                    label="Add Product"
                    color="primary"
                    icon={Plus}
                    onClick={handleAddProduct}
                />

            </div>

            <div>
                <CommonModal
                    isOpen={isModalOpen}
                    onClose={handleCloseModal}
                    title="Add Product"
                    size="max-w-2xl"
                >
                    <div>
                        <h3 className="text-slate-700">
                            Product Entry Form
                        </h3>
                    </div>
                </CommonModal>
            </div>


        </div>

    )
}

export default Product;

