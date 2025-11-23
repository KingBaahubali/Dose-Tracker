import React, { useState } from 'react';
import Layout from './components/Layout';
import Home from './components/Home';
import Inventory from './components/Inventory';
import Stats from './components/Stats';
import { useStorage } from './hooks/useStorage';

function App() {
  const [activeTab, setActiveTab] = useState('log');
  const { inventory, logs, addInventory, logDose } = useStorage();

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'log' && <Home inventory={inventory} logDose={logDose} />}
      {activeTab === 'inventory' && <Inventory inventory={inventory} addInventory={addInventory} />}
      {activeTab === 'stats' && <Stats logs={logs} />}
    </Layout>
  );
}

export default App;
