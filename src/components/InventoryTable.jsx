/**
 * InventoryTable.jsx - Inventory Display and Management Table
 * 
 * Main table component for displaying and managing pharmaceutical inventory.
 * Features advanced filtering, sorting, and inline actions.
 * 
 * Features:
 * - Multi-criteria filtering (search, location, category)
 * - Multiple sort options (name, quantity, expiry, value)
 * - Quick quantity adjustments (+/-)
 * - Restock functionality
 * - Delete with confirmation
 * - Visual indicators for stock levels and expiry
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Filter, 
  Plus, 
  Minus, 
  RefreshCw, 
  Trash2, 
  Package,
  Archive,
  TrendingDown,
  TrendingUp,
  AlertCircle,
  AlertTriangle
} from 'lucide-react';

/**
 * StockBadge Component
 * Visual indicator for stock level status
 * 
 * @param {Object} props
 * @param {number} props.qty - Current quantity
 * @param {number} props.reorder - Reorder level threshold
 */
function StockBadge({ qty, reorder }) {
  // Out of stock
  if (qty <= 0) {
    return (
      <span className="badge empty">
        <AlertCircle size={12} />
        Out of Stock
      </span>
    );
  }
  
  // Critical level (50% or less of reorder level)
  if (qty <= Math.floor(reorder * 0.5)) {
    return (
      <span className="badge critical">
        <AlertTriangle size={12} />
        Critical
      </span>
    );
  }
  
  // Low stock (at or below reorder level)
  if (qty <= reorder) {
    return (
      <span className="badge low">
        <TrendingDown size={12} />
        Low Stock
      </span>
    );
  }
  
  // Normal stock
  return (
    <span className="badge ok">
      <TrendingUp size={12} />
      In Stock
    </span>
  );
}

/**
 * Main InventoryTable Component
 * 
 * @param {Object} props
 * @param {Array} props.items - Array of inventory items
 * @param {Function} props.onUpdate - Callback to update an item
 * @param {Function} props.onDelete - Callback to delete an item
 */
