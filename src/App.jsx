/**
 * App.jsx - Main Application Component
 * 
 * This is the root component of the EHA Clinics Pharmaceutical Inventory System.
 * It manages the overall layout and coordinates between the form and table components.
 * 
 * Features:
 * - Dashboard statistics display
 * - Theme toggling (light/dark mode)
 * - Data import/export functionality
 * - Responsive layout management
 */

import React, { useContext, useMemo } from 'react';
import { 
  Package, 
  TrendingDown, 
  TrendingUp, 
  AlertCircle, 
  Download, 
  Upload, 
  Moon, 
  Sun 
} from 'lucide-react';

// Import custom components
import InventoryTable from './components/InventoryTable';
import ProductForm from './components/ProductForm';
import StatsCard from './components/StatsCard';

// Import custom hooks and context
import useInventory from './hooks/useInventory';
import { ThemeContext } from './context/ThemeContext';

/**
 * Main App Component
 * Renders the complete pharmaceutical inventory management interface
 */
export default function App() {
  // Get inventory management functions from custom hook
  const { 
    items, 
    addItem, 
    updateItem, 
    deleteItem, 
    importSampleData, 
    exportCSV 
  } = useInventory();

  // Get theme state and toggle function from context
  const { theme, toggleTheme } = useContext(ThemeContext);

  /**
   * Calculate dashboard statistics
   * Memoized to prevent unnecessary recalculations
   */
  const stats = useMemo(() => {
    const total = items.length;
    const lowStock = items.filter(i => i.qty > 0 && i.qty <= i.reorderLevel).length;
    const outOfStock = items.filter(i => i.qty <= 0).length;
    const totalValue = items.reduce((sum, i) => sum + (i.qty * i.unitPrice), 0);

    return { total, lowStock, outOfStock, totalValue };
  }, [items]);

  return (
    <div className="app-container">
      {/* 
        Header Section 
        Contains branding and action buttons
      */}
      <header className="app-header">
        <div className="header-content">
          <div className="header-title">
            <h1>Aifaa.ng</h1>
            <p className="subtitle">Pharmaceutical Inventory Management System</p>
          </div>
        </div>

        <div className="header-actions">
          {/* Theme toggle button */}
          <button 
            className="btn-secondary" 
            onClick={toggleTheme} 
            title="Toggle theme"
            aria-label="Toggle dark/light mode"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            {theme === 'light' ? 'Dark' : 'Light'} Mode
          </button>

          {/* Load sample data button */}
          <button 
            className="btn-secondary" 
            onClick={importSampleData}
            title="Load sample inventory data"
          >
            <Upload size={18} />
            Load Sample
          </button>

          {/* Export to CSV button */}
          <button 
            className="btn-primary" 
            onClick={exportCSV}
            title="Export inventory to CSV file"
          >
            <Download size={18} />
            Export CSV
          </button>
        </div>
      </header>

      {/* 
        Statistics Dashboard 
        Displays key metrics at a glance
      */}
      <div className="stats-grid">
        <StatsCard
          icon={Package}
          label="Total Products"
          value={stats.total}
          color="#6366f1"
        />
        <StatsCard
          icon={TrendingDown}
          label="Low Stock Items"
          value={stats.lowStock}
          color="#f59e0b"
        />
        <StatsCard
          icon={AlertCircle}
          label="Out of Stock"
          value={stats.outOfStock}
          color="#ef4444"
        />
        <StatsCard
          icon={TrendingUp}
          label="Total Inventory Value"
          value={`$${stats.totalValue.toFixed(2)}`}
          color="#10b981"
        />
      </div>

      {/* 
        Main Content Grid 
        Two-column layout: form sidebar + inventory table
      */}
      <div className="main-grid">
        {/* Left sidebar - Product form */}
        <aside className="sidebar">
          <ProductForm onAdd={addItem} />
        </aside>

        {/* Right content - Inventory table */}
        <main className="main-content">
          <InventoryTable 
            items={items} 
            onUpdate={updateItem} 
            onDelete={deleteItem} 
          />
        </main>
      </div>

      {/* 
        Footer Section 
        Copyright and system information
      */}
      <footer className="footer">
        <p>© 2025 Aifaa.ng • Pharmaceutical Inventory System</p>
        <p className="footer-note">
          Stock alerts trigger when inventory reaches reorder level or below
        </p>
      </footer>
    </div>
  );
}