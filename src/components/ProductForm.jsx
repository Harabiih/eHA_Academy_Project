import React, { useState } from 'react'

const initial = {
  name: '',
  batch: '',
  expiry: '',
  supplier: '',
  location: '',
  unitPrice: '',
  qty: '',
  reorderLevel: ''
}

export default function ProductForm({ onAdd }) {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Name is required'
    if (!form.batch.trim()) err.batch = 'Batch is required'
    if (!form.expiry.trim()) err.expiry = 'Expiry date is required'
    if (!form.qty || Number(form.qty) < 0) err.qty = 'Quantity must be >= 0'
    if (!form.reorderLevel || Number(form.reorderLevel) < 0) err.reorderLevel = 'Reorder level >= 0'
    return err
  }

  const submit = (e) => {
    e.preventDefault()
    const err = validate()
    if (Object.keys(err).length) return setErrors(err)

    onAdd({
      ...form,
      unitPrice: parseFloat(form.unitPrice || 0),
      qty: Number(form.qty || 0),
      reorderLevel: Number(form.reorderLevel || 0)
    })

    setForm(initial)
    setErrors({})
  }

  return (
    <form className="product-form" onSubmit={submit}>
      <h3>Add / Receive Product</h3>

      <label>Medicine name</label>
      <input name="name" value={form.name} onChange={change} placeholder="e.g. Paracetamol 500mg" />
      {errors.name && <small className="error">{errors.name}</small>}

      <div className="row">
        <div>
          <label>Batch</label>
          <input name="batch" value={form.batch} onChange={change} />
        </div>

        <div>
          <label>Expiry</label>
          <input type="date" name="expiry" value={form.expiry} onChange={change} />
        </div>
      </div>

      <label>Supplier</label>
      <input name="supplier" value={form.supplier} onChange={change} placeholder="Supplier name" />

      <div className="row">
        <div>
          <label>Location</label>
          <input name="location" value={form.location} onChange={change} placeholder="e.g. Lamido" />
        </div>

        <div>
          <label>Unit Price</label>
          <input name="unitPrice" value={form.unitPrice} onChange={change} placeholder="0.00" />
        </div>
      </div>

      <div className="row">
        <div>
          <label>Quantity</label>
          <input name="qty" value={form.qty} onChange={change} />
          {errors.qty && <small className="error">{errors.qty}</small>}
        </div>

        <div>
          <label>Reorder Level</label>
          <input name="reorderLevel" value={form.reorderLevel} onChange={change} />
          {errors.reorderLevel && <small className="error">{errors.reorderLevel}</small>}
        </div>
      </div>

      <button className="btn primary" type="submit">Add / Update Stock</button>
    </form>
  )
}
