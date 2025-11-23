import React from 'react';
import { Home, Package, BarChart2 } from 'lucide-react';

export default function Layout({ children, activeTab, setActiveTab }) {
    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col font-sans">
            <main className="flex-1 overflow-y-auto pb-24">
                {children}
            </main>

            <nav className="fixed bottom-0 left-0 right-0 bg-gray-800 border-t border-gray-700 z-50">
                <div className="flex justify-around items-center h-16">
                    <button
                        onClick={() => setActiveTab('log')}
                        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${activeTab === 'log' ? 'text-blue-400' : 'text-gray-400 hover:text-gray-300'}`}
                    >
                        <Home size={24} />
                        <span className="text-xs mt-1 font-medium">Log</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('inventory')}
                        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${activeTab === 'inventory' ? 'text-blue-400' : 'text-gray-400 hover:text-gray-300'}`}
                    >
                        <Package size={24} />
                        <span className="text-xs mt-1 font-medium">Inventory</span>
                    </button>

                    <button
                        onClick={() => setActiveTab('stats')}
                        className={`flex flex-col items-center justify-center w-full h-full transition-colors ${activeTab === 'stats' ? 'text-blue-400' : 'text-gray-400 hover:text-gray-300'}`}
                    >
                        <BarChart2 size={24} />
                        <span className="text-xs mt-1 font-medium">Stats</span>
                    </button>
                </div>
            </nav>
        </div>
    );
}
