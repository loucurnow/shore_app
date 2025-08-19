import React, { useState, useEffect } from 'react';
import '../TransactionForm.css'; // Create this CSS file for styling
import supabase from '../supabase'; // Assume you have initialized Supabase

const TransactionForm = () => {
  const [categories] = useState(['Groceries', 'Utility', 'Petrol', 'Home', 'Miscellaneous']);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [stores, setStores] = useState([]);
  const [selectedStoreId, setSelectedStoreId] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]); // Default to current date in YYYY-MM-DD format
  const [amount, setAmount] = useState('');
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    // Fetch users from Supabase
    const fetchUsers = async () => {
        try {
            const { data } = await supabase.from('Users').select('*');
            console.log(data);
            setUsers(data);
        } catch (error) {
        console.error('Error fetching users', error.message);
        }
    };

    fetchUsers();
  }, []);

  useEffect(() => {
    if (selectedCategory) {
      const fetchStores = async () => {
        try {
          const { data } = await supabase
            .from('Stores')
            .select('*')
            .eq('category', selectedCategory);
          setStores(data);
        } catch (error) {
          console.error('Error fetching stores:', error.message);
        }
      };
  
      fetchStores();
    }
  }, [selectedCategory]);
  

  const handleAmountChange = (e) => {
    let value = e.target.value;
    if (value.includes('.') && value.split('.')[1].length > 2) {
      value = parseFloat(value).toFixed(2);
    }
    setAmount(value);
  };
  
  
  const handleSubmit = async (e) => {
    e.preventDefault();


    // Get the current session
    const { data : { user } } = await supabase.auth.getUser();

    if (!session) {
      console.error('User is not authenticated');
      return;
    }

    // Get the authenticated user
    const userId = session.user_id;

    // Log the authenticated user's ID
    console.log('Authenticated User ID:', userId);
    console.log('Session: ', session)
    
    try {
      const { error } = await supabase.from('Transactions').insert([
        {
          store_id: selectedStoreId,
          transaction_date: date,
          amount: parseFloat(amount),
          credit_user: selectedUser,
        },
      ]);
  
      if (error) {
        console.error('Error inserting transaction:', error.message);
      } else {
        // Reset form state after successful submission
        setSelectedCategory('');
        setSelectedStoreId('');
        setDate(new Date().toISOString().split('T')[0]);
        setAmount('');
        setSelectedUser('');
      }
    } catch (error) {
      console.error('Error submitting form:', error.message);
    }
  };
  

  return (
    <div className="transaction-form"> 
    <form onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Category</label>
        <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} required>
          <option value="">Select Category</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Store</label>
        <select value={selectedStoreId} onChange={(e) => setSelectedStoreId(e.target.value)} required>
          <option value="">Select Store</option>
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Date</label>
        <input
            type="date"
            value={date} // Ensure date is correctly formatted as Date object value={date}
            onChange={(e) => setDate(e.target.value)} 
            required
        />
        </div>
      <div className="form-group">
        <label>Amount</label>
        <div className="amount-input">
          <span>$</span> 
          <input type="number" value={amount} onChange={handleAmountChange} required /> 
        </div>
      </div>
      <div className="form-group">
        <label>Paid By:</label>
        <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)} required>
          <option value="">Select User</option>
          {users.map((user) => (
            <option key={user.username} value={user.username}>
              {user.username}
            </option>
          ))}
        </select>
      </div>
      <div className="form-group">
        <label>Description</label>
        <div className="text-input">
          <input type="string" value={description} onChange={(e) => setDescription(e.target.value)} required /> 
        </div>
      </div>
      <button type="submit">Add Transaction</button>
    </form>
    </div>
  );
};

export default TransactionForm;
