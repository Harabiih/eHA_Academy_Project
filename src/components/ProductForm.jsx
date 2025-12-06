/**
 * ProductForm.jsx - Product Entry Form Component
 * 
 * A comprehensive form for adding new pharmaceutical products to inventory.
 * Includes validation, error handling, and user-friendly input fields.
 * 
 * Features:
 * - Client-side validation
 * - Error display for invalid inputs
 * - Auto-reset after successful submission
 * - Dropdown selects for categories and locations
 */

import React, { useState } from 'react';
import { Package, Plus } from 'lucide-react';

/**
 * Initial form state
 * Used to reset form after submission
 */
const initialFormState = {
  name: '',
  batch: '',
  expiry: '',
  supplier: '',
  location: 'Main Store',
  unitPrice: '',
  qty: '',
  reorderLevel: '',
  category: 'General'
};

/**
 * ProductForm Component
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onAdd - Callback function to add item to inventory
 */
export default function ProductForm({ onAdd }) {
  // Form data state
  const [form, setForm] = useState(initialFormState);
  
  // Validation errors state
  const [errors, setErrors] = useState({});

  /**
   * Handle input changes
   * Updates form state as user types
   * 
   * @param {Event} e - Change event from input element
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    
    setForm((prevForm) => ({
      ...prevForm,
      [name]: value
    }));
    
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: null
      }));
    }
  };

  /**
   * Validate form inputs
   * Returns object with error messages for invalid fields
   * 
   * @returns {Object} Validation errors object
   */
  const validateForm = () => {
    const validationErrors = {};

    // Required field validations
    if (!form.name.trim()) {
      validationErrors.name = 'Medicine name is required';
    }

    if (!form.batch.trim()) {
      validationErrors.batch = 'Batch number is required';
    }

    if (!form.expiry.trim()) {
      validationErrors.expiry = 'Expiry date is required';
    }

    // Numeric validations
    if (!form.qty || Number(form.qty) < 0) {
      validationErrors.qty = 'Quantity must be 0 or greater';
    }

    if (!form.reorderLevel || Number(form.reorderLevel) < 0) {
      validationErrors.reorderLevel = 'Reorder level must be 0 or greater';
    }

    // Validate expiry date is in the future
    if (form.expiry) {
      const expiryDate = new Date(form.expiry);
      const today = new Date();
      today.setHours(0, 0, 0, 0); // Reset time for accurate date comparison

      if (expiryDate < today) {
        validationErrors.expiry = 'Expiry date must be in the future';
      }
    }

    return validationErrors;
  };

  /**
   * Handle form submission
   * Validates data and calls onAdd callback if valid
   * 
   * @param {Event} e - Form submit event
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevent page reload

    // Validate form
    const validationErrors = validateForm();

    // If there are errors, display them and don't submit
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Prepare item data with proper type conversions
    const newItem = {
      ...form,
      unitPrice: parseFloat(form.unitPrice || 0),
      qty: Number(form.qty || 0),
      reorderLevel: Number(form.reorderLevel || 0)
    };

    // Call parent component's add function
    onAdd(newItem);

    // Reset form to initial state
    setForm(initialFormState);
    setErrors({});

    // Optional: Show success feedback
    console.log('Product added successfully:', newItem.name);
  };

  return (
    <form className="product-form" onSubmit={handleSubmit}>
      {/* Form Header */}
      <div className="form-header">
        <Package size={20} />
        <h3>Add New Product</h3>
      </div>

      {/* Medicine Name */}
      <div className="form-group">
        <label htmlFor="name">Medicine Name *</label>
        <input
          id="name"
          name="name"
          type="text"
          value={form.name}
          onChange={handleChange}
          placeholder="e.g. Paracetamol 500mg"
          className={errors.name ? 'error' : ''}
          autoComplete="off"
        />
        {errors.name && (
          <small className="error-text">{errors.name}</small>
        )}
      </div>

      {/* Batch and Expiry Row */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="batch">Batch Number *</label>
          <input
            id="batch"
            name="batch"
            type="text"
            value={form.batch}
            onChange={handleChange}
            placeholder="A123"
            className={errors.batch ? 'error' : ''}
            autoComplete="off"
          />
          {errors.batch && (
            <small className="error-text">{errors.batch}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="expiry">Expiry Date *</label>
          <input
            id="expiry"
            name="expiry"
            type="date"
            value={form.expiry}
            onChange={handleChange}
            className={errors.expiry ? 'error' : ''}
          />
          {errors.expiry && (
            <small className="error-text">{errors.expiry}</small>
          )}
        </div>
      </div>

      {/* Supplier */}
      <div className="form-group">
        <label htmlFor="supplier">Supplier</label>
        <input
          id="supplier"
          name="supplier"
          type="text"
          value={form.supplier}
          onChange={handleChange}
          placeholder="Supplier name"
          autoComplete="off"
        />
      </div>

      {/* Category and Location Row */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="category">Category</label>
          <select
            id="category"
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="General">General</option>
            <option value="Analgesics">Analgesics</option>
            <option value="Antibiotics">Antibiotics</option>
            <option value="Diabetes Care">Diabetes Care</option>
            <option value="Cardiovascular">Cardiovascular</option>
            <option value="Respiratory">Respiratory</option>
            <option value="Gastrointestinal">Gastrointestinal</option>
            <option value="Dermatological">Dermatological</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="location">Storage Location</label>
          <select
            id="location"
            name="location"
            value={form.location}
            onChange={handleChange}
          >
            <option value="Main Store">Main Store</option>
            <option value="Cold Room">Cold Room</option>
            <option value="Controlled Drugs">Controlled Drugs</option>
            <option value="Pharmacy Counter">Pharmacy Counter</option>
            <option value="Emergency Stock">Emergency Stock</option>
          </select>
        </div>
      </div>

      {/* Price, Quantity, and Reorder Level Row */}
      <div className="form-row">
        <div className="form-group">
          <label htmlFor="unitPrice">Unit Price ($)</label>
          <input
            id="unitPrice"
            name="unitPrice"
            type="number"
            step="0.01"
            min="0"
            value={form.unitPrice}
            onChange={handleChange}
            placeholder="0.00"
          />
        </div>

        <div className="form-group">
          <label htmlFor="qty">Quantity *</label>
          <input
            id="qty"
            name="qty"
            type="number"
            min="0"
            value={form.qty}
            onChange={handleChange}
            placeholder="0"
            className={errors.qty ? 'error' : ''}
          />
          {errors.qty && (
            <small className="error-text">{errors.qty}</small>
          )}
        </div>

        <div className="form-group">
          <label htmlFor="reorderLevel">Reorder Level *</label>
          <input
            id="reorderLevel"
            name="reorderLevel"
            type="number"
            min="0"
            value={form.reorderLevel}
            onChange={handleChange}
            placeholder="0"
            className={errors.reorderLevel ? 'error' : ''}
          />
          {errors.reorderLevel && (
            <small className="error-text">{errors.reorderLevel}</small>
          )}
        </div>
      </div>

      {/* Submit Button */}
      <button className="btn primary" type="submit">
        <Plus size={16} />
        Add to Inventory
      </button>
    </form>
  );
}