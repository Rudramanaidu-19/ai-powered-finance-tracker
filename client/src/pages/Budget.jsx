
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
  fetchBudget,
  setBudget,
  updateBudget
} from '../redux/budgetSlice';

import { fetchTransactions } from '../redux/transactionSlice';
import API from '../services/api';
import Navbar from '../components/Navbar';

function Budget() {
  const dispatch = useDispatch();

  const { budget, loading, error } = useSelector(
    (state) => state.budget
  );

  const { transactions = [] } = useSelector(
    (state) => state.transactions
  );

  const [monthlyBudget, setMonthlyBudget] = useState('');
  const [food, setFood] = useState('');
  const [transport, setTransport] = useState('');

  const [budgetHistory, setBudgetHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState('');

  useEffect(() => {
    dispatch(fetchBudget());
    dispatch(fetchTransactions({ page: 1, limit: 100 }));
  }, [dispatch]);

  const loadBudgetHistory = async () => {
    try {
      setHistoryLoading(true);
      setHistoryError('');

      const response = await API.get('/budget/history');

      setBudgetHistory(response.data.data || []);
    } catch (err) {
      console.error('Failed to fetch budget history:', err);

      setHistoryError(
        err.response?.data?.message ||
        'Unable to load budget history'
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    loadBudgetHistory();
  }, []);

  useEffect(() => {
    if (budget) {
      setMonthlyBudget(budget.monthlyBudget || '');

      const categories = budget.categoryBudgets || [];

      setFood(
        categories.find((item) => item.category === 'Food')?.limit || ''
      );

      setTransport(
        categories.find((item) => item.category === 'Transport')?.limit || ''
      );
    }
  }, [budget]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const budgetData = {
      monthlyBudget: Number(monthlyBudget),
      categoryBudgets: [
        {
          category: 'Food',
          limit: Number(food)
        },
        {
          category: 'Transport',
          limit: Number(transport)
        }
      ]
    };

    try {
      if (budget?._id) {
        await dispatch(updateBudget(budgetData)).unwrap();
      } else {
        await dispatch(setBudget(budgetData)).unwrap();
      }

      alert('Budget saved successfully!');

      await dispatch(fetchBudget()).unwrap();
      await loadBudgetHistory();

    } catch (err) {
      console.error('Budget saving failed:', err);
    }
  };

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  const formatDate = (date) =>
    new Date(date).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

  // Current month expenses only
  const currentMonthTransactions = transactions.filter((item) => {
    if (item.type !== 'expense') return false;

    const date = new Date(
      item.transactionDate || item.date || item.createdAt
    );

    const now = new Date();

    return (
      date.getMonth() === now.getMonth() &&
      date.getFullYear() === now.getFullYear()
    );
  });

  const totalSpent = currentMonthTransactions.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const monthlyLimit = Number(budget?.monthlyBudget || 0);
  const remaining = monthlyLimit - totalSpent;

  const getCategorySpent = (category) =>
    currentMonthTransactions
      .filter(
        (item) =>
          item.category?.toLowerCase() === category.toLowerCase()
      )
      .reduce((sum, item) => sum + Number(item.amount || 0), 0);

  const getProgress = (spent, limit) => {
    if (!limit || limit <= 0) return 0;

    return Math.min((spent / limit) * 100, 100);
  };

  const categoryCards = [
    {
      name: 'Food',
      limit: Number(food || 0),
      spent: getCategorySpent('Food'),
      icon: '🍔',
      color: 'bg-orange-400',
      text: 'text-orange-400',
      background: 'from-orange-500/20 to-orange-500/5',
      border: 'border-orange-500/20'
    },
    {
      name: 'Transport',
      limit: Number(transport || 0),
      spent: getCategorySpent('Transport'),
      icon: '🚗',
      color: 'bg-cyan-400',
      text: 'text-cyan-400',
      background: 'from-cyan-500/20 to-cyan-500/5',
      border: 'border-cyan-500/20'
    }
  ];

  const inputStyle =
    'w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20 placeholder-gray-600';

  return (
    <div className="min-h-screen bg-[#080D1A] text-gray-100">

      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="mb-8">
          <p className="text-cyan-400 text-sm font-semibold tracking-[3px]">
            FINANCIAL PLANNING
          </p>

          <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
            Budget Management
          </h1>

          <p className="text-gray-400 mt-2">
            Plan your spending and stay in control of your money.
          </p>
        </div>

        {/* Main Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

          <div className="relative overflow-hidden bg-gradient-to-br from-purple-500/20 to-purple-500/5 border border-purple-500/20 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="text-gray-400 text-sm">
              Monthly Budget
            </div>

            <h2 className="text-3xl font-bold text-purple-400 mt-4">
              {formatAmount(monthlyLimit)}
            </h2>

            <p className="text-gray-500 text-xs mt-3">
              Your monthly spending limit
            </p>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-rose-500/20 to-rose-500/5 border border-rose-500/20 rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2">
            <div className="text-gray-400 text-sm">
              Total Spent
            </div>

            <h2 className="text-3xl font-bold text-rose-400 mt-4">
              {formatAmount(totalSpent)}
            </h2>

            <p className="text-gray-500 text-xs mt-3">
              Expenses recorded this month
            </p>
          </div>

          <div className={`relative overflow-hidden bg-gradient-to-br ${
            remaining >= 0
              ? 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/20'
              : 'from-rose-500/20 to-rose-500/5 border-rose-500/20'
          } border rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2`}>
            <div className="text-gray-400 text-sm">
              {remaining >= 0 ? 'Remaining Budget' : 'Budget Exceeded'}
            </div>

            <h2 className={`text-3xl font-bold mt-4 ${
              remaining >= 0 ? 'text-emerald-400' : 'text-rose-400'
            }`}>
              {formatAmount(Math.abs(remaining))}
            </h2>

            <p className="text-gray-500 text-xs mt-3">
              {remaining >= 0
                ? 'Available to spend this month'
                : 'Amount above your monthly limit'}
            </p>
          </div>

        </div>

        {/* Monthly Progress */}
        <section className="mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-6 sm:p-8 shadow-xl">

          <div className="flex justify-between items-center gap-3 mb-5">
            <div>
              <h2 className="text-xl font-bold">
                Monthly Spending Progress
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Your current monthly budget usage
              </p>
            </div>

            <span className="text-cyan-400 font-bold text-lg">
              {monthlyLimit > 0
                ? `${Math.round((totalSpent / monthlyLimit) * 100)}%`
                : '0%'}
            </span>
          </div>

          <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ${
                remaining < 0
                  ? 'bg-gradient-to-r from-rose-500 to-red-400'
                  : 'bg-gradient-to-r from-purple-500 to-cyan-400'
              }`}
              style={{
                width: `${Math.min(getProgress(totalSpent, monthlyLimit), 100)}%`
              }}
            />
          </div>

          <div className="flex justify-between text-sm text-gray-400 mt-3">
            <span>{formatAmount(totalSpent)} spent</span>
            <span>{formatAmount(monthlyLimit)} limit</span>
          </div>

        </section>

        {/* Category Budgets */}
        <section className="mt-8">

          <h2 className="text-xl sm:text-2xl font-bold mb-5">
            Category-wise Spending
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {categoryCards.map((item) => {
              const percentage = getProgress(item.spent, item.limit);

              return (
                <div
                  key={item.name}
                  className={`bg-gradient-to-br ${item.background} border ${item.border} rounded-2xl p-6 shadow-xl transition-all duration-300 hover:-translate-y-2`}
                >
                  <div className="flex justify-between items-center">

                    <div className="flex items-center gap-3">
                      <div className="text-3xl">
                        {item.icon}
                      </div>

                      <div>
                        <h3 className="font-bold text-lg">
                          {item.name}
                        </h3>

                        <p className="text-gray-400 text-xs">
                          Category budget
                        </p>
                      </div>
                    </div>

                    <span className={`font-bold ${item.text}`}>
                      {Math.round(percentage)}%
                    </span>

                  </div>

                  <div className="mt-6 flex justify-between text-sm">
                    <span className="text-gray-400">
                      Spent: {formatAmount(item.spent)}
                    </span>

                    <span className="text-gray-300">
                      Limit: {formatAmount(item.limit)}
                    </span>
                  </div>

                  <div className="w-full h-3 bg-gray-900/70 rounded-full overflow-hidden mt-3">
                    <div
                      className={`h-full rounded-full transition-all duration-1000 ${item.color}`}
                      style={{ width: `${percentage}%` }}
                    />
                  </div>

                  <p className={`text-sm mt-4 ${
                    item.limit > 0 && item.spent > item.limit
                      ? 'text-rose-400'
                      : 'text-gray-400'
                  }`}>
                    {item.limit > 0 && item.spent > item.limit
                      ? `Over budget by ${formatAmount(item.spent - item.limit)}`
                      : `Remaining: ${formatAmount(Math.max(item.limit - item.spent, 0))}`}
                  </p>
                </div>
              );
            })}

          </div>

        </section>

        {/* Budget Form */}
        <section className="relative mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-5 sm:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.4)]">

          <div className="absolute top-0 left-10 right-10 h-px bg-gradient-to-r from-transparent via-purple-500 to-transparent" />

          <div className="mb-7">
            <h2 className="text-xl sm:text-2xl font-bold">
              Set Your Budget
            </h2>

            <p className="text-gray-400 text-sm mt-2">
              Configure your monthly and category spending limits.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Monthly Budget (₹)
              </label>

              <input
                type="number"
                min="0"
                step="0.01"
                value={monthlyBudget}
                onChange={(e) => setMonthlyBudget(e.target.value)}
                className={inputStyle}
                placeholder="Enter monthly budget"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Food Budget (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={food}
                  onChange={(e) => setFood(e.target.value)}
                  className={inputStyle}
                  placeholder="Enter food budget"
                  required
                />
              </div>

              <div>
                <label className="block text-gray-300 text-sm mb-2">
                  Transport Budget (₹)
                </label>

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={transport}
                  onChange={(e) => setTransport(e.target.value)}
                  className={inputStyle}
                  placeholder="Enter transport budget"
                  required
                />
              </div>

            </div>

            {error && (
              <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full p-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/20 hover:shadow-cyan-500/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-50"
            >
              {loading ? 'Saving Budget...' : 'Save Budget'}
            </button>

          </form>

        </section>

        {/* Budget History */}
        <section className="mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-5 sm:p-8 shadow-xl">

          <div className="flex flex-wrap justify-between items-center gap-3 mb-7">

            <div>
              <h2 className="text-xl sm:text-2xl font-bold">
                Budget History
              </h2>

              <p className="text-gray-400 text-sm mt-1">
                Review your previously saved budgets
              </p>
            </div>

            <button
              type="button"
              onClick={loadBudgetHistory}
              disabled={historyLoading}
              className="px-5 py-2 rounded-xl bg-purple-500/10 text-purple-300 border border-purple-500/30 hover:bg-purple-500/20 transition disabled:opacity-50"
            >
              {historyLoading ? 'Refreshing...' : '↻ Refresh'}
            </button>

          </div>

          {historyError && (
            <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl mb-4">
              {historyError}
            </div>
          )}

          {historyLoading && budgetHistory.length === 0 && (
            <p className="text-gray-400 py-5 text-center">
              Loading budget history...
            </p>
          )}

          {!historyLoading &&
            !historyError &&
            budgetHistory.length === 0 && (
              <div className="text-center py-12 bg-[#0B1222] rounded-2xl border border-gray-800">
                <div className="text-4xl mb-3">📊</div>

                <p className="text-gray-300 font-semibold">
                  No Budget History Yet
                </p>

                <p className="text-gray-500 text-sm mt-2">
                  Save your first budget to see it here.
                </p>
              </div>
            )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            {budgetHistory.map((item) => (
              <div
                key={item._id}
                className="bg-[#0B1222] border border-gray-800 rounded-2xl p-5 shadow-lg hover:border-purple-500/40 hover:-translate-y-1 transition-all duration-300"
              >

                <div className="flex justify-between items-center gap-2 mb-4">

                  <h3 className="font-semibold text-gray-200">
                    Monthly Budget
                  </h3>

                  <span className="text-xs text-gray-500">
                    {formatDate(item.savedAt)}
                  </span>

                </div>

                <h2 className="text-2xl font-bold text-purple-400 mb-4">
                  {formatAmount(item.monthlyBudget)}
                </h2>

                <div className="space-y-3">

                  {(item.categoryBudgets || []).map((category, index) => (
                    <div
                      key={`${item._id}-${index}`}
                      className="flex justify-between items-center text-sm border-t border-gray-800 pt-3"
                    >
                      <span className="text-gray-400">
                        {category.category}
                      </span>

                      <span className="text-cyan-400 font-semibold">
                        {formatAmount(category.limit)}
                      </span>
                    </div>
                  ))}

                </div>

              </div>
            ))}

          </div>

        </section>

        <footer className="text-center text-gray-600 text-sm py-8">
          AI-Powered Finance Tracker · Budget Management
        </footer>

      </main>
    </div>
  );
}

export default Budget;
