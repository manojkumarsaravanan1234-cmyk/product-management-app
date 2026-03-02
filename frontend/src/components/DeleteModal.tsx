import React from 'react';
import { AlertTriangle } from 'lucide-react';

interface DeleteModalProps {
    onConfirm: () => void;
    onCancel: () => void;
}

const DeleteModal: React.FC<DeleteModalProps> = ({ onConfirm, onCancel }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-bg-dark/80 backdrop-blur-md p-4 animate-fade-in text-center">
            <div className="glass-card w-full max-w-sm p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-1 bg-danger"></div>

                <div className="w-20 h-20 bg-danger/10 border border-danger/20 rounded-3xl flex items-center justify-center mx-auto mb-6 text-danger shadow-2xl shadow-danger/10">
                    <AlertTriangle size={40} />
                </div>

                <h2 className="text-2xl font-bold mb-3 text-white">Confirm Removal</h2>
                <p className="text-text-muted mb-8 leading-relaxed font-medium">
                    You are about to permanently delete this product. This operation <span className="text-danger font-bold underline">cannot be reversed</span>.
                </p>

                <div className="flex flex-col gap-3">
                    <button
                        onClick={onConfirm}
                        className="w-full h-12 bg-danger hover:bg-red-500 text-white rounded-xl font-bold shadow-lg shadow-danger/25 transition-all hover:scale-[1.02] active:scale-[0.98]"
                    >
                        Yes, Delete Product
                    </button>
                    <button
                        onClick={onCancel}
                        className="w-full h-12 px-4 border border-white/10 rounded-xl hover:bg-white/5 font-semibold transition-all text-text-muted"
                    >
                        Keep Product
                    </button>
                </div>
            </div>
        </div>
    );
};

export default DeleteModal;
