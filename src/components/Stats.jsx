import React from 'react';
import { Activity, Calendar, Clock } from 'lucide-react';

export default function Stats({ logs }) {
    // Calculate stats
    const now = new Date();
    const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();

    // Start of week (Sunday)
    const tempDate = new Date(now);
    const day = tempDate.getDay();
    const diff = tempDate.getDate() - day;
    const startOfWeek = new Date(tempDate.setDate(diff)).setHours(0, 0, 0, 0);

    const dailyTotal = logs
        .filter(log => new Date(log.timestamp).getTime() >= startOfDay)
        .reduce((sum, log) => sum + log.amount, 0);

    const weeklyTotal = logs
        .filter(log => new Date(log.timestamp).getTime() >= startOfWeek)
        .reduce((sum, log) => sum + log.amount, 0);

    return (
        <div className="p-6 animate-fade-in pb-24">
            <h1 className="text-3xl font-bold text-blue-400 mb-6">Statistics</h1>

            <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-gray-800 p-5 rounded-2xl border border-gray-700 shadow-lg">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-1 font-bold">Today</div>
                    <div className="text-3xl font-bold text-white">{dailyTotal}<span className="text-sm text-gray-500 ml-1">mg</span></div>
                </div>
                <div className="bg-gray-800 p-5 rounded-2xl border border-gray-700 shadow-lg">
                    <div className="text-gray-400 text-xs uppercase tracking-wider mb-1 font-bold">This Week</div>
                    <div className="text-3xl font-bold text-white">{weeklyTotal}<span className="text-sm text-gray-500 ml-1">mg</span></div>
                </div>
            </div>

            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-white">
                <Activity size={20} className="text-blue-400" /> Recent Logs
            </h2>

            <div className="space-y-3">
                {logs.length === 0 ? (
                    <div className="text-center py-10 text-gray-500 bg-gray-800/50 rounded-xl border border-gray-700/50 border-dashed">
                        No logs recorded yet
                    </div>
                ) : (
                    logs.map(log => (
                        <div key={log.id} className="bg-gray-800 p-4 rounded-xl border border-gray-700 flex justify-between items-center shadow-sm hover:bg-gray-750 transition-colors">
                            <div>
                                <div className="text-white font-bold text-xl">{log.amount} <span className="text-sm text-gray-500 font-normal">mg</span></div>
                                <div className="flex items-center text-gray-400 text-xs mt-1 font-medium">
                                    <Calendar size={10} className="mr-1" />
                                    <span className="mr-2">{new Date(log.timestamp).toLocaleDateString()}</span>
                                    <Clock size={10} className="mr-1" />
                                    <span>{new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                </div>
                            </div>
                            <div className="text-gray-400 text-xs bg-gray-900 px-3 py-1.5 rounded-full font-medium border border-gray-700">
                                {log.location || 'Home'}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
