import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import ExpenseForm from '../components/ExpenseForm';
import ExpenseList from '../components/ExpenseList';

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const [user, setUser] = useState(null);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      router.push('/login');
      return;
    }
    
    setUser(JSON.parse(userData));
    fetchExpenses();
  }, []);

  const fetchExpenses = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('http://localhost:3001/api/expenses', {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      setExpenses(response.data);
    } catch (err) {
      console.error('Harcamaları getirme hatası:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    router.push('/login');
  };

  if (!user) {
    return <div>Yükleniyor...</div>;
  }

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Harcama Takip Uygulaması</h1>
        <div>
          <span>Hoş geldiniz, {user.username} </span>
          <button onClick={handleLogout}>Çıkış Yap</button>
        </div>
      </div>
      
      <ExpenseForm onExpenseAdded={fetchExpenses} />
      <ExpenseList expenses={expenses} onExpenseDeleted={fetchExpenses} />
    </div>
  );
}