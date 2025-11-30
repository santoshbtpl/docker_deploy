// src/App.js
import React, { useState } from 'react';
import BasicInfoForm from './components/BasicInfoForm';
import RadioGroup from './components/RadioGroup';
import CheckboxGroup from './components/CheckboxGroup';
import DropdownGroup from './components/DropdownGroup';
import FormButtons from './components/FormButtons';
import StateDisplay from './components/StateDisplay';
import {
  genderOptions,
  accountTypeOptions,
  hobbyOptions,
  skillOptions
} from './data/formOptions';
import './App.css';

function App() {
  // Form state
  const [formData, setFormData] = useState({
    // Basic info fields
    name: '',
    username: '',
    email: '',
    age: '',
    mobile: '',
    
    // Radio button state
    gender: '',
    accountType: '',
    
    // Checkbox state
    hobbies: [],
    skills: [],
    newsletter: false,
    terms: false,
    
    // Dropdown state
    country: '',
    city: '',
    profession: ''
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Handle input change for text fields
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
    
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle radio button change
  const handleRadioChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  // Handle checkbox change
  const handleCheckboxChange = (e) => {
    const { name, value, checked } = e.target;
    
    if (name === 'newsletter' || name === 'terms') {
      setFormData(prevState => ({
        ...prevState,
        [name]: checked
      }));
    } else {
      setFormData(prevState => {
        const currentArray = prevState[name];
        if (checked) {
          return {
            ...prevState,
            [name]: [...currentArray, value]
          };
        } else {
          return {
            ...prevState,
            [name]: currentArray.filter(item => item !== value)
          };
        }
      });
    }
  };

  // Handle dropdown change
  const handleDropdownChange = (e) => {
    const { name, value } = e.target;
    
    setFormData(prevState => {
      const newState = {
        ...prevState,
        [name]: value
      };
      
      // Reset city when country changes
      if (name === 'country') {
        newState.city = '';
      }
      
      return newState;
    });
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }

    // Username validation
    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    } else if (!/^[a-zA-Z0-9_]+$/.test(formData.username)) {
      newErrors.username = 'Username can only contain letters, numbers, and underscores';
    } else if (formData.username.length < 3) {
      newErrors.username = 'Username must be at least 3 characters';
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    // Age validation
    if (!formData.age) {
      newErrors.age = 'Age is required';
    } else if (isNaN(formData.age) || formData.age < 1 || formData.age > 120) {
      newErrors.age = 'Age must be between 1 and 120';
    }

    // Mobile validation
    if (!formData.mobile.trim()) {
      newErrors.mobile = 'Mobile number is required';
    } else if (!/^\d{10}$/.test(formData.mobile.replace(/\D/g, ''))) {
      newErrors.mobile = 'Mobile number must be 10 digits';
    }

    // Gender validation
    if (!formData.gender) {
      newErrors.gender = 'Gender is required';
    }

    // Terms validation
    if (!formData.terms) {
      newErrors.terms = 'You must accept the terms and conditions';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      setIsSubmitting(true);
      
      // Simulate API call
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        console.log('Form Data Submitted:', formData);
        alert('Form submitted successfully! Check console for data.');
      } catch (error) {
        console.error('Submission error:', error);
        alert('Error submitting form. Please try again.');
      } finally {
        setIsSubmitting(false);
      }
    } else {
      alert('Please fix the errors in the form.');
    }
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      name: '',
      username: '',
      email: '',
      age: '',
      mobile: '',
      gender: '',
      accountType: '',
      hobbies: [],
      skills: [],
      newsletter: false,
      terms: false,
      country: '',
      city: '',
      profession: ''
    });
    setErrors({});
  };

  return (
    <div className="App">
      <div className="form-container">
        <h2>Complete User Registration Form</h2>
        
        <form onSubmit={handleSubmit}>
          {/* Basic Information */}
          <BasicInfoForm 
            formData={formData}
            errors={errors}
            handleInputChange={handleInputChange}
          />

          {/* Gender Radio Group */}
          <RadioGroup
            label="Gender"
            name="gender"
            options={genderOptions}
            selectedValue={formData.gender}
            onChange={handleRadioChange}
            error={errors.gender}
            required={true}
          />

          {/* Account Type Radio Group */}
          <RadioGroup
            label="Account Type"
            name="accountType"
            options={accountTypeOptions}
            selectedValue={formData.accountType}
            onChange={handleRadioChange}
          />

          {/* Hobbies Checkbox Group */}
          <CheckboxGroup
            label="Hobbies"
            name="hobbies"
            options={hobbyOptions}
            selectedValues={formData.hobbies}
            onChange={handleCheckboxChange}
          />

          {/* Skills Checkbox Group */}
          <CheckboxGroup
            label="Skills"
            name="skills"
            options={skillOptions}
            selectedValues={formData.skills}
            onChange={handleCheckboxChange}
          />

          {/* Newsletter and Terms Checkboxes */}
          <div className="form-section">
            <div className="single-checkbox-group">
              <label className="single-checkbox-label">
                <input
                  type="checkbox"
                  name="newsletter"
                  checked={formData.newsletter}
                  onChange={handleCheckboxChange}
                />
                <span className="checkbox-custom"></span>
                Subscribe to newsletter for updates and promotions
              </label>
              
              <label className={`single-checkbox-label ${errors.terms ? 'error' : ''}`}>
                <input
                  type="checkbox"
                  name="terms"
                  checked={formData.terms}
                  onChange={handleCheckboxChange}
                />
                <span className="checkbox-custom"></span>
                I accept the terms and conditions *
              </label>
              {errors.terms && <span className="error-text">{errors.terms}</span>}
            </div>
          </div>

          {/* Dropdown Group */}
          <DropdownGroup
            formData={formData}
            handleDropdownChange={handleDropdownChange}
          />

          {/* Form Buttons */}
          <FormButtons
            onReset={handleReset}
            isSubmitting={isSubmitting}
          />
        </form>

        {/* State Display */}
        <StateDisplay formData={formData} />
      </div>
    </div>
  );
}

export default App;