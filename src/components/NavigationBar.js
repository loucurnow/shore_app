// NavigationBar.js

import React from 'react';

const NavigationBar = ({ onAddTransaction }) => {
  return (
    <nav>
      <button onClick={onAddTransaction}>Add transaction</button>
      <button>Add Car Trip</button>
      <button>Send $</button>
      <button>Request $</button>
    </nav>
  );
};

export default NavigationBar;