export default function InventoryTable({ items, onUpdate, onDelete }) {
  // Filter and sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [filterLocation, setFilterLocation] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [sortBy, setSortBy] = useState('name');

  /**
   * Extract unique locations from items
   * Memoized to avoid recalculation on every render
   */
  const locations = useMemo(() => {
    const uniqueLocations = new Set(
      items.map(item => item.location || 'Main Store')
    );
    return ['All', ...Array.from(uniqueLocations)];
  }, [items]);

  /**
   * Extract unique categories from items
   */
  const categories = useMemo(() => {
    const uniqueCategories = new Set(
      items.map(item => item.category || 'General')
    );
    return ['All', ...Array.from(uniqueCategories)];
  }, [items]);

  /**
   * Filter and sort items based on current state
   * Memoized for performance - only recalculates when dependencies change
   */
  const filteredItems = useMemo(() => {
    return items
      // Apply filters
      .filter((item) => {
        // Location filter
        if (filterLocation !== 'All' && 
            (item.location || 'Main Store') !== filterLocation) {
          return false;
        }

        // Category filter
        if (filterCategory !== 'All' && 
            (item.category || 'General') !== filterCategory) {
          return false;
        }

        // Search query filter
        if (searchQuery) {
          const query = searchQuery.toLowerCase();
          return (
            (item.name || '').toLowerCase().includes(query) ||
            (item.batch || '').toLowerCase().includes(query) ||
            (item.supplier || '').toLowerCase().includes(query) ||
            (item.category || '').toLowerCase().includes(query)
          );
        }

        return true;
      })
      // Apply sorting
      .sort((a, b) => {
        switch (sortBy) {
          case 'name':
            return a.name.localeCompare(b.name);
          
          case 'qty':
            return b.qty - a.qty; // Descending order
          
          case 'expiry':
            return new Date(a.expiry) - new Date(b.expiry); // Earliest first
          
          case 'value':
            const valueA = (a.qty || 0) * (a.unitPrice || 0);
            const valueB = (b.qty || 0) * (b.unitPrice || 0);
            return valueB - valueA; // Highest value first
          
          default:
            return 0;
        }
      });
  }, [items, searchQuery, filterLocation, filterCategory, sortBy]);

  /**
   * Increment item quantity by 1
   */
  const handleIncrement = (id) => {
    const item = items.find(i => i.id === id);
    if (item) {
      onUpdate(id, { qty: (item.qty || 0) + 1 });
    }
  };

  /**
   * Decrement item quantity by 1 (minimum 0)
   */
  const handleDecrement = (id) => {
    const item = items.find(i => i.id === id);
    if (item) {
      onUpdate(id, { qty: Math.max(0, (item.qty || 0) - 1) });
    }
  };

  /**
   * Handle restock action
   * Prompts user for quantity and updates inventory
   */
  const handleRestock = (item) => {
    const amount = prompt(
      `Restock ${item.name}\n\nEnter quantity to add:`, 
      '10'
    );
    
    const numAmount = Number(amount);
    
    if (!isNaN(numAmount) && numAmount > 0) {
      onUpdate(item.id, { qty: (item.qty || 0) + numAmount });
    } else if (amount !== null) {
      // User entered something but it wasn't valid
      alert('Please enter a valid positive number');
    }
  };

  /**
   * Handle delete action with confirmation
   */
  const handleDelete = (item) => {
    const confirmed = confirm(
      `Are you sure you want to delete "${item.name}"?\n\n` +
      `Batch: ${item.batch}\n` +
      `This action cannot be undone.`
    );
    
    if (confirmed) {
      onDelete(item.id);
    }
  };

  /**
   * Calculate days until expiry
   */
  const getDaysToExpiry = (expiryDate) => {
    const expiry = new Date(expiryDate);
    const today = new Date();
    const diffTime = expiry - today;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  return (
    <div className="inventory-section">
      {/* Section Header */}
      <div className="inventory-header">
        <h3>
          <Archive size={20} />
          Inventory Items ({filteredItems.length})
        </h3>
      </div>

      {/* Filter Controls */}
      <div className="controls">
        {/* Search Box */}
        <div className="search-box">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search by name, batch, supplier, or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            aria-label="Search inventory"
          />
        </div>

        {/* Location Filter */}
        <div className="filter-group">
          <Filter size={16} />
          <select
            value={filterLocation}
            onChange={(e) => setFilterLocation(e.target.value)}
            aria-label="Filter by location"
          >
            {locations.map(location => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        {/* Category Filter */}
        <div className="filter-group">
          <Filter size={16} />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            aria-label="Filter by category"
          >
            {categories.map(category => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        {/* Sort Select */}
        <select
          className="sort-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="Sort inventory"
        >
          <option value="name">Sort: Name</option>
          <option value="qty">Sort: Quantity</option>
          <option value="expiry">Sort: Expiry Date</option>
          <option value="value">Sort: Total Value</option>
        </select>
      </div>

      {/* Table Container */}
      <div className="table-container">
        <table className="inventory-table">
          <thead>
            <tr>
              <th>Medicine</th>
              <th>Batch</th>
              <th>Category</th>
              <th>Expiry</th>
              <th>Location</th>
              <th>Supplier</th>
              <th>Quantity</th>
              <th>Reorder</th>
              <th>Value</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => {
              // Calculate item metrics
              const totalValue = (item.qty || 0) * (item.unitPrice || 0);
              const daysToExpiry = getDaysToExpiry(item.expiry);
              const isExpiringSoon = daysToExpiry <= 90 && daysToExpiry > 0;
              const isExpired = daysToExpiry <= 0;

              return (
                <tr
                  key={item.id}
                  className={`
                    ${item.qty <= (item.reorderLevel || 0) ? 'row-low' : ''}
                    ${isExpired ? 'row-expired' : ''}
                  `.trim()}
                >
                  {/* Medicine Name & Price */}
                  <td>
                    <div className="medicine-cell">
                      <div className="medicine-name">{item.name}</div>
                      <div className="medicine-meta">
                        Unit: ${Number(item.unitPrice).toFixed(2)}
                      </div>
                    </div>
                  </td>

                  {/* Batch Number */}
                  <td>
                    <span className="batch-number">{item.batch}</span>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="category-tag">
                      {item.category || 'General'}
                    </span>
                  </td>

                  {/* Expiry Date */}
                  <td>
                    <div className="expiry-cell">
                      <div>{item.expiry}</div>
                      {isExpired && (
                        <small className="expired-text">Expired</small>
                      )}
                      {isExpiringSoon && !isExpired && (
                        <small className="expiring-text">
                          {daysToExpiry} days left
                        </small>
                      )}
                    </div>
                  </td>

                  {/* Location */}
                  <td>{item.location}</td>

                  {/* Supplier */}
                  <td>{item.supplier}</td>

                  {/* Quantity Controls */}
                  <td>
                    <div className="qty-container">
                      <div className="qty-controls">
                        <button
                          className="qty-btn"
                          onClick={() => handleDecrement(item.id)}
                          aria-label="Decrease quantity"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="qty-value">{item.qty}</span>
                        <button
                          className="qty-btn"
                          onClick={() => handleIncrement(item.id)}
                          aria-label="Increase quantity"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <StockBadge 
                        qty={item.qty} 
                        reorder={item.reorderLevel || 0} 
                      />
                    </div>
                  </td>

                  {/* Reorder Level */}
                  <td>
                    <span className="reorder-level">{item.reorderLevel}</span>
                  </td>

                  {/* Total Value */}
                  <td>
                    <span className="total-value">
                      ${totalValue.toFixed(2)}
                    </span>
                  </td>

                  {/* Action Buttons */}
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon"
                        onClick={() => handleRestock(item)}
                        title="Restock item"
                        aria-label="Restock"
                      >
                        <RefreshCw size={16} />
                      </button>
                      <button
                        className="btn-icon danger"
                        onClick={() => handleDelete(item)}
                        title="Delete item"
                        aria-label="Delete"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}

            {/* Empty State */}
            {filteredItems.length === 0 && (
              <tr>
                <td colSpan={10} className="empty-state">
                  <Package size={48} />
                  <p>No items found</p>
                  <small>
                    Try adjusting your filters or add new products
                  </small>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}