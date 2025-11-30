import React, { useState, useMemo } from 'react'

function StockBadge({ qty, reorder }) {
  if (qty <= 0) return <span className="badge empty">Out</span>
  if (qty <= Math.floor(reorder * 0.5)) return <span className="badge critical">Critical</span>
  if (qty <= reorder) return <span className="badge low">Low</span>
  return <span className="badge ok">OK</span>
}

export default function InventoryTable({ items, onUpdate, onDelete }) {
  const [query, setQuery] = useState('')
  const [filterLocation, setFilterLocation] = useState('All')
  const [sort, setSort] = useState('name')

  const [editing, setEditing] = useState(null) // <<--- ADDED

  const locations = useMemo(() => ['All', ...new Set(items.map(i => i.location || 'Main Store'))], [items])

  const filtered = useMemo(() => {
    return items
      .filter((it) => {
        if (filterLocation !== 'All' && (it.location || 'Main Store') !== filterLocation) return false
        if (!query) return true
        const q = query.toLowerCase()
        return (
          (it.name || '').toLowerCase().includes(q) ||
          (it.batch || '').toLowerCase().includes(q) ||
          (it.supplier || '').toLowerCase().includes(q)
        )
      })
      .sort((a, b) => {
        if (sort === 'name') return a.name.localeCompare(b.name)
        if (sort === 'qty') return b.qty - a.qty
        if (sort === 'expiry') return new Date(a.expiry) - new Date(b.expiry)
        return 0
      })
  }, [items, query, filterLocation, sort])

  const increment = (id) => {
    const found = items.find(i => i.id === id)
    onUpdate(id, { qty: (found.qty || 0) + 1 })
  }
  const decrement = (id) => {
    const found = items.find(i => i.id === id)
    onUpdate(id, { qty: Math.max(0, (found.qty || 0) - 1) })
  }

  return (
    <div className="inventory">

      {/* CONTROLS */}
      <div className="controls">
        <input
          placeholder="Search by name, batch, supplier"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <select value={filterLocation} onChange={(e) => setFilterLocation(e.target.value)}>
          {locations.map(loc => <option key={loc} value={loc}>{loc}</option>)}
        </select>

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="name">Sort: Name</option>
          <option value="qty">Sort: Quantity</option>
          <option value="expiry">Sort: Expiry</option>
        </select>
      </div>

      {/* TABLE */}
      <table className="inventory-table">
        <thead>
          <tr>
            <th>Medicine</th>
            <th>Batch</th>
            <th>Expiry</th>
            <th>Location</th>
            <th>Supplier</th>
            <th>Qty</th>
            <th>Reorder</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((it) => (
            <tr key={it.id} className={it.qty <= (it.reorderLevel || 0) ? 'row-low' : ''}>
              
              <td>
                <div className="name">{it.name}</div>
                <div className="meta">Unit: ${Number(it.unitPrice).toFixed(2)}</div>
              </td>

              <td>{it.batch}</td>
              <td>{it.expiry}</td>
              <td>{it.location}</td>
              <td>{it.supplier}</td>

              <td>
                <div className="qty-cell">
                  <button className="mini" onClick={() => decrement(it.id)}>-</button>
                  <span className="qty">{it.qty}</span>
                  <button className="mini" onClick={() => increment(it.id)}>+</button>
                </div>
                <StockBadge qty={it.qty} reorder={it.reorderLevel || 0} />
              </td>

              <td>{it.reorderLevel}</td>

              <td>
                <button
                  className="btn"
                  onClick={() => setEditing(it)} // <<--- OPEN MODAL
                >
                  Edit
                </button>

                <button
                  className="btn danger"
                  onClick={() => {
                    if (confirm('Delete this item?')) onDelete(it.id)
                  }}
                >
                  Delete
                </button>
              </td>

            </tr>
          ))}

          {filtered.length === 0 && (
            <tr><td colSpan={8} style={{ textAlign: 'center', opacity: 0.8 }}>No items found.</td></tr>
          )}
        </tbody>
      </table>

      {/* ============================
          EDIT MODAL (FULL ITEM EDIT)
      ============================ */}
      {editing && (
        <div className="modal-backdrop">
          <div className="modal">
            <h3>Edit Item</h3>

            <label>Name</label>
            <input
              value={editing.name}
              onChange={(e) => setEditing({ ...editing, name: e.target.value })}
            />

            <label>Batch</label>
            <input
              value={editing.batch}
              onChange={(e) => setEditing({ ...editing, batch: e.target.value })}
            />

            <label>Expiry</label>
            <input
              type="date"
              value={editing.expiry}
              onChange={(e) => setEditing({ ...editing, expiry: e.target.value })}
            />

            <label>Location</label>
            <input
              value={editing.location}
              onChange={(e) => setEditing({ ...editing, location: e.target.value })}
            />

            <label>Supplier</label>
            <input
              value={editing.supplier}
              onChange={(e) => setEditing({ ...editing, supplier: e.target.value })}
            />

            <label>Quantity</label>
            <input
              type="number"
              value={editing.qty}
              onChange={(e) => setEditing({ ...editing, qty: Number(e.target.value) })}
            />

            <label>Reorder Level</label>
            <input
              type="number"
              value={editing.reorderLevel}
              onChange={(e) => setEditing({ ...editing, reorderLevel: Number(e.target.value) })}
            />

            <div className="modal-actions">
              <button
                className="btn"
                onClick={() => {
                  onUpdate(editing.id, editing)
                  setEditing(null)
                }}
              >
                Save
              </button>

              <button className="btn danger" onClick={() => setEditing(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  )
}
