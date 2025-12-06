# 📦 EHA Clinics Pharmaceutical Inventory Tracker

A modern, lightweight **React-based pharmaceutical inventory management system** for EHA Clinics.  
The application helps healthcare workers track essential medicines, monitor expiry dates, prevent stockouts, and maintain updated stock records, all using **local browser storage**, without requiring a backend server.

## 🔥 Features

### **1. Local Browser Database**
- Uses `localStorage` to save all inventory records.
- No backend required — works fully offline.
- Data persists across browser sessions.

### **2. Smart Stock-Level Indicators**
The system automatically highlights stock levels:
- 🟥 **Critical** – Stock is below 50% of reorder level  
- 🟧 **Low** – Stock is below reorder level  
- 🟩 **Healthy** – Stock is above reorder level  
- ⬛ **Out of Stock** – Quantity is `0`

### **3. Inventory Management**
- Add new pharmaceutical items  
- Update existing stock  
- Delete items  
- Auto-generate unique item IDs  
- Track suppliers, batches, unit price, and storage location  

### **4. Expiry Date Tracking**
- Shows expiry date for each drug  
- Helps clinics reduce wastage and plan procurement  

### **5. CSV Export**
- Export the entire inventory list to CSV with one click  
- Supports reporting & documentation  

## Usage
- npm install
- npm run dev

## Submitted by:
Hauwa Muhammad Bukar

