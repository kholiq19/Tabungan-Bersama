import React, { useState, useEffect } from 'react';
import './index.css';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import MemberList from './components/MemberList';
import TransactionForm from './components/TransactionForm';
import TransactionHistory from './components/TransactionHistory';
import Goals from './components/Goals';
import { memberAPI, transactionAPI, goalAPI } from './services/api';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [members, setMembers] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [goals, setGoals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all data on component mount
  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    try {
      setLoading(true);
      const [membersData, transactionsData, goalsData] = await Promise.all([
        memberAPI.getAll(),
        transactionAPI.getAll(),
        goalAPI.getAll()
      ]);
      setMembers(membersData);
      setTransactions(transactionsData);
      setGoals(goalsData);
      setError(null);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Gagal terhubung ke server. Pastikan backend sudah running!');
    } finally {
      setLoading(false);
    }
  };

  const handleAddMember = async (newMember) => {
    try {
      await memberAPI.create(newMember);
      await fetchAllData(); // Refresh data
    } catch (err) {
      console.error('Error adding member:', err);
      setError('Gagal menambah anggota');
    }
  };

  const handleAddTransaction = async (newTransaction) => {
    try {
      await transactionAPI.create(newTransaction);
      await fetchAllData(); // Refresh data
    } catch (err) {
      console.error('Error adding transaction:', err);
      setError('Gagal menambah transaksi');
    }
  };

  const handleDeleteMember = async (memberId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus anggota ini?')) {
      try {
        await memberAPI.delete(memberId);
        await fetchAllData(); // Refresh data
      } catch (err) {
        console.error('Error deleting member:', err);
        setError('Gagal menghapus anggota');
      }
    }
  };

  const handleDeleteTransaction = async (transactionId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus transaksi ini?')) {
      try {
        await transactionAPI.delete(transactionId);
        await fetchAllData(); // Refresh data
      } catch (err) {
        console.error('Error deleting transaction:', err);
        setError('Gagal menghapus transaksi');
      }
    }
  };

  const handleAddGoal = async (newGoal) => {
    try {
      await goalAPI.create(newGoal);
      await fetchAllData(); // Refresh data
    } catch (err) {
      console.error('Error adding goal:', err);
      setError('Gagal menambah goals');
    }
  };

  const handleDeleteGoal = async (goalId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus goals ini?')) {
      try {
        await goalAPI.delete(goalId);
        await fetchAllData(); // Refresh data
      } catch (err) {
        console.error('Error deleting goal:', err);
        setError('Gagal menghapus goals');
      }
    }
  };

  const handleUpdateGoalProgress = async (goalId, amount) => {
    try {
      await goalAPI.updateProgress(goalId, amount);
      await fetchAllData(); // Refresh data
    } catch (err) {
      console.error('Error updating goal progress:', err);
      setError('Gagal update goals');
    }
  };

  const totalBalance = members.reduce((sum, member) => sum + member.balance, 0);
  const totalMembers = members.length;
  const totalTransactions = transactions.length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl font-bold text-gray-800">Loading...</p>
          <p className="text-gray-600 mt-2">Menghubungkan ke backend...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      {error && (
        <div className="container mx-auto px-4 mt-4">
          <div className="bg-red-50 border-l-4 border-red-600 p-4 rounded-lg">
            <p className="text-red-700 font-semibold">⚠️ {error}</p>
          </div>
        </div>
      )}
      
      <div className="container mx-auto px-4 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard 
            members={members} 
            transactions={transactions} 
            totalBalance={totalBalance}
            totalMembers={totalMembers}
            totalTransactions={totalTransactions}
          />
        )}
        {activeTab === 'members' && (
          <MemberList 
            members={members} 
            onAddMember={handleAddMember}
            onDeleteMember={handleDeleteMember}
          />
        )}
        {activeTab === 'transaction' && (
          <TransactionForm 
            members={members}
            goals={goals}
            onAddTransaction={handleAddTransaction}
            onUpdateGoalProgress={handleUpdateGoalProgress}
          />
        )}
        {activeTab === 'history' && (
          <TransactionHistory 
            transactions={transactions}
            members={members}
            onDeleteTransaction={handleDeleteTransaction}
          />
        )}
        {activeTab === 'goals' && (
          <Goals
            goals={goals}
            members={members}
            onAddGoal={handleAddGoal}
            onDeleteGoal={handleDeleteGoal}
            onUpdateGoalProgress={handleUpdateGoalProgress}
          />
        )}
      </div>
    </div>
  );
}

export default App;
