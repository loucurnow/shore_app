// Balance.js

import React, { useEffect, useState } from 'react';
import supabase from '../supabase.js';  // Update the path accordingly

const Balance = () => {
  // Fetch the user's balance from Supabase or use state if already available
  const [userBalance, setUserBalance] = useState({});

  useEffect(() => {
    // Function to fetch recent transactions from Supabase
    const fetchUserBalance = async () => {
      try {
        // Fetch the most recent balance
        const { data, error } = await supabase
          .from('User_Balances')
          .select('balance', 'user')
          .order('created_at', { ascending: false })
          .limit(1);

        if (error) {
          throw error;
        }

        console.log('Fetched data:', data); // Log the fetched data
        console.log(userBalance.balance)

        setUserBalance(data[0] || {});
      } catch (error) {
        console.error('Error fetching user\'s current balance:', error.message);
      }
    };

    // Call the fetch function
    fetchUserBalance();
  }, []); // Empty dependency array ensures the effect runs only once on component mount

  return (
    <div>
      <h3>Balance: ${Number(userBalance.balance).toFixed(2)}</h3>
    </div>
  );
};

export default Balance;
