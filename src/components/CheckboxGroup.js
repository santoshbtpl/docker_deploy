// src/components/CheckboxGroup.js
import React from 'react';

const CheckboxGroup = ({ 
  label, 
  name, 
  options, 
  selectedValues, 
  onChange 
}) => {
  return (
    <div className="form-section">
      <h3>{label}</h3>
      <div className="checkbox-group">
        {options.map(option => (
          <label key={option.value} className="checkbox-label">
            <input
              type="checkbox"
              name={name}
              value={option.value}
              checked={selectedValues.includes(option.value)}
              onChange={onChange}
            />
            <span className="checkbox-custom"></span>
            {option.label}
          </label>
        ))}
      </div>
      <div className="selected-value">
        Selected: {selectedValues.length > 0 ? 
          selectedValues.map(value => 
            options.find(opt => opt.value === value)?.label
          ).join(', ') : 'None'}
      </div>
    </div>
  );
};

export default CheckboxGroup;