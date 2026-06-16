import React, { useState } from 'react';

const TransactionForm = ({ members, goals, onAddTransaction, onUpdateGoalProgress }) => {
  const [formData, setFormData] = useState({
    member: '',
    type: 'setoran',
    amount: '',
    amountDisplay: '',
    description: '',
    selectedGoal: ''
  });
  const [submitted, setSubmitted] = useState(false);

  // Function untuk format number ke rupiah
  const formatToRupiah = (num) => {
    if (!num) return '';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  // Function untuk ekstrak number dari format rupiah
  const parseRupiah = (str) => {
    return str.replace(/\./g, '');
  };

  const handleAmountChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Hapus karakter non-digit
    const formattedValue = formatToRupiah(value);
    setFormData({
      ...formData,
      amount: value,
      amountDisplay: formattedValue
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.member && formData.amount) {
      onAddTransaction({
        member: formData.member,
        type: formData.type,
        amount: parseFloat(formData.amount),
        description: formData.description,
        selectedGoal: formData.selectedGoal
      });
      // Jika ada goal yang dipilih, update goal progress
      if (formData.selectedGoal && formData.type === 'setoran') {
        onUpdateGoalProgress(parseInt(formData.selectedGoal), parseFloat(formData.amount));
      }
      setFormData({
        member: '',
        type: 'setoran',
        amount: '',
        description: '',
        selectedGoal: ''
      });
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Transaksi</h1>
        <p className="text-gray-600 mt-1">Tambah setoran atau penarikan anggota</p>
      </div>

      {/* Success Message */}
      {submitted && (
        <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded-lg">
          <p className="text-green-700 font-semibold">✓ Transaksi berhasil ditambahkan!</p>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Form Transaksi</h2>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Member Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Pilih Anggota</label>
              <select
                value={formData.member}
                onChange={(e) => setFormData({ ...formData, member: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">-- Pilih Anggota --</option>
                {members.map((member) => (
                  <option key={member.id} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Transaction Type */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Jenis Transaksi</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="setoran"
                    checked={formData.type === 'setoran'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700 font-medium">🟢 Setoran</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="radio"
                    name="type"
                    value="penarikan"
                    checked={formData.type === 'penarikan'}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700 font-medium">🔴 Penarikan</span>
                </label>
              </div>
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Jumlah (Rp)</label>
              <input
                type="text"
                value={formData.amountDisplay}
                onChange={handleAmountChange}
                placeholder="Masukkan jumlah"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
              />
              {formData.amount && (
                <p className="text-sm text-blue-600 mt-2">Rp {formData.amountDisplay}</p>
              )}
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Keterangan</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Masukkan keterangan transaksi"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              ></textarea>
            </div>

            {/* Goals Selection (only for setoran) */}
            {formData.type === 'setoran' && goals && goals.length > 0 && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Arahkan ke Goals (Opsional)</label>
                <select
                  value={formData.selectedGoal}
                  onChange={(e) => setFormData({ ...formData, selectedGoal: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">-- Tidak ke Goals --</option>
                  {goals.map((goal) => (
                    <option key={goal.id} value={goal.id}>
                      🎯 {goal.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold py-3 rounded-lg transition-all shadow-lg"
            >
              Tambah Transaksi
            </button>
          </form>
        </div>

        {/* Info Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 h-fit">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Informasi Anggota</h3>
          {formData.member ? (
            (() => {
              const selectedMember = members.find(m => m.name === formData.member);
              return selectedMember ? (
                <div className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Nama</p>
                    <p className="text-lg font-bold text-blue-600">{selectedMember.name}</p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <p className="text-sm text-gray-600">Saldo Saat Ini</p>
                    <p className="text-lg font-bold text-green-600">{formatCurrency(selectedMember.balance)}</p>
                  </div>
                  <div className="p-4 bg-indigo-50 rounded-lg">
                    <p className="text-sm text-gray-600">Email</p>
                    <p className="text-sm font-semibold text-indigo-600 break-all">{selectedMember.email}</p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <p className="text-sm text-gray-600">Bergabung</p>
                    <p className="text-sm font-semibold text-orange-600">{selectedMember.joinDate}</p>
                  </div>
                </div>
              ) : null;
            })()
          ) : (
            <div className="p-4 bg-gray-50 rounded-lg text-center">
              <p className="text-gray-500">Pilih anggota untuk melihat informasinya</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TransactionForm;
