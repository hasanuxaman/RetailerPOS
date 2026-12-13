import { AlertTriangle } from "lucide-react";

function ConfirmDialog({
    open,
    title = "Confirm Delete",
    message = "Are you sure you want to delete this item?",
    onConfirm,
    onCancel,
    isLoading = false
}) {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
                <div className="mb-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="rounded-full bg-rose-50 p-3 text-rose-600">
                            <AlertTriangle size={22} />
                            <h2 className="font-semibold text-slate-800">{title}</h2>
                            <button type="button" onClick={onCancel} aria-label="Close">
                                <X size={20} className="text-slate-400" />
                            </button>
                            <p className="text-sm text-slate-600">{message}</p>
                            <div className="mt-6 flex justify-end gap-3">
                                <CommonButton
                                    label="Cancel"
                                    color="outline"
                                    onClick={onCancel}
                                />
                                <CommonButton
                                    label="Delete"
                                    color="danger"
                                    isLoading={isLoading}
                                    onClick={onConfirm}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ConfirmDialog;
