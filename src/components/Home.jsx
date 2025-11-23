import React, { useState, useEffect } from 'react';
import { PlusCircle, MapPin, Calendar, Clock, X, Check } from 'lucide-react';

export default function Home({ inventory, logDose }) {
    const [showModal, setShowModal] = useState(false);
    const [amount, setAmount] = useState('');
    const [currentTime, setCurrentTime] = useState(new Date());

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const handleLog = () => {
        if (!amount) return;
        logDose(parseInt(amount), 'Home');
        setShowModal(false);
        setAmount('');
    };

    const formatTime = (date) => {
        return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    const formatDate = (date) => {
        return date.toLocaleDateString([], { weekday: 'long', month: 'long', day: 'numeric' });
    };

    return (
        <div className="h-full flex flex-col relative animate-fade-in">
            {/* Header / Status */}
            <div className="p-6 pt-10 pb-8 bg-gradient-to-b from-gray-800 to-gray-900 rounded-b-3xl shadow-2xl z-10 border-b border-gray-800">
                <div className="flex justify-between items-start mb-6">
                    <div>
                        <h2 className="text-gray-400 text-xs uppercase tracking-wider font-bold mb-1">Current Balance</h2>
                        <div className="text-5xl font-bold text-white tracking-tight">{inventory} <span className="text-xl text-gray-500 font-medium">mg</span></div>
                    </div>
                    <div className="bg-gray-800/80 p-3 rounded-xl border border-gray-700/50 backdrop-blur-md shadow-inner">
                        <div className="flex items-center text-gray-400 text-xs mb-1 font-medium">
                            <Calendar size={12} className="mr-2 text-blue-400" />
                            {formatDate(currentTime)}
                        </div>
                        <div className="flex items-center text-gray-200 font-mono text-sm font-bold">
                            <Clock size={12} className="mr-2 text-blue-400" />
                            {formatTime(currentTime)}
                        </div>
                    </div>
                </div>

                <div className="flex items-center text-gray-500 text-sm font-medium bg-gray-800/30 w-fit px-3 py-1 rounded-full">
                    <MapPin size={14} className="mr-1 text-blue-500" />
                    <span>Home</span>
                </div>
            </div>

            {/* Main Action Area */}
            <div className="flex-1 flex flex-col items-center justify-center p-6 pb-20">
                <button
                    onClick={() => setShowModal(true)}
                    className="group relative w-72 h-72 rounded-full bg-gradient-to-br from-blue-600 to-blue-800 shadow-[0_0_60px_rgba(37,99,235,0.25)] flex flex-col items-center justify-center transition-all transform active:scale-95 hover:shadow-[0_0_80px_rgba(37,99,235,0.4)] hover:scale-105 duration-300 border-4 border-blue-500/30"
                >
                    <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 rounded-full border border-white/10 scale-90"></div>
                    <PlusCircle size={80} className="text-white mb-4 opacity-90 drop-shadow-lg" />
                    <span className="text-3xl font-bold text-white tracking-wide drop-shadow-md">LOG DOSE</span>
                    <span className="text-blue-200 text-sm mt-2 opacity-80 font-medium tracking-wider">TAP TO RECORD</span>
                </button>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-sm animate-fade-in">
                    <div className="bg-gray-800 w-full max-w-md rounded-t-3xl sm:rounded-2xl p-8 shadow-2xl transform transition-all animate-slide-up border-t border-gray-700">
                        <div className="flex justify-between items-center mb-8">
                            <h3 className="text-2xl font-bold text-white">Log Dose Amount</h3>
                            <button onClick={() => setShowModal(false)} className="p-2 bg-gray-700 rounded-full text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="mb-8">
                            <div className="relative group">
                                <input
                                    type="number"
                                    value={amount}
                                    onChange={(e) => setAmount(e.target.value)}
                                    placeholder="0"
                                    autoFocus
                                    className="w-full bg-gray-900 border-2 border-blue-500/30 focus:border-blue-500 rounded-2xl py-6 px-6 text-5xl font-bold text-center text-white placeholder-gray-700 outline-none transition-all group-hover:border-blue-500/50"
                                />
                                <span className="absolute right-8 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-xl">mg</span>
                            </div>

                            {/* Quick Select Pills */}
                            <div className="flex gap-3 mt-6 justify-center flex-wrap">
                                {[50, 100, 150, 200].map(val => (
                                    <button
                                        key={val}
                                        onClick={() => setAmount(val.toString())}
                                        className="px-5 py-2.5 bg-gray-700 hover:bg-gray-600 hover:text-blue-300 rounded-full text-sm font-bold text-gray-300 transition-all border border-transparent hover:border-blue-500/30"
                                    >
                                        {val}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <button
                            onClick={handleLog}
                            disabled={!amount}
                            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:from-gray-700 disabled:to-gray-700 disabled:text-gray-500 text-white font-bold py-5 rounded-xl flex items-center justify-center gap-3 transition-all shadow-lg shadow-blue-900/30 active:scale-[0.98]"
                        >
                            <Check size={24} />
                            <span className="text-lg">Confirm Log</span>
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
