import React, { useState } from 'react';

const TransactionHistory = ({ transactions, members, onDeleteTransaction }) => {
  const [filterType, setFilterType] = useState('all');
  const [filterMember, setFilterMember] = useState('all');

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const filteredTransactions = transactions.filter(t => {
    const typeMatch = filterType === 'all' || t.type === filterType;
    const memberMatch = filterMember === 'all' || t.member === filterMember;
    return typeMatch && memberMatch;
  });

  const sortedTransactions = [...filteredTransactions].sort((a, b) => 
    new Date(b.date) - new Date(a.date)
  );

  const totalSetoran = filteredTransactions
    .filter(t => t.type === 'setoran')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPenarikan = filteredTransactions
    .filter(t => t.type === 'penarikan')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Riwayat Transaksi</h1>
        <p className="text-gray-600 mt-1">Lihat semua transaksi yang telah dilakukan</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Filter Transaksi</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Transaksi</label>
            <select
              value={filterType}
              onChange={(e) => setFilterType(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Transaksi</option>
              <option value="setoran">Setoran</option>
              <option value="penarikan">Penarikan</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Anggota</label>
            <select
              value={filterMember}
              onChange={(e) => setFilterMember(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">Semua Anggota</option>
              {members.map((member) => (
                <option key={member.id} value={member.name}>
                  {member.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Total Transaksi</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{sortedTransactions.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Total Setoran</p>
          <p className="text-3xl font-bold text-green-600 mt-2">{formatCurrency(totalSetoran)}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Total Penarikan</p>
          <p className="text-3xl font-bold text-red-600 mt-2">{formatCurrency(totalPenarikan)}</p>
        </div>
      </div>

      {/* Transactions Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Tanggal</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Anggota</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Jenis</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Jumlah</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Keterangan</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {sortedTransactions.length === 0 ? (
                <tr>
                  <td colSpan="7" className="px-6 py-8 text-center text-gray-500">
                    Belum ada transaksi dengan filter yang dipilih.
                  </td>
                </tr>
              ) : (
                sortedTransactions.map((transaction, index) => (
                  <tr key={transaction.id} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{index + 1}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{transaction.date}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-gray-800">{transaction.member}</td>
                    <td className="px-6 py-4 text-sm">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        transaction.type === 'setoran'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-red-100 text-red-700'
                      }`}>
                        {transaction.type === 'setoran' ? '⬆️ Setoran' : '⬇️ Penarikan'}
                      </span>
                    </td>
                    <td className={`px-6 py-4 text-sm font-bold ${
                      transaction.type === 'setoran' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'setoran' ? '+' : '-'} {formatCurrency(transaction.amount)}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{transaction.description}</td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => onDeleteTransaction(transaction.id)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
                      >
                        🗑️ Hapus
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Export Info */}
      <div className="bg-blue-50 border-l-4 border-blue-600 p-4 rounded-lg">
        <p className="text-blue-700 font-semibold">💡 Tip: Gunakan filter di atas untuk melihat transaksi spesifik dan membuat laporan yang lebih detail.</p>
      </div>
    </div>
  );
};

export default TransactionHistory;
