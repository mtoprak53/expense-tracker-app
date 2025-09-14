import axios from 'axios';

export default function ExpenseList({ expenses, onExpenseDeleted }) {
  const handleDelete = async (id) => {
    if (!confirm('Bu harcamayı silmek istediğinize emin misiniz?')) {
      return;
    }
    
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`http://localhost:3001/api/expenses/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      onExpenseDeleted();
    } catch (err) {
      console.error('Harcama silme hatası:', err);
      alert('Harcama silinirken bir hata oluştu');
    }
  };

  const total = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0);

  const getCategoryClass = (category) => {
    return `expense-category category-${category}`;
  };

  return (
    <div className="expense-list-container fade-in">
      <h2 className="section-title">Harcama Listesi</h2>
      {expenses.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">💸</div>
          <p>Henüz harcama kaydınız bulunmamaktadır.</p>
        </div>
      ) : (
        <>
          <div className="expense-summary">
            <h3 className="summary-title">Toplam Harcama</h3>
            <div className="total-amount">{total.toFixed(2)} TL</div>
          </div>
          
          <table className="expense-table">
            <thead>
              <tr>
                <th>Tarih</th>
                <th>Tutar</th>
                <th>Açıklama</th>
                <th>Kategori</th>
                <th>İşlem</th>
              </tr>
            </thead>
            <tbody>
              {expenses.map((expense) => (
                <tr key={expense.id} className="slide-in">
                  <td>{new Date(expense.date).toLocaleDateString('tr-TR')}</td>
                  <td className="expense-amount">{expense.amount} TL</td>
                  <td>{expense.description}</td>
                  <td>
                    <span className={getCategoryClass(expense.category)}>
                      {expense.category}
                    </span>
                  </td>
                  <td>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(expense.id)}
                    >
                      🗑️ Sil
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}