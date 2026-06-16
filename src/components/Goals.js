import React, { useState } from 'react';

const Goals = ({ goals, members, onAddGoal, onDeleteGoal, onUpdateGoalProgress }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    targetAmount: '',
    targetAmountDisplay: '',
    targetDate: '',
    assignedMember: ''
  });

  // Function untuk format number ke rupiah
  const formatToRupiah = (num) => {
    if (!num) return '';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  };

  const handleTargetAmountChange = (e) => {
    let value = e.target.value.replace(/\D/g, ''); // Hapus karakter non-digit
    const formattedValue = formatToRupiah(value);
    setFormData({
      ...formData,
      targetAmount: value,
      targetAmountDisplay: formattedValue
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const calculateProgress = (goal) => {
    return goal.targetAmount > 0 ? Math.min((goal.currentAmount / goal.targetAmount) * 100, 100) : 0;
  };

  const daysRemaining = (targetDate) => {
    const today = new Date();
    const target = new Date(targetDate);
    const diffTime = target - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.title && formData.targetAmount && formData.targetDate) {
      onAddGoal({
        title: formData.title,
        description: formData.description,
        targetAmount: parseFloat(formData.targetAmount),
        targetDate: formData.targetDate,
        assignedMember: formData.assignedMember
      });
      setFormData({
        title: '',
        description: '',
        targetAmount: '',
        targetDate: '',
        assignedMember: ''
      });
      setShowForm(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Target & Goals</h1>
          <p className="text-gray-600 mt-1">Kelola target keuangan bersama</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg shadow-lg transition-colors"
        >
          {showForm ? '✕ Batal' : '+ Tambah Goals'}
        </button>
      </div>

      {/* Add Goal Form */}
      {showForm && (
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Form Tambah Goals</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nama Goals</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="Contoh: Goals Nikah, Goals Liburan, dll"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Deskripsi</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Deskripsi goals (opsional)"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
              />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Target Jumlah (Rp)</label>
                <input
                  type="text"
                  value={formData.targetAmountDisplay}
                  onChange={handleTargetAmountChange}
                  placeholder="Jumlah target"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-lg font-semibold"
                />
                {formData.targetAmount && (
                  <p className="text-sm text-blue-600 mt-1">Rp {formData.targetAmountDisplay}</p>
                )}
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Target Tanggal</label>
                <input
                  type="date"
                  value={formData.targetDate}
                  onChange={(e) => setFormData({ ...formData, targetDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Dipimpin Oleh (Opsional)</label>
              <select
                value={formData.assignedMember}
                onChange={(e) => setFormData({ ...formData, assignedMember: e.target.value })}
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
            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-colors"
            >
              Tambah Goals
            </button>
          </form>
        </div>
      )}

      {/* Goals List */}
      <div className="space-y-4">
        {goals.length === 0 ? (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500 text-lg">Belum ada goals. Silakan tambah goals baru.</p>
          </div>
        ) : (
          goals.map((goal) => (
            <div key={goal.id} className="bg-white rounded-lg shadow-lg p-6">
              {/* Goal Header */}
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-800">🎯 {goal.title}</h3>
                  {goal.description && (
                    <p className="text-gray-600 mt-1">{goal.description}</p>
                  )}
                </div>
                <button
                  onClick={() => onDeleteGoal(goal.id)}
                  className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition-colors"
                >
                  🗑️ Hapus
                </button>
              </div>

              {/* Goal Details */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-gray-600 text-xs font-semibold">TARGET JUMLAH</p>
                  <p className="text-lg font-bold text-blue-600 mt-1">{formatCurrency(goal.targetAmount)}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-gray-600 text-xs font-semibold">TERKUMPUL</p>
                  <p className="text-lg font-bold text-green-600 mt-1">{formatCurrency(goal.currentAmount)}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-gray-600 text-xs font-semibold">SISA</p>
                  <p className="text-lg font-bold text-purple-600 mt-1">{formatCurrency(goal.targetAmount - goal.currentAmount)}</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-semibold text-gray-700">Progress</span>
                  <span className="text-sm font-bold text-blue-600">{calculateProgress(goal).toFixed(1)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-300"
                    style={{ width: `${calculateProgress(goal)}%` }}
                  ></div>
                </div>
              </div>

              {/* Goal Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                <div>
                  <p className="text-gray-600 text-xs">TARGET TANGGAL</p>
                  <p className="font-semibold text-gray-800">{goal.targetDate}</p>
                  <p className={`text-xs mt-1 ${daysRemaining(goal.targetDate) > 0 ? 'text-orange-600' : 'text-red-600'}`}>
                    {daysRemaining(goal.targetDate) > 0 ? `${daysRemaining(goal.targetDate)} hari lagi` : 'Waktu habis!'}
                  </p>
                </div>
                {goal.assignedMember && (
                  <div>
                    <p className="text-gray-600 text-xs">DIPIMPIN OLEH</p>
                    <p className="font-semibold text-gray-800">👤 {goal.assignedMember}</p>
                  </div>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Summary */}
      {goals.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-gray-600 text-sm">Total Goals</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{goals.length}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-gray-600 text-sm">Total Target</p>
            <p className="text-3xl font-bold text-green-600 mt-2">{formatCurrency(goals.reduce((sum, g) => sum + g.targetAmount, 0))}</p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-4">
            <p className="text-gray-600 text-sm">Total Terkumpul</p>
            <p className="text-3xl font-bold text-indigo-600 mt-2">{formatCurrency(goals.reduce((sum, g) => sum + g.currentAmount, 0))}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Goals;
