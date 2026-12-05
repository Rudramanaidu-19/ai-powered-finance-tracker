
import { useEffect, useState } from 'react';
import API from '../services/api';
import Navbar from '../components/Navbar';

function Reports() {
  const today = new Date();

  const [month, setMonth] = useState(
    String(today.getMonth() + 1).padStart(2, '0')
  );

  const [year, setYear] = useState(String(today.getFullYear()));
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [error, setError] = useState('');

  const fetchReport = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/reports/monthly', {
        params: { year, month }
      });

      setReport(response.data.data || response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || 'Unable to load monthly report'
      );
      setReport(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReport();
  }, []);

  const downloadPDF = async () => {
    try {
      setDownloading(true);
      setError('');

      const response = await API.get('/reports/monthly', {
        params: {
          year,
          month,
          format: 'pdf'
        },
        responseType: 'blob'
      });

      const fileURL = window.URL.createObjectURL(
        new Blob([response.data], { type: 'application/pdf' })
      );

      const link = document.createElement('a');
      link.href = fileURL;
      link.download = `Finance-Report-${year}-${month}.pdf`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(fileURL);
    } catch (err) {
      setError('Unable to download PDF report');
    } finally {
      setDownloading(false);
    }
  };

  // Corrected backend property names
  const totalIncome = Number(report?.totalIncome ?? 0);
  const totalExpenses = Number(report?.totalExpense ?? 0);
  const savings = Number(
    report?.savings ?? (totalIncome - totalExpenses)
  );
  const budgetRemaining = Number(report?.budgetRemaining ?? 0);

  const formatAmount = (amount) =>
    `₹${Number(amount || 0).toLocaleString('en-IN')}`;

  const categoryBreakdown = Array.isArray(report?.categoryBreakdown)
    ? report.categoryBreakdown
    : [];

  const getPercentage = (amount) =>
    totalExpenses > 0
      ? Math.min((amount / totalExpenses) * 100, 100)
      : 0;

  const summaryCards = [
    {
      title: 'Total Income',
      amount: totalIncome,
      icon: '↗',
      color: 'text-emerald-400',
      background: 'from-emerald-500/20 to-emerald-500/5',
      border: 'border-emerald-500/20'
    },
    {
      title: 'Total Expenses',
      amount: totalExpenses,
      icon: '↘',
      color: 'text-rose-400',
      background: 'from-rose-500/20 to-rose-500/5',
      border: 'border-rose-500/20'
    },
    {
      title: 'Savings',
      amount: savings,
      icon: '₹',
      color: savings >= 0 ? 'text-cyan-400' : 'text-rose-400',
      background: 'from-cyan-500/20 to-blue-500/5',
      border: 'border-cyan-500/20'
    },
    {
      title: 'Budget Remaining',
      amount: budgetRemaining,
      icon: '◈',
      color: 'text-purple-400',
      background: 'from-purple-500/20 to-purple-500/5',
      border: 'border-purple-500/20'
    }
  ];

  const inputStyle =
    'w-full bg-[#0B1222] border border-gray-700 text-white p-4 rounded-xl outline-none transition duration-300 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20';

  return (
    <div className="min-h-screen bg-[#080D1A] text-gray-100">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

        {/* Header */}
        <div className="flex flex-col lg:flex-row justify-between gap-5 mb-8">
          <div>
            <p className="text-cyan-400 text-sm font-semibold tracking-[3px]">
              FINANCIAL ANALYTICS
            </p>

            <h1 className="text-3xl sm:text-4xl font-extrabold mt-3">
              Financial Reports
            </h1>

            <p className="text-gray-400 mt-2">
              Analyze your financial performance and download reports.
            </p>
          </div>

          <button
            onClick={downloadPDF}
            disabled={downloading || loading || !report}
            className="h-fit px-6 py-4 rounded-xl font-bold text-white bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 shadow-lg shadow-purple-500/20 hover:shadow-cyan-500/30 hover:-translate-y-1 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {downloading ? 'Preparing PDF...' : '↓ Download PDF Report'}
          </button>
        </div>

        {/* Period Selection */}
        <section className="bg-[#111A2D] border border-gray-700/70 rounded-3xl p-5 sm:p-7 shadow-xl mb-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold">
              Select Report Period
            </h2>

            <p className="text-gray-400 text-sm mt-1">
              Choose a month and year to generate your report.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Month
              </label>

              <select
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className={inputStyle}
              >
                {Array.from({ length: 12 }, (_, index) => {
                  const value = String(index + 1).padStart(2, '0');

                  return (
                    <option key={value} value={value}>
                      {new Date(2000, index).toLocaleString('en-IN', {
                        month: 'long'
                      })}
                    </option>
                  );
                })}
              </select>
            </div>

            <div>
              <label className="block text-gray-300 text-sm mb-2">
                Year
              </label>

              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className={inputStyle}
              >
                {Array.from({ length: 6 }, (_, index) => {
                  const value = String(today.getFullYear() - index);

                  return (
                    <option key={value} value={value}>
                      {value}
                    </option>
                  );
                })}
              </select>
            </div>

            <div className="flex items-end">
              <button
                onClick={fetchReport}
                disabled={loading}
                className="w-full p-4 rounded-xl font-bold text-white bg-gradient-to-r from-emerald-600 to-teal-500 shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all duration-300 disabled:opacity-50"
              >
                {loading ? 'Generating...' : 'Generate Report →'}
              </button>
            </div>
          </div>
        </section>

        {/* Error */}
        {error && (
          <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl mb-6">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="bg-[#111A2D] border border-gray-700 rounded-2xl p-12 text-center">
            <p className="text-cyan-400 text-lg animate-pulse">
              Loading your financial report...
            </p>
          </div>
        ) : report ? (
          <>
            {/* Report Period */}
            <div className="mb-6">
              <p className="text-gray-400 text-sm">
                REPORT SUMMARY
              </p>

              <h2 className="text-2xl font-bold mt-2">
                {report.period || `${year}-${month}`}
              </h2>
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
                    {formatAmount(card.amount)}
                  </h2>

                  <p className="relative text-gray-500 text-xs mt-3">
                    {card.title} for selected month
                  </p>
                </div>
              ))}
            </div>

            {/* Income vs Expenses */}
            <section className="mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-6 sm:p-8 shadow-xl">
              <h2 className="text-xl font-bold mb-2">
                Income vs Expenses
              </h2>

              <p className="text-gray-400 text-sm mb-6">
                Comparison of your total income and spending.
              </p>

              <div className="space-y-6">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-emerald-400 font-medium">
                      Income
                    </span>

                    <span className="text-gray-200 font-semibold">
                      {formatAmount(totalIncome)}
                    </span>
                  </div>

                  <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full transition-all duration-1000"
                      style={{
                        width: `${
                          totalIncome + totalExpenses > 0
                            ? (totalIncome / (totalIncome + totalExpenses)) * 100
                            : 0
                        }%`
                      }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-rose-400 font-medium">
                      Expenses
                    </span>

                    <span className="text-gray-200 font-semibold">
                      {formatAmount(totalExpenses)}
                    </span>
                  </div>

                  <div className="w-full h-4 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-rose-500 to-orange-400 rounded-full transition-all duration-1000"
                      style={{
                        width: `${
                          totalIncome + totalExpenses > 0
                            ? (totalExpenses / (totalIncome + totalExpenses)) * 100
                            : 0
                        }%`
                      }}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* Category Breakdown */}
            <section className="mt-8 bg-[#111A2D] border border-gray-700/70 rounded-3xl p-6 sm:p-8 shadow-xl">
              <div className="mb-7">
                <h2 className="text-xl sm:text-2xl font-bold">
                  Category-wise Expenses
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                  See how your expenses are distributed across categories.
                </p>
              </div>

              {categoryBreakdown.length > 0 ? (
                <div className="space-y-6">
                  {categoryBreakdown.map((item, index) => {
                    const amount = Number(item.amount || item.total || 0);
                    const percentage = getPercentage(amount);

                    return (
                      <div key={item.category || index}>
                        <div className="flex justify-between items-center gap-3 mb-3">
                          <div>
                            <p className="font-semibold text-gray-200">
                              {item.category || 'Other'}
                            </p>

                            <p className="text-xs text-gray-500 mt-1">
                              {percentage.toFixed(1)}% of total expenses
                            </p>
                          </div>

                          <span className="font-bold text-cyan-400">
                            {formatAmount(amount)}
                          </span>
                        </div>

                        <div className="w-full h-3 bg-gray-800 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 via-blue-500 to-cyan-400 rounded-full transition-all duration-1000"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12 bg-[#0B1222] rounded-2xl border border-gray-800">
                  <div className="text-4xl mb-3">📊</div>

                  <p className="text-gray-300 font-semibold">
                    No Category Expenses
                  </p>

                  <p className="text-gray-500 text-sm mt-2">
                    No category expense data is available for this month.
                  </p>
                </div>
              )}
            </section>
          </>
        ) : (
          <div className="bg-[#111A2D] border border-gray-700 rounded-2xl p-12 text-center">
            <p className="text-gray-400">
              No report available for this period.
            </p>
          </div>
        )}

        <footer className="text-center text-gray-600 text-sm py-8">
          AI-Powered Finance Tracker · Financial Reports
        </footer>
      </main>
    </div>
  );
}

export default Reports;
