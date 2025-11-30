import React, { useContext } from 'react'
import InventoryTable from './components/InventoryTable'
import ProductForm from './components/ProductForm'
import useInventory from './hooks/useInventory'
import { ThemeContext } from './context/ThemeContext'

export default function App() {
  const { items, addItem, updateItem, deleteItem, importSampleData, exportCSV } = useInventory()
  const { theme, toggleTheme } = useContext(ThemeContext)

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1>EHA Clinics — Pharmaceutical Inventory</h1>
          <p className="subtitle">Track medicines, batch & expiry, supplier, and stock levels with alerts.</p>
        </div>

        <div className="header-actions">
          <button className="btn" onClick={toggleTheme}>
            {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
          </button>
          <button className="btn" onClick={importSampleData}>Load Sample Data</button>
          <button className="btn" onClick={exportCSV}>Export CSV</button>
        </div>
      </header>

      <main className="main-grid">
        <section className="left">
          <ProductForm onAdd={addItem} />
        </section>

        <section className="right">
          <InventoryTable items={items} onUpdate={updateItem} onDelete={deleteItem} />
        </section>
      </main>

      <footer className="footer">Built for EHA Clinics </footer>
    </div>
  )
}
