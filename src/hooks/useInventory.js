/**
 * useInventory.js - Custom Hook for Inventory Management
 * 
 * This hook manages all inventory-related state and operations including:
 * - Loading/saving data from/to localStorage
 * - CRUD operations (Create, Read, Update, Delete)
 * - Sample data import
 * - CSV export functionality
 * 
 * @returns {Object} Inventory state and management functions
 */

import { useEffect, useState } from 'react';

// LocalStorage key for persisting inventory data
const STORAGE_KEY = 'eha_inventory_v2';

/**
 * Sample inventory data for demonstration purposes
 * Contains various medication types with different stock levels
 */
const sampleData = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    batch: 'A123',
    expiry: '2026-03-01',
    supplier: 'PharmaSupply Ltd',
    location: 'Main Store',
    unitPrice: 0.05,
    qty: 150,
    reorderLevel: 50,
    category: 'Analgesics'
  },
  {
    id: 2,
    name: 'Amoxicillin 250mg',
    batch: 'B987',
    expiry: '2025-08-12',
    supplier: 'Medico Suppliers',
    location: 'Main Store',
    unitPrice: 0.12,
    qty: 25,
    reorderLevel: 40,
    category: 'Antibiotics'
  },
  {
    id: 3,
    name: 'Insulin (vial)',
    batch: 'C222',
    expiry: '2027-11-01',
    supplier: 'ColdChain Pharma',
    location: 'Cold Room',
    unitPrice: 15.0,
    qty: 8,
    reorderLevel: 10,
    category: 'Diabetes Care'
  },
  {
    id: 4,
    name: 'Ibuprofen 400mg',
    batch: 'D445',
    expiry: '2026-06-15',
    supplier: 'PharmaSupply Ltd',
    location: 'Main Store',
    unitPrice: 0.08,
    qty: 0,
    reorderLevel: 60,
    category: 'Analgesics'
  },
  {
    id: 5,
    name: 'Metformin 850mg',
    batch: 'E789',
    expiry: '2025-12-20',
    supplier: 'Diabetes Solutions Inc',
    location: 'Main Store',
    unitPrice: 0.15,
    qty: 95,
    reorderLevel: 50,
    category: 'Diabetes Care'
  },
  {
    id: 6,
    name: 'Aspirin 75mg',
    batch: 'F321',
    expiry: '2026-09-30',
    supplier: 'CardioMed Supplies',
    location: 'Main Store',
    unitPrice: 0.03,
    qty: 200,
    reorderLevel: 100,
    category: 'Cardiovascular'
  }
];

/**
 * Main inventory management hook
 */
export default function useInventory() {
  // State to store inventory items
  const [items, setItems] = useState([]);

  /**
   * Effect: Load inventory data from localStorage on component mount
   * Runs once when the component first renders
   */
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (stored) {
      try {
        const parsedData = JSON.parse(stored);
        setItems(parsedData);
      } catch (error) {
        console.error('Failed to parse inventory data from localStorage:', error);
        setItems([]);
      }
    } else {
      // No data in localStorage, start with empty inventory
      setItems([]);
    }
  }, []); // Empty dependency array = run once on mount

  /**
   * Effect: Persist inventory data to localStorage whenever items change
   * This ensures data survives page refreshes
   */
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save inventory data to localStorage:', error);
    }
  }, [items]); // Run whenever items array changes

  /**
   * Add a new item to the inventory
   * Generates a unique ID based on current timestamp
   * 
   * @param {Object} item - The item to add (without id)
   */
  const addItem = (item) => {
    const newItem = {
      ...item,
      id: Date.now() // Simple ID generation using timestamp
    };
    
    // Add new item to the beginning of the array
    setItems((prevItems) => [newItem, ...prevItems]);
  };

  /**
   * Update an existing inventory item
   * 
   * @param {number} id - The ID of the item to update
   * @param {Object} updates - Object containing fields to update
   */
  const updateItem = (id, updates) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id 
          ? { ...item, ...updates } // Merge updates into existing item
          : item // Keep other items unchanged
      )
    );
  };

  /**
   * Delete an item from the inventory
   * 
   * @param {number} id - The ID of the item to delete
   */
  const deleteItem = (id) => {
    setItems((prevItems) => 
      prevItems.filter((item) => item.id !== id)
    );
  };

  /**
   * Import sample data into the inventory
   * Replaces current inventory with predefined sample data
   * Useful for testing and demonstration purposes
   */
  const importSampleData = () => {
    setItems(sampleData);
  };

  /**
   * Export inventory data to CSV file
   * Creates a downloadable CSV file with all inventory items
   */
  const exportCSV = () => {
    // Check if there's data to export
    if (!items || items.length === 0) {
      alert('No items to export. Add some products first!');
      return;
    }

    try {
      // Get column headers from first item's keys
      const headers = Object.keys(items[0]);
      
      // Create CSV content
      const csvRows = [
        // Header row
        headers.join(','),
        // Data rows - wrap each value in quotes to handle commas
        ...items.map(item =>
          headers.map(header => `"${String(item[header] ?? '')}"`).join(',')
        )
      ];

      const csvContent = csvRows.join('\n');

      // Create blob and download link
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      
      // Set filename with current date
      const date = new Date().toISOString().split('T')[0];
      link.href = url;
      link.download = `eha_inventory_${date}.csv`;
      
      // Trigger download
      link.click();
      
      // Clean up
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to export CSV:', error);
      alert('Failed to export data. Please try again.');
    }
  };

  /**
   * Return all state and functions for use in components
   */
  return {
    items,
    addItem,
    updateItem,
    deleteItem,
    importSampleData,
    exportCSV
  };
}