// src/components/FormButtons.js
import React from 'react';

const FormButtons = ({ onReset, onSubmit, isSubmitting = false }) => {
  return (
    <div className="form-buttons">
      <button type="submit" className="submit-btn" disabled={isSubmitting}>
        {isSubmitting ? 'Submitting...' : 'Submit Form'}
      </button>
      <button type="button" className="reset-btn" onClick={onReset}>
        Reset Form
      </button>
    </div>
  );
};

export default FormButtons;