// RecentTransactions.js

import React, { useEffect, useState } from 'react';
import supabase from '../supabase.js';  // Update the path accordingly

const RecentTransactions = () => {
  const [recentTransactions, setRecentTransactions] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  // Function to filter transactions based on selected user
  const filteredTransactions = recentTransactions.filter(
    (charge) => selectedUser === null || charge.user === selectedUser
  );

  useEffect(() => {
    // Function to fetch recent transactions from Supabase
    const fetchRecentTransactions = async () => {
      try {
        // Fetch the last 5 transactions, adjust the query as needed
        const { data, error } = await supabase
          .from('charge_history_duplicate')
          .select('id, user, change, date_logged, date_transaction, transaction_total, store_name')
          .order('date_logged', { ascending: false })
          .limit(5);

        if (error) {
          throw error;
        }

        console.log('Fetched data:', data); // Log the fetched data

        setRecentTransactions(data);
      } catch (error) {
        console.error('Error fetching recent transactions:', error.message);
      }
    };

    // Call the fetch function
    fetchRecentTransactions();
  }, []); // Empty dependency array ensures the effect runs only once on component mount

  return (
    <div style={{ textAlign: 'center' }}>
      <h2>Recent Transactions</h2>
      <div style={{ marginBottom: '10px' }}>
        {/* Dropdown for selecting user */}
        <label htmlFor="userFilter">Show charges for: </label>
        <select
          id="userFilter"
          onChange={(e) => setSelectedUser(e.target.value === 'all' ? null : e.target.value)}
          value={selectedUser || 'all'}
        >
          <option value="all">All Users</option>
          {/* Populate dropdown with unique user values from recentTransactions */}
          {[...new Set(recentTransactions.map((charge) => charge.user))].map((user) => (
            <option key={user} value={user}>
              {user}
            </option>
          ))}
        </select>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr>
              <th>Logged</th>
              <th>Charge</th>
              <th>Total</th>
              <th>Store</th>
            </tr>
          </thead>
          <tbody>
            {filteredTransactions.map((charge) => (
              <tr key={charge.id}>
                <td>{new Intl.DateTimeFormat('en-GB').format(new Date(charge.date_logged))}</td>
                <td>${Number(charge.charge).toFixed(2)}</td>
                <td>${Number(charge.transaction_total_amount).toFixed(2)}</td>                
                <td>{charge.store_name}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
  
  
};

export default RecentTransactions;
