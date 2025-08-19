// Home.js

import React, { useState } from 'react';
import Balance from './Balance';
import NavigationBar from './NavigationBar';
import RecentTransactions from './RecentTransactions';
import TransactionForm from './TransactionForm.js';
import '../Home.css'

function Home() {
  const [showTransactionForm, setShowTransactionForm] = useState(false);

  const handleAddTransaction = () => {
    setShowTransactionForm(true);
  };

  const handleCloseTransactionForm = () => {
    setShowTransactionForm(false);
  };

  return (
    <div>
      <Balance />
      <NavigationBar onAddTransaction={handleAddTransaction} />
      {showTransactionForm && (
        <div className="modal">
          <div className="modal-content">
            <span className="close-button" onClick={handleCloseTransactionForm}>&times;</span>
            <TransactionForm />
          </div>
        </div>
      )}
      <RecentTransactions />
    </div>
  );
};

export default Home;

