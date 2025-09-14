import { useState } from 'react';
import axios from 'axios';

export default function ExpenseForm({ onExpenseAdded }) {
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('yemek');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    setIsSubmitting(true);
    
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        'http://localhost:3001/api/expenses',
        { amount, description, category, date },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      
      setAmount('');
      setDescription('');
      setCategory('yemek');
      setDate(new Date().toISOString().split('T')[0]);
      
      onExpenseAdded();
    } catch (err) {
      console.error('Harcama ekleme hatası:', err);
      alert('Harcama eklenirken bir hata oluştu');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="form-container fade-in">
      <h2 className="form-title">Yeni Harcama Ekle</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label className="form-label" htmlFor="amount">Tutar (TL)</label>
            <input
              id="amount"
              type="number"
              step="0.01"
              min="0.01"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              className="form-input"
              placeholder="0.00"
            />
          </div>
          
          <div className="form-group">
            <label className="form-label" htmlFor="date">Tarih</label>
            <input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="form-input"
            />
          </div>
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="description">Açıklama</label>
          <input
            id="description"
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="form-input"
            placeholder="Harcama açıklaması..."
            maxLength="255"
          />
          <div className="char-count">{description.length}/255</div>
        </div>
        
        <div className="form-group">
          <label className="form-label" htmlFor="category">Kategori</label>
          <select 
            id="category"
            value={category} 
            onChange={(e) => setCategory(e.target.value)}
            className="form-select"
          >
            <option value="yemek">🍕 Yemek</option>
            <option value="ulasim">🚗 Ulaşım</option>
            <option value="alısveris">🛒 Alışveriş</option>
            <option value="fatura">💡 Fatura</option>
            <option value="diger">📦 Diğer</option>
          </select>
        </div>
        
        <button 
          type="submit" 
          className={`btn btn-primary btn-full ${isSubmitting ? 'btn-loading' : ''}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span className="spinner-small"></span>
              Ekleniyor...
            </>
          ) : (
            <>
              💾 Harcama Ekle
            </>
          )}
        </button>
      </form>
    </div>
  );
}