// src/components/StateDisplay.js
import React from 'react';

const StateDisplay = ({ formData }) => {
  return (
    <div className="state-display">
      <h3>Current Form State:</h3>
      <pre>{JSON.stringify(formData, null, 2)}</pre>
    </div>
  );
};

export default StateDisplay;