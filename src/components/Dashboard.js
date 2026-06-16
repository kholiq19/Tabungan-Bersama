import React from 'react';

const Dashboard = ({ members, transactions, totalBalance, totalMembers, totalTransactions }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const totalSetoran = transactions
    .filter(t => t.type === 'setoran')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPenarikan = transactions
    .filter(t => t.type === 'penarikan')
    .reduce((sum, t) => sum + t.amount, 0);

  const topMembers = members.sort((a, b) => b.balance - a.balance).slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Header Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Balance Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Tabungan</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">{formatCurrency(totalBalance)}</p>
            </div>
            <div className="text-5xl opacity-20">💰</div>
          </div>
        </div>

        {/* Total Members Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Anggota</p>
              <p className="text-3xl font-bold text-green-600 mt-2">{totalMembers}</p>
            </div>
            <div className="text-5xl opacity-20">👥</div>
          </div>
        </div>

        {/* Total Setoran Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Setoran</p>
              <p className="text-3xl font-bold text-emerald-600 mt-2">{formatCurrency(totalSetoran)}</p>
            </div>
            <div className="text-5xl opacity-20">⬆️</div>
          </div>
        </div>

        {/* Total Penarikan Card */}
        <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm font-semibold">Total Penarikan</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">{formatCurrency(totalPenarikan)}</p>
            </div>
            <div className="text-5xl opacity-20">⬇️</div>
          </div>
        </div>
      </div>

      {/* Recent Transactions & Top Members */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Transactions */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Transaksi Terbaru</h2>
          <div className="space-y-3 max-h-80 overflow-y-auto">
            {transactions.slice(-5).reverse().map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <span className={`text-2xl ${transaction.type === 'setoran' ? '🟢' : '🔴'}`}></span>
                  <div>
                    <p className="font-semibold text-sm text-gray-800">{transaction.member}</p>
                    <p className="text-xs text-gray-500">{transaction.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-bold ${transaction.type === 'setoran' ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.type === 'setoran' ? '+' : '-'} {formatCurrency(transaction.amount)}
                  </p>
                  <p className="text-xs text-gray-500">{transaction.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Members */}
        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Top Penolong 🏆</h2>
          <div className="space-y-4">
            {topMembers.map((member, index) => (
              <div key={member.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {index === 0 ? '🥇' : index === 1 ? '🥈' : '🥉'}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{member.name}</p>
                    <p className="text-xs text-gray-500">Bergabung: {member.joinDate}</p>
                  </div>
                </div>
                <p className="font-bold text-lg text-blue-600">{formatCurrency(member.balance)}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
