import React from 'react';

const Navbar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: '📊 Dashboard' },
    { id: 'members', label: '👥 Anggota' },
    { id: 'transaction', label: '➕ Transaksi' },
    { id: 'history', label: '📋 Riwayat' },
    { id: 'goals', label: '🎯 Goals' },
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-2">
            <span className="text-3xl">🏦</span>
            <h1 className="text-2xl font-bold text-white">Tabungan Bersama</h1>
          </div>
          
          <div className="flex gap-1 bg-white bg-opacity-20 rounded-lg p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-md transition-all font-semibold text-sm md:text-base ${
                  activeTab === tab.id
                    ? 'bg-white text-blue-600 shadow-lg'
                    : 'text-white hover:bg-white hover:bg-opacity-10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
