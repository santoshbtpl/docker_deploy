// src/components/ui/FormContainer.js
import React from 'react';
import '../../styles/forms.css';

const FormContainer = ({ title, children, className = '' }) => {
  return (
    <div className={`form-container ${className}`}>
      {title && <h2>{title}</h2>}
      {children}
    </div>
  );
};

export default FormContainer;