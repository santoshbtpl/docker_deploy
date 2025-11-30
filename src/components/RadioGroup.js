// src/components/RadioGroup.js
import React from 'react';

const RadioGroup = ({ 
  label, 
  name, 
  options, 
  selectedValue, 
  onChange, 
  error, 
  required = false 
}) => {
  return (
    <div className="form-section">
      <h3>
        {label} 
        {required && <span style={{color: '#dc3545'}}> *</span>}
      </h3>
      <div className="radio-group">
        {options.map(option => (
          <label key={option.value} className="radio-label">
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={selectedValue === option.value}
              onChange={onChange}
            />
            <span className="radio-custom"></span>
            {option.label}
          </label>
        ))}
      </div>
      {error && <span className="error-text">{error}</span>}
      <div className="selected-value">
        Selected: {selectedValue ? options.find(opt => opt.value === selectedValue)?.label : 'None'}
      </div>
    </div>
  );
};

export default RadioGroup;