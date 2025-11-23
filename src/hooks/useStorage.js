import { useState, useEffect } from 'react';

const STORAGE_KEY = 'dose-tracker-data';

const initialData = {
    inventory: 0, // total mg
    logs: [], // { id, timestamp, amount, location }
};

export function useStorage() {
    const [data, setData] = useState(() => {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            return saved ? JSON.parse(saved) : initialData;
        } catch (e) {
            console.error('Failed to load data', e);
            return initialData;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        } catch (e) {
            console.error('Failed to save data', e);
        }
    }, [data]);

    const addInventory = (amount) => {
        setData(prev => ({
            ...prev,
            inventory: prev.inventory + amount
        }));
    };

    const logDose = (amount, location = '') => {
        const newLog = {
            id: Date.now().toString(),
            timestamp: new Date().toISOString(),
            amount,
            location
        };

        setData(prev => ({
            ...prev,
            inventory: Math.max(0, prev.inventory - amount),
            logs: [newLog, ...prev.logs]
        }));
    };

    return {
        inventory: data.inventory,
        logs: data.logs,
        addInventory,
        logDose
    };
}
