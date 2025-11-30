// src/components/DropdownGroup.js
import React from 'react';
import { countryOptions, cityOptions, professionOptions } from '../data/formOptions';

const DropdownGroup = ({ formData, handleDropdownChange }) => {
  const getCurrentCountryLabel = () => {
    return countryOptions.find(c => c.value === formData.country)?.label || '';
  };

  const getCurrentCityLabel = () => {
    if (!formData.country || !formData.city) return '';
    return cityOptions[formData.country]?.find(c => c.value === formData.city)?.label || '';
  };

  const getCurrentProfessionLabel = () => {
    return professionOptions.find(p => p.value === formData.profession)?.label || '';
  };

  return (
    <div className="form-section">
      <h3>Location & Profession (Dropdowns)</h3>
      <div className="dropdown-group">
        <div className="form-group">
          <label htmlFor="country">Country:</label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleDropdownChange}
          >
            {countryOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="city">City:</label>
          <select
            id="city"
            name="city"
            value={formData.city}
            onChange={handleDropdownChange}
            disabled={!formData.country}
          >
            {formData.country && cityOptions[formData.country] ? (
              cityOptions[formData.country].map(option => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))
            ) : (
              <option value="">Select Country First</option>
            )}
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="profession">Profession:</label>
          <select
            id="profession"
            name="profession"
            value={formData.profession}
            onChange={handleDropdownChange}
          >
            {professionOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="selected-value">
        {formData.country && formData.city ? 
          `Location: ${getCurrentCountryLabel()}, ${getCurrentCityLabel()}` : 
          'Location: Not selected'
        }
        {formData.profession && ` | Profession: ${getCurrentProfessionLabel()}`}
      </div>
    </div>
  );
};

export default DropdownGroup;