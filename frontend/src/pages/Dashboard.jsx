import { useState, useEffect } from 'react';
import api from '../api';
import CategoryChart from '../components/CategoryChart';

const CATEGORY_ICONS = {
  Food: '🍽️',
  Rent: '🏠',
  Transport: '🚌',
  Entertainment: '🎬',
  Other: '📦',
  Income: '💰',
};

function Dashboard({ onLogout }) {
  const [transactions, setTransactions] = useState([]);
  const [form, setForm] = useState({
    description: '',
    amount: '',
    category: 'Food',
    transaction_date: '',
    type: 'expense',
  });

  const loadTransactions = async () => {
    const res = await api.get('/transactions');
    setTransactions(res.data);
  };

  useEffect(() => {
    loadTransactions();
  }, []);

  const addTransaction = async () => {
    if (!form.description || !form.amount || !form.transaction_date) {
      alert('Please fill in description, amount, and date.');
      return;
    }
    await api.post('/transactions', form);
    setForm({ ...form, description: '', amount: '' });
    loadTransactions();
  };

  const deleteTransaction = async (id) => {
    await api.delete(`/transactions/${id}`);
    loadTransactions();
  };

  const expenses = transactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const income = transactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + Number(t.amount), 0);
  const net = income - expenses;

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img src="/rocket.png" alt="Rocket Finances logo" className="brand-logo" />
          <span className="brand-name">Rocket Finances</span>
        </div>
        <button className="btn btn-ghost" onClick={onLogout}>Log Out</button>
      </header>

      <main className="container">
        <div className="stat-grid">
          <div className="stat-card">
            <span className="stat-label">Total Spent</span>
            <span className="stat-value stat-negative">${expenses.toFixed(2)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Total Income</span>
            <span className="stat-value stat-positive">${income.toFixed(2)}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">Net</span>
            <span className={`stat-value ${net >= 0 ? 'stat-positive' : 'stat-negative'}`}>
              ${net.toFixed(2)}
            </span>
          </div>
        </div>

        <div className="grid-2">
          <section className="panel">
            <h2 className="panel-title">Add Transaction</h2>
            <div className="form-stack">
              <input
                className="input"
                placeholder="Description"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
              />
              <input
                className="input"
                placeholder="Amount"
                type="number"
                value={form.amount}
                onChange={(e) => setForm({ ...form, amount: e.target.value })}
              />
              <input
                className="input"
                type="date"
                value={form.transaction_date}
                onChange={(e) => setForm({ ...form, transaction_date: e.target.value })}
              />
              <div className="form-row">
                <select
                  className="input select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option>Food</option>
                  <option>Rent</option>
                  <option>Transport</option>
                  <option>Entertainment</option>
                  <option>Other</option>
                </select>
                <select
                  className="input select"
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                >
                  <option value="expense">Expense</option>
                  <option value="income">Income</option>
                </select>
              </div>
              <button className="btn btn-primary btn-block" onClick={addTransaction}>
                Add Transaction
              </button>
            </div>
          </section>

          <section className="panel">
            <h2 className="panel-title">Spending by Category</h2>
            <CategoryChart />
          </section>
        </div>

        <section className="panel">
          <h2 className="panel-title">Transactions</h2>
          {transactions.length === 0 ? (
            <p className="empty">No transactions yet — add your first one above.</p>
          ) : (
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Category</th>
                    <th>Type</th>
                    <th className="right">Amount</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((t) => (
                    <tr key={t.id}>
                      <td className="muted">{t.transaction_date?.slice(0, 10)}</td>
                      <td>{t.description}</td>
                      <td>
                        <span className="cat-cell">
                          <span className="cat-icon">{CATEGORY_ICONS[t.category] || '📦'}</span>
                          <span className="pill">{t.category}</span>
                        </span>
                      </td>
                      <td>
                        <span className={`tag ${t.type === 'income' ? 'tag-in' : 'tag-out'}`}>
                          {t.type}
                        </span>
                      </td>
                      <td className={`right ${t.type === 'income' ? 'stat-positive' : 'stat-negative'}`}>
                        ${Number(t.amount).toFixed(2)}
                      </td>
                      <td className="right">
                        <button className="btn-del" onClick={() => deleteTransaction(t.id)}>
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default Dashboard;