
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchTransactions,
  createTransaction,
  deleteTransaction
} from '../redux/transactionSlice';

import Navbar from '../components/Navbar';

function Transactions() {
  const dispatch = useDispatch();

  const { transactions = [], loading, error } = useSelector(
    (state) => state.transactions
  );

  const [formData, setFormData] = useState({
    type: 'expense',
    amount: '',
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });

  useEffect(() => {
    dispatch(fetchTransactions({ page: 1, limit: 100 }));
  }, [dispatch]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const result = await dispatch(
      createTransaction({
        type: formData.type,
        title: formData.description,
        amount: Number(formData.amount),
        category: formData.category,
        date: formData.date
      })
    );

    if (createTransaction.fulfilled.match(result)) {
      setFormData({
        type: 'expense',
        amount: '',
        category: '',
        description: '',
        date: new Date().toISOString().split('T')[0]
      });

      dispatch(fetchTransactions({ page: 1, limit: 100 }));
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) {
      dispatch(deleteTransaction(id));
    }
  };

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const balance = income - expenses;

  const sortedTransactions = [...transactions].sort(
    (a, b) =>
      new Date(b.transactionDate || b.date || b.createdAt || 0) -
      new Date(a.transactionDate || a.date || a.createdAt || 0)
  );

  const inputStyle =
    'w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 placeholder-gray-600';

  const summaryCards = [
    {
      title: 'Total Income',
      amount: income,
      icon: '↗',
      color: 'text-emerald-400',
      background: 'from-emerald-500/20 to-emerald-500/5',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: '↘',
      color: 'text-rose-400',
      background: 'from-rose-500/20 to-rose-500/5',
      border: 'border-rose-500/20'
    },
    {
      title: 'Net Balance',
      amount: balance,
      icon: '₹',
      color: balance >= 0 ? 'text-cyan-400' : 'text-rose-400',
      background: 'from-cyan-500/20 to-blue-500/5',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Total Transactions',
      amount: transactions.length,
      icon: '⇄',
      color: 'text-purple-400',
      background: 'from-purple-500/20 to-purple-500/5',
      border: 'border-purple-500/20',
      isCount: true
    }
  ];

  return (
    <div className="min-h-screen bg-[#080D1A] text-gray-100 overflow-hidden">

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px]">
            MONEY MANAGEMENT
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
            Transactions
          </h1>

          <p className="text-gray-400 mt-2">
            Manage your income and expenses in one place.
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

          {summaryCards.map((card) => (
            <div
              key={card.title}
              className={`relative overflow-hidden bg-gradient-to-br ${card.background} border ${card.border} rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl`}
            >
              <div className="absolute -right-5 -top-5 w-28 h-28 rounded-full bg-white/5 blur-xl" />

              <div className="relative flex justify-between items-center">
                <p className="text-gray-400 text-sm">
                  {card.title}
                </p>

                <span className={`text-3xl ${card.color}`}>
                  {card.icon}
                </span>
              </div>

              <h2 className={`relative text-2xl sm:text-3xl font-bold mt-5 ${card.color}`}>
                {card.isCount
                  ? card.amount.toLocaleString('en-IN')
                  : formatAmount(card.amount)}
              </h2>

              <p className="relative text-gray-500 text-xs mt-3">
                Transaction overview
              </p>
            </div>
          ))}

        </div>

        {/* Add Transaction */}
        <section className="relative mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-5 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

          <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

          <div className="mb-7">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center text-2xl shadow-lg shadow-purple-500/20">
                +
              </div>

              <div>
                <h2 className="text-xl sm:text-2xl font-bold">
                  Add New Transaction
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  Record your income or expenses
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            {/* Transaction Type */}
            <div className="mb-6">
              <label className="block text-gray-300 text-sm font-medium mb-3">
                Transaction Type
              </label>

              <div className="grid grid-cols-2 gap-4">

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, type: 'expense' })
                  }
                  className={`p-4 rounded-xl border font-semibold transition-all duration-300 ${
                    formData.type === 'expense'
                      ? 'bg-rose-500/15 border-rose-400 text-rose-400 shadow-lg shadow-rose-500/10 -translate-y-1'
                      : 'bg-[#0B1222] border-gray-700 text-gray-400 hover:border-rose-400/50'
                  }`}
                >
                  ↗ Expense
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setFormData({ ...formData, type: 'income' })
                  }
                  className={`p-4 rounded-xl border font-semibold transition-all duration-300 ${
                    formData.type === 'income'
                      ? 'bg-emerald-500/15 border-emerald-400 text-emerald-400 shadow-lg shadow-emerald-500/10 -translate-y-1'
                      : 'bg-[#0B1222] border-gray-700 text-gray-400 hover:border-emerald-400/50'
                  }`}
                >
                  ↙ Income
                </button>

              </div>
            </div>

            {/* Form Fields */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Amount (₹)
                </label>

                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  min="0.01"
                  step="0.01"
                  value={formData.amount}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  placeholder="e.g. Food, Salary, Travel"
                  value={formData.category}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Description
                </label>

                <input
                  type="text"
                  name="description"
                  placeholder="Enter transaction details"
                  value={formData.description}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Transaction Date
                </label>

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className={inputStyle}
                  required
                />
              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="mt-5 bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-sm">
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-7 p-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/20 hover:shadow-cyan-500/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Adding Transaction...' : '+ Add Transaction'}
            </button>

          </form>
        </section>

        {/* Transaction History */}
        <section className="mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-5 sm:p-8 shadow-xl">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-7">

            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Transaction History
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                View and manage your financial activity
              </p>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/20 text-purple-300 px-4 py-2 rounded-xl text-sm">
              {transactions.length} Records
            </div>

          </div>

          {loading && transactions.length === 0 ? (
            <div className="text-center py-12 text-cyan-400">
              Loading transactions...
            </div>
          ) : transactions.length === 0 ? (

            <div className="text-center py-14 bg-[#0B1222] rounded-2xl border border-gray-800">
              <div className="text-5xl mb-4">⇄</div>

              <h3 className="text-lg font-semibold text-gray-300">
                No Transactions Found
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                Add your first transaction to see it here.
              </p>
            </div>

          ) : (

            <>
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left">

                  <thead>
                    <tr className="border-b border-gray-700 text-gray-400 text-sm">
                      <th className="py-4 px-3 font-medium">Transaction</th>
                      <th className="py-4 px-3 font-medium">Category</th>
                      <th className="py-4 px-3 font-medium">Date</th>
                      <th className="py-4 px-3 font-medium">Type</th>
                      <th className="py-4 px-3 font-medium">Amount</th>
                      <th className="py-4 px-3 font-medium text-right">Action</th>
                    </tr>
                  </thead>

                  <tbody>
                    {sortedTransactions.map((item) => (
                      <tr
                        key={item._id}
                        className="border-b border-gray-800 hover:bg-white/[0.03] transition duration-300"
                      >
                        <td className="py-5 px-3 font-semibold text-gray-200">
                          {item.title || item.description || 'Transaction'}
                        </td>

                        <td className="py-5 px-3 text-gray-400">
                          {item.category || 'Other'}
                        </td>

                        <td className="py-5 px-3 text-gray-400 text-sm">
                          {(item.transactionDate || item.date || item.createdAt || '').toString().split('T')[0] || '—'}
                        </td>

                        <td className="py-5 px-3">
                          <span className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                            item.type === 'income'
                              ? 'bg-emerald-500/10 text-emerald-400'
                              : 'bg-rose-500/10 text-rose-400'
                          }`}>
                            {item.type}
                          </span>
                        </td>

                        <td className={`py-5 px-3 font-bold ${
                          item.type === 'income'
                            ? 'text-emerald-400'
                            : 'text-rose-400'
                        }`}>
                          {item.type === 'income' ? '+' : '-'}
                          {formatAmount(item.amount)}
                        </td>

                        <td className="py-5 px-3 text-right">
                          <button
                            onClick={() => handleDelete(item._id)}
                            className="px-4 py-2 rounded-lg bg-rose-500/10 text-rose-400 border border-rose-500/20 hover:bg-rose-500 hover:text-white hover:-translate-y-1 transition-all duration-300"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>

                </table>
              </div>

              {/* Mobile Transaction Cards */}
              <div className="md:hidden space-y-4">
                {sortedTransactions.map((item) => (
                  <div
                    key={item._id}
                    className="bg-[#0B1222] border border-gray-800 rounded-2xl p-4 shadow-lg hover:border-gray-600 transition"
                  >
                    <div className="flex justify-between items-start gap-3">

                      <div className="min-w-0">
                        <h3 className="font-semibold text-gray-200 break-words">
                          {item.title || item.description || 'Transaction'}
                        </h3>

                        <p className="text-gray-500 text-sm mt-1">
                          {item.category || 'Other'}
                        </p>

                        <p className="text-gray-500 text-xs mt-2">
                          {(item.transactionDate || item.date || item.createdAt || '').toString().split('T')[0] || '—'}
                        </p>
                      </div>

                      <p className={`font-bold whitespace-nowrap ${
                        item.type === 'income'
                          ? 'text-emerald-400'
                          : 'text-rose-400'
                      }`}>
                        {item.type === 'income' ? '+' : '-'}
                        {formatAmount(item.amount)}
                      </p>

                    </div>

                    <div className="flex justify-between items-center mt-4 pt-3 border-t border-gray-800">

                      <span className={`text-xs font-semibold px-3 py-1 rounded-lg ${
                        item.type === 'income'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {item.type}
                      </span>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="text-rose-400 text-sm font-medium hover:text-rose-300 transition"
                      >
                        Delete
                      </button>

                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

        </section>

        <footer className="text-center text-gray-600 text-sm py-8">
          AI-Powered Finance Tracker · Transaction Management
        </footer>

      </main>
    </div>
  );
}

export default Transactions;
