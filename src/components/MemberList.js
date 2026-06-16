import React, { useState } from 'react';

const MemberList = ({ members, onAddMember, onDeleteMember }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email) {
      onAddMember(formData);
      setFormData({ name: '', email: '' });
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Daftar Anggota</h1>
          <p className="text-gray-600 mt-1">Kelola anggota tabungan bersama</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg transition-colors"
        >
          {showForm ? '✕ Batal' : '+ Tambah Anggota'}
        </button>
      </div>

      {/* Add Member Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Form Tambah Anggota</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Lengkap</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Masukkan nama lengkap"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="Masukkan email"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Tambah Anggota
            </button>
          </form>
        </div>
      )}

      {/* Members Table */}
      <div className="bg-white rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold">No</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Nama</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Email</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Saldo</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Bergabung</th>
                <th className="px-6 py-3 text-left text-sm font-semibold">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {members.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    Belum ada anggota. Silakan tambah anggota baru.
                  </td>
                </tr>
              ) : (
                members.map((member, index) => (
                  <tr key={member.id} className="border-t hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{index + 1}</td>
                    <td className="px-6 py-4 text-sm text-gray-700 font-semibold">{member.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{member.email}</td>
                    <td className="px-6 py-4 text-sm font-bold text-blue-600">{formatCurrency(member.balance)}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{member.joinDate}</td>
                    <td className="px-6 py-4 text-sm">
                      <button
                        onClick={() => onDeleteMember(member.id)}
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

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Total Anggota</p>
          <p className="text-3xl font-bold text-blue-600 mt-2">{members.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Rata-rata Saldo</p>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {formatCurrency(members.length > 0 ? members.reduce((sum, m) => sum + m.balance, 0) / members.length : 0)}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-4">
          <p className="text-gray-600 text-sm">Total Saldo Anggota</p>
          <p className="text-3xl font-bold text-indigo-600 mt-2">
            {formatCurrency(members.reduce((sum, m) => sum + m.balance, 0))}
          </p>
        </div>
      </div>
    </div>
  );
};

export default MemberList;
