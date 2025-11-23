import React, { useState } from 'react';
import { Plus, Pill } from 'lucide-react';

export default function Inventory({ inventory, addInventory }) {
    const [stripSize, setStripSize] = useState(100);
    const [quantity, setQuantity] = useState(1);

    const handleAdd = () => {
        // 1 strip = 10 tablets
        const totalMg = stripSize * 10 * quantity;
        addInventory(totalMg);
        setQuantity(1);
    };

    return (
        <div className="p-6 max-w-md mx-auto animate-fade-in">
            <header className="mb-8 text-center">
                <h1 className="text-3xl font-bold text-blue-400 mb-2">Inventory</h1>
                <div className="bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-700">
                    <span className="text-gray-400 text-sm uppercase tracking-wider">Current Balance</span>
                    <div className="text-5xl font-bold text-white mt-2">{inventory}<span className="text-xl text-gray-500 ml-1">mg</span></div>
                </div>
            </header>

            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                    <Plus className="text-green-400" /> Add Stock
                </h2>

                <div className="space-y-6">
                    <div>
                        <label className="block text-sm text-gray-400 mb-3">Strip Type</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                onClick={() => setStripSize(100)}
                                className={`p-4 rounded-xl border flex flex-col items-center transition-all ${stripSize === 100 ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-gray-700 border-transparent text-gray-300 hover:bg-gray-600'}`}
                            >
                                <Pill size={28} className="mb-2" />
                                <span className="font-bold text-lg">100 mg</span>
                                <span className="text-xs opacity-70">10 tabs/strip</span>
                            </button>
                            <button
                                onClick={() => setStripSize(50)}
                                className={`p-4 rounded-xl border flex flex-col items-center transition-all ${stripSize === 50 ? 'bg-blue-500/20 border-blue-500 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-gray-700 border-transparent text-gray-300 hover:bg-gray-600'}`}
                            >
                                <Pill size={28} className="mb-2" />
                                <span className="font-bold text-lg">50 mg</span>
                                <span className="text-xs opacity-70">10 tabs/strip</span>
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm text-gray-400 mb-3">Quantity (Strips)</label>
                        <div className="flex items-center gap-4 bg-gray-700 rounded-xl p-2">
                            <button
                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                className="w-12 h-12 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded-lg text-2xl font-bold transition-colors"
                            >
                                -
                            </button>
                            <span className="flex-1 text-center text-3xl font-mono font-bold">{quantity}</span>
                            <button
                                onClick={() => setQuantity(quantity + 1)}
                                className="w-12 h-12 flex items-center justify-center bg-gray-600 hover:bg-gray-500 rounded-lg text-2xl font-bold transition-colors"
                            >
                                +
                            </button>
                        </div>
                    </div>

                    <button
                        onClick={handleAdd}
                        className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 text-white font-bold py-4 rounded-xl mt-2 transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 shadow-lg shadow-blue-900/30"
                    >
                        <Plus size={24} />
                        <span className="text-lg">Add {quantity * stripSize * 10} mg</span>
                    </button>
                </div>
            </div>
        </div>
    );
}
