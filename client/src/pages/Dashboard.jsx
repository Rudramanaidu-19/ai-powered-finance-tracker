
import { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchTransactions
} from '../redux/transactionSlice';
import { fetchBudget } from '../redux/budgetSlice';
import { fetchInsights } from '../redux/insightsSlice';
import Navbar from '../components/Navbar';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend
} from 'recharts';

const COLORS = [
  '#8B5CF6',
  '#06B6D4',
  '#F59E0B',
  '#EC4899',
  '#10B981',
  '#F97316'
];

function Dashboard() {
  const dispatch = useDispatch();

  const { transactions = [] } = useSelector(
    (state) => state.transactions
  );

  const { budget } = useSelector(
    (state) => state.budget
  );

  const { insights = [] } = useSelector(
    (state) => state.insights
  );

  useEffect(() => {
    dispatch(fetchTransactions());
    dispatch(fetchBudget());
    dispatch(fetchInsights());
  }, [dispatch]);

  const income = transactions
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const expenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + Number(item.amount || 0), 0);

  const balance = income - expenses;
  const monthlyBudget = Number(budget?.monthlyBudget || 0);
  const budgetUsed = monthlyBudget > 0
    ? Math.min((expenses / monthlyBudget) * 100, 100)
    : 0;

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  // Monthly income and expense chart
  const monthlyData = useMemo(() => {
    const months = [];

    for (let i = 5; i >= 0; i--) {
      const date = new Date();
      date.setDate(1);
      date.setMonth(date.getMonth() - i);

      const month = date.getMonth();
      const year = date.getFullYear();

      const monthTransactions = transactions.filter((item) => {
        const transactionDate = new Date(
          item.transactionDate || item.createdAt
        );

        return (
          transactionDate.getMonth() === month &&
          transactionDate.getFullYear() === year
        );
      });

      months.push({
        month: date.toLocaleString('en-IN', { month: 'short' }),
        income: monthTransactions
          .filter((item) => item.type === 'income')
          .reduce((sum, item) => sum + Number(item.amount || 0), 0),
        expenses: monthTransactions
          .filter((item) => item.type === 'expense')
          .reduce((sum, item) => sum + Number(item.amount || 0), 0)
      });
    }

    return months;
  }, [transactions]);

  // Category expense chart
  const categoryData = useMemo(() => {
    const categoryTotals = {};

    transactions
      .filter((item) => item.type === 'expense')
      .forEach((item) => {
        const category = item.category || 'Other';
        categoryTotals[category] =
          (categoryTotals[category] || 0) + Number(item.amount || 0);
      });

    return Object.entries(categoryTotals).map(([name, value]) => ({
      name,
      value
    }));
  }, [transactions]);

  const categoryBudgets = Array.isArray(budget?.categoryBudgets)
    ? budget.categoryBudgets
    : [];

  const insightsList = Array.isArray(insights)
    ? insights
    : insights?.insights || [];

  const recentTransactions = [...transactions]
    .sort((a, b) =>
      new Date(b.transactionDate || b.createdAt || 0) -
      new Date(a.transactionDate || a.createdAt || 0)
    )
    .slice(0, 5);

  const cards = [
    {
      title: 'Total Income',
      amount: income,
      icon: '↗',
      color: 'text-emerald-400',
      bg: 'from-emerald-500/20 to-emerald-500/5'
    },
    {
      title: 'Total Expenses',
      amount: expenses,
      icon: '↘',
      color: 'text-rose-400',
      bg: 'from-rose-500/20 to-rose-500/5'
    },
    {
      title: 'Current Balance',
      amount: balance,
      icon: '₹',
      color: 'text-cyan-400',
      bg: 'from-cyan-500/20 to-cyan-500/5'
    },
    {
      title: 'Monthly Budget',
      amount: monthlyBudget,
      icon: '◈',
      color: 'text-purple-400',
      bg: 'from-purple-500/20 to-purple-500/5'
    }
  ];

  return (
    <div className="min-h-screen bg-[#080D1A] text-gray-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-cyan-400 text-sm font-medium mb-2">
              FINANCIAL OVERVIEW
            </p>
            <h1 className="text-3xl sm:text-4xl font-bold">
              Dashboard
            </h1>
            <p className="text-gray-400 mt-2">
              Track your money. Understand your spending. Grow your savings.
            </p>
          </div>

          <div className="bg-[#151E32] border border-gray-700 rounded-xl px-4 py-3">
            <p className="text-gray-400 text-xs">TODAY</p>
            <p className="font-semibold">
              {new Date().toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'long',
                year: 'numeric'
              })}
            </p>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {cards.map((card) => (
            <div
              key={card.title}
              className={`bg-gradient-to-br ${card.bg} border border-gray-700/70 rounded-2xl p-6 hover:-translate-y-1 transition duration-300`}
            >
              <div className="flex justify-between items-center">
                <p className="text-gray-400 text-sm">{card.title}</p>
                <span className={`${card.color} text-2xl`}>
                  {card.icon}
                </span>
              </div>

              <h2 className={`text-2xl sm:text-3xl font-bold mt-5 ${card.color}`}>
                {formatAmount(card.amount)}
              </h2>

              <p className="text-gray-500 text-xs mt-3">
                Your financial summary
              </p>
            </div>
          ))}
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-8">

          {/* Income and Expense Chart */}
          <section className="lg:col-span-2 bg-[#111A2D] border border-gray-800 rounded-2xl p-5 sm:p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold">
                Income vs Expenses
              </h2>
              <p className="text-gray-400 text-sm mt-1">
                Financial activity over the last six months
              </p>
            </div>

            <div className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData}>
                  <defs>
                    <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10B981" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
                    </linearGradient>

                    <linearGradient id="expenseGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#F43F5E" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#F43F5E" stopOpacity={0} />
                    </linearGradient>
                  </defs>

                  <CartesianGrid stroke="#263248" strokeDasharray="3 3" />
                  <XAxis dataKey="month" stroke="#94A3B8" />
                  <YAxis stroke="#94A3B8" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#151E32',
                      border: '1px solid #334155',
                      borderRadius: '10px',
                      color: '#fff'
                    }}
                    formatter={(value) => formatAmount(value)}
                  />
                  <Legend />

                  <Area
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#10B981"
                    fill="url(#incomeGradient)"
                    strokeWidth={3}
                  />

                  <Area
                    type="monotone"
                    dataKey="expenses"
                    name="Expenses"
                    stroke="#F43F5E"
                    fill="url(#expenseGradient)"
                    strokeWidth={3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Category Pie Chart */}
          <section className="bg-[#111A2D] border border-gray-800 rounded-2xl p-5 sm:p-6">
            <h2 className="text-xl font-bold">
              Expense Categories
            </h2>
            <p className="text-gray-400 text-sm mt-1">
              Where your money goes
            </p>

            <div className="h-64 mt-4">
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={90}
                      paddingAngle={4}
                    >
                      {categoryData.map((item, index) => (
                        <Cell
                          key={item.name}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => formatAmount(value)}
                      contentStyle={{
                        backgroundColor: '#151E32',
                        border: '1px solid #334155',
                        borderRadius: '10px',
                        color: '#fff'
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500">
                  No expense data available
                </div>
              )}
            </div>

            <div className="space-y-3 mt-3">
              {categoryData.map((item, index) => (
                <div key={item.name} className="flex justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3 h-3 rounded-full"
                      style={{
                        backgroundColor: COLORS[index % COLORS.length]
                      }}
                    />
                    <span className="text-gray-300">{item.name}</span>
                  </div>
                  <span className="font-medium">
                    {formatAmount(item.value)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Budget and Recent Transactions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">

          {/* Budget Overview */}
          <section className="bg-[#111A2D] border border-gray-800 rounded-2xl p-6">
            <h2 className="text-xl font-bold">Budget Overview</h2>
            <p className="text-gray-400 text-sm mt-1">
              Monitor your spending limits
            </p>

            <div className="mt-6">
              <div className="flex justify-between mb-3">
                <span className="text-gray-400">Monthly spending</span>
                <span className="font-semibold">
                  {budgetUsed.toFixed(1)}%
                </span>
              </div>

              <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${
                    budgetUsed >= 100
                      ? 'bg-rose-500'
                      : budgetUsed >= 80
                      ? 'bg-amber-400'
                      : 'bg-cyan-400'
                  }`}
                  style={{ width: `${budgetUsed}%` }}
                />
              </div>

              <div className="flex justify-between text-sm mt-3">
                <span className="text-gray-400">
                  Spent: {formatAmount(expenses)}
                </span>
                <span className="text-cyan-400">
                  Budget: {formatAmount(monthlyBudget)}
                </span>
              </div>

              <div className="mt-5 p-4 rounded-xl bg-[#19253B]">
                <p className="text-gray-400 text-sm">
                  {monthlyBudget === 0
                    ? 'Set a monthly budget to track your spending.'
                    : expenses > monthlyBudget
                    ? 'You have exceeded your monthly budget.'
                    : `Remaining budget: ${formatAmount(monthlyBudget - expenses)}`}
                </p>
              </div>
            </div>

            {categoryBudgets.length > 0 && (
              <div className="mt-6">
                <h3 className="font-semibold mb-4">
                  Category Budgets
                </h3>

                <div className="space-y-5">
                  {categoryBudgets.map((item) => {
                    const spent = transactions
                      .filter(
                        (transaction) =>
                          transaction.type === 'expense' &&
                          transaction.category === item.category
                      )
                      .reduce(
                        (sum, transaction) =>
                          sum + Number(transaction.amount || 0),
                        0
                      );

                    const limit = Number(item.limit || 0);
                    const percentage = limit > 0
                      ? Math.min((spent / limit) * 100, 100)
                      : 0;

                    return (
                      <div key={item.category}>
                        <div className="flex justify-between text-sm mb-2">
                          <span>{item.category}</span>
                          <span className="text-gray-400">
                            {formatAmount(spent)} / {formatAmount(limit)}
                          </span>
                        </div>

                        <div className="w-full bg-gray-700 h-2 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              percentage >= 100
                                ? 'bg-rose-500'
                                : 'bg-purple-500'
                            }`}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </section>

          {/* Recent Transactions */}
          <section className="bg-[#111A2D] border border-gray-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-5">
              <div>
                <h2 className="text-xl font-bold">
                  Recent Transactions
                </h2>
                <p className="text-gray-400 text-sm mt-1">
                  Your latest financial activity
                </p>
              </div>
              <span className="text-cyan-400 text-sm">
                Latest 5
              </span>
            </div>

            {recentTransactions.length === 0 ? (
              <p className="text-gray-500 py-8 text-center">
                No transactions available.
              </p>
            ) : (
              <div className="space-y-4">
                {recentTransactions.map((item) => (
                  <div
                    key={item._id}
                    className="flex items-center justify-between gap-3 border-b border-gray-800 pb-4"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-xl ${
                        item.type === 'income'
                          ? 'bg-emerald-500/10 text-emerald-400'
                          : 'bg-rose-500/10 text-rose-400'
                      }`}>
                        {item.type === 'income' ? '↙' : '↗'}
                      </div>

                      <div className="min-w-0">
                        <p className="font-medium truncate">
                          {item.title || item.description || item.category || 'Transaction'}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">
                          {item.category || 'Other'}
                        </p>
                      </div>
                    </div>

                    <p className={`font-semibold whitespace-nowrap ${
                      item.type === 'income'
                        ? 'text-emerald-400'
                        : 'text-rose-400'
                    }`}>
                      {item.type === 'income' ? '+' : '-'}
                      {formatAmount(item.amount)}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* AI Insights */}
        <section className="mt-6 bg-gradient-to-br from-[#1D2444] to-[#111A2D] border border-purple-500/20 rounded-2xl p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-11 h-11 rounded-xl bg-purple-500/20 flex items-center justify-center text-2xl">
              ✦
            </div>
            <div>
              <h2 className="text-xl font-bold">
                AI Finance Insights
              </h2>
              <p className="text-gray-400 text-sm">
                Smart suggestions for managing your money
              </p>
            </div>
          </div>

          {insightsList.length === 0 ? (
            <p className="text-gray-400">
              No insights available yet. Add transactions to receive financial suggestions.
            </p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insightsList.map((insight, index) => (
                <div
                  key={index}
                  className="bg-[#202B49] border border-gray-700 rounded-xl p-4"
                >
                  <p className="text-gray-200">
                    {typeof insight === 'string'
                      ? insight
                      : insight.message ||
                        insight.title ||
                        'Financial suggestion'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        <footer className="text-center text-gray-600 text-sm py-8">
          AI-Powered Finance Tracker · Financial Overview
        </footer>

      </main>
    </div>
  );
}

export default Dashboard;
