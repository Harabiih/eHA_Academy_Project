import { useEffect, useState } from 'react'
import { saveAs } from 'file-saver'

const DB_NAME = 'eha_inventory_db'
const STORE_NAME = 'eha_inventory_store'
const VERSION = 1

// sample data
const sample = [
  {
    id: 1,
    name: 'Paracetamol 500mg',
    batch: 'A123',
    expiry: '2026-03-01',
    supplier: 'PharmaSupply Ltd',
    location: 'Main Store',
    unitPrice: 0.05,
    qty: 150,
    reorderLevel: 50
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
    reorderLevel: 40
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
    reorderLevel: 10
  }
]

export default function useInventory() {
  const [db, setDb] = useState(null)
  const [items, setItems] = useState([])

  // ---------------------------
  // INITIALIZE DATABASE
  // ---------------------------
  useEffect(() => {
    const request = indexedDB.open(DB_NAME, VERSION)

    request.onupgradeneeded = (event) => {
      const database = event.target.result
      if (!database.objectStoreNames.contains(STORE_NAME)) {
        database.createObjectStore(STORE_NAME, { keyPath: 'id' })
      }
    }

    request.onsuccess = (event) => {
      setDb(event.target.result)
    }

    request.onerror = () => {
      console.error('Failed to open IndexedDB')
    }
  }, [])

  // ---------------------------
  // LOAD ALL ITEMS ON DB READY
  // ---------------------------
  useEffect(() => {
    if (!db) return
    const tx = db.transaction(STORE_NAME, 'readonly')
    const store = tx.objectStore(STORE_NAME)
    const req = store.getAll()

    req.onsuccess = () => setItems(req.result)
  }, [db])

  // ---------------------------
  // CRUD FUNCTIONS
  // ---------------------------

  const addItem = (item) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)
    const newItem = { ...item, id: Date.now() }

    store.add(newItem)

    tx.oncomplete = () => {
      setItems((prev) => [newItem, ...prev])
    }
  }

  const updateItem = (id, updates) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)

    const updated = items.find((i) => i.id === id)
    const updatedItem = { ...updated, ...updates }

    store.put(updatedItem)

    tx.oncomplete = () => {
      setItems((prev) =>
        prev.map((i) => (i.id === id ? updatedItem : i))
      )
    }
  }

  const deleteItem = (id) => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)

    store.delete(id)

    tx.oncomplete = () => {
      setItems((prev) => prev.filter((i) => i.id !== id))
    }
  }

  // ---------------------------
  // IMPORT SAMPLE DATA
  // ---------------------------
  const importSampleData = () => {
    const tx = db.transaction(STORE_NAME, 'readwrite')
    const store = tx.objectStore(STORE_NAME)

    sample.forEach((item) => store.put(item))

    tx.oncomplete = () => setItems(sample)
  }

  // ---------------------------
  // EXPORT CSV
  // ---------------------------
  const exportCSV = () => {
    if (!items.length) return

    const header = Object.keys(items[0])
    const rows = [header.join(',')]

    items.forEach((row) => {
      rows.push(header.map((h) => `"${row[h] ?? ''}"`).join(','))
    })

    const blob = new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8;' })
    saveAs(blob, 'eha_inventory.csv')
  }

  return {
    items,
    addItem,
    updateItem,
    deleteItem,
    importSampleData,
    exportCSV
  }
}
