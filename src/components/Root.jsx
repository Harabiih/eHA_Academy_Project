export default function Root() {
  return (
    <ThemeProvider>
      <App />
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        /* ===== THEME VARIABLES ===== */
        .light-theme {
          --bg-primary: #f8fafc;
          --bg-secondary: #ffffff;
          --bg-tertiary: #f1f5f9;
          --text-primary: #0f172a;
          --text-secondary: #64748b;
          --text-muted: #94a3b8;
          --border: #e2e8f0;
          --accent: #6366f1;
          --accent-hover: #4f46e5;
          --success: #10b981;
          --warning: #f59e0b;
          --danger: #ef4444;
          --info: #3b82f6;
          --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.05);
          --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.07);
          --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.1);
        }

        .dark-theme {
          --bg-primary: #0f172a;
          --bg-secondary: #1e293b;
          --bg-tertiary: #334155;
          --text-primary: #f1f5f9;
          --text-secondary: #cbd5e1;
          --text-muted: #94a3b8;
          --border: #334155;
          --accent: #818cf8;
          --accent-hover: #6366f1;
          --success: #34d399;
          --warning: #fbbf24;
          --danger: #f87171;
          --info: #60a5fa;
          --shadow-sm: 0 1px 2px rgba(0, 0, 0, 0.3);
          --shadow-md: 0 4px 6px rgba(0, 0, 0, 0.4);
          --shadow-lg: 0 10px 15px rgba(0, 0, 0, 0.5);
        }

        body {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          background: var(--bg-primary);
          color: var(--text-primary);
          line-height: 1.6;
          -webkit-font-smoothing: antialiased;
          transition: background 0.3s ease, color 0.3s ease;
        }

        /* ===== APP CONTAINER ===== */
        .app-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 24px;
        }

        /* ===== HEADER ===== */
        .app-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 2px solid var(--border);
        }

        .header-title h1 {
          font-size: 2rem;
          font-weight: 700;
          color: var(--accent);
          margin-bottom: 4px;
        }

        .subtitle {
          color: var(--text-secondary);
          font-size: 0.95rem;
        }

        .header-actions {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
        }

        /* ===== BUTTONS ===== */
        .btn-primary, .btn-secondary, .btn, .btn-icon {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 10px 18px;
          border: none;
          border-radius: 8px;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.2s ease;
          font-family: inherit;
        }

        .btn-primary {
          background: var(--accent);
          color: white;
        }

        .btn-primary:hover {
          background: var(--accent-hover);
          transform: translateY(-1px);
          box-shadow: var(--shadow-md);
        }

        .btn-secondary {
          background: var(--bg-secondary);
          color: var(--text-primary);
          border: 1px solid var(--border);
        }

        .btn-secondary:hover {
          background: var(--bg-tertiary);
        }

        .btn-icon {
          padding: 8px;
          background: transparent;
          color: var(--text-secondary);
        }

        .btn-icon:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .btn-icon.danger:hover {
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger);
        }

        /* ===== STATISTICS GRID ===== */
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 20px;
          margin-bottom: 32px;
        }

        .stats-card {
          background: var(--bg-secondary);
          padding: 20px;
          border-radius: 12px;
          border-left: 4px solid;
          display: flex;
          align-items: center;
          gap: 16px;
          box-shadow: var(--shadow-sm);
          transition: transform 0.2s ease;
        }

        .stats-card:hover {
          transform: translateY(-2px);
          box-shadow: var(--shadow-md);
        }

        .stats-icon {
          width: 48px;
          height: 48px;
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .stats-content {
          flex: 1;
        }

        .stats-label {
          font-size: 0.85rem;
          color: var(--text-secondary);
          margin-bottom: 4px;
        }

        .stats-value {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        /* ===== MAIN GRID ===== */
        .main-grid {
          display: grid;
          grid-template-columns: 400px 1fr;
          gap: 24px;
          align-items: start;
        }

        /* ===== PRODUCT FORM ===== */
        .product-form {
          background: var(--bg-secondary);
          padding: 24px;
          border-radius: 12px;
          box-shadow: var(--shadow-md);
          position: sticky;
          top: 24px;
        }

        .form-header {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-bottom: 24px;
        }

        .form-header h3 {
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        .form-group {
          margin-bottom: 16px;
        }

        .form-group label {
          display: block;
          font-size: 0.85rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 6px;
        }

        .form-group input,
        .form-group select {
          width: 100%;
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-primary);
          color: var(--text-primary);
          font-family: inherit;
          font-size: 0.95rem;
          transition: all 0.2s ease;
        }

        .form-group input:focus,
        .form-group select:focus {
          outline: none;
          border-color: var(--accent);
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .form-group input.error {
          border-color: var(--danger);
        }

        .error-text {
          display: block;
          color: var(--danger);
          font-size: 0.8rem;
          margin-top: 4px;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
          gap: 12px;
        }

        .btn.primary {
          width: 100%;
          margin-top: 8px;
          background: var(--accent);
          color: white;
          justify-content: center;
        }

        /* ===== INVENTORY SECTION ===== */
        .inventory-section {
          background: var(--bg-secondary);
          padding: 24px;
          border-radius: 12px;
          box-shadow: var(--shadow-md);
        }

        .inventory-header {
          margin-bottom: 20px;
        }

        .inventory-header h3 {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--text-primary);
        }

        /* ===== CONTROLS ===== */
        .controls {
          display: flex;
          gap: 12px;
          margin-bottom: 20px;
          flex-wrap: wrap;
        }

        .search-box {
          flex: 1;
          min-width: 250px;
          position: relative;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-primary);
        }

        .search-box svg {
          color: var(--text-muted);
        }

        .search-box input {
          flex: 1;
          border: none;
          background: transparent;
          color: var(--text-primary);
          font-family: inherit;
          outline: none;
        }

        .filter-group {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-primary);
        }

        .filter-group svg {
          color: var(--text-muted);
        }

        .filter-group select,
        .sort-select {
          border: none;
          background: transparent;
          color: var(--text-primary);
          font-family: inherit;
          outline: none;
          cursor: pointer;
        }

        .sort-select {
          padding: 10px 14px;
          border: 1px solid var(--border);
          border-radius: 8px;
          background: var(--bg-primary);
        }

        /* ===== TABLE ===== */
        .table-container {
          overflow-x: auto;
          border-radius: 8px;
        }

        .inventory-table {
          width: 100%;
          border-collapse: collapse;
        }

        .inventory-table th {
          padding: 12px;
          text-align: left;
          font-size: 0.8rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
          background: var(--bg-tertiary);
          border-bottom: 2px solid var(--border);
        }

        .inventory-table td {
          padding: 16px 12px;
          border-bottom: 1px solid var(--border);
          font-size: 0.9rem;
        }

        .inventory-table tbody tr {
          transition: background 0.15s ease;
        }

        .inventory-table tbody tr:hover {
          background: var(--bg-tertiary);
        }

        .inventory-table tbody tr.row-low {
          background: rgba(245, 158, 11, 0.05);
        }

        .inventory-table tbody tr.row-expired {
          background: rgba(239, 68, 68, 0.05);
        }

        /* ===== TABLE CELLS ===== */
        .medicine-cell {
          display: flex;
          flex-direction: column;
          gap: 4px;
        }

        .medicine-name {
          font-weight: 600;
          color: var(--text-primary);
        }

        .medicine-meta {
          font-size: 0.8rem;
          color: var(--text-secondary);
        }

        .batch-number {
          font-family: 'Courier New', monospace;
          font-size: 0.85rem;
          background: var(--bg-tertiary);
          padding: 4px 8px;
          border-radius: 4px;
          display: inline-block;
        }

        .category-tag {
          display: inline-block;
          padding: 4px 10px;
          background: var(--bg-tertiary);
          border-radius: 6px;
          font-size: 0.8rem;
          font-weight: 500;
        }

        .expiry-cell {
          display: flex;
          flex-direction: column;
          gap: 2px;
        }

        .expired-text {
          color: var(--danger);
          font-weight: 600;
          font-size: 0.75rem;
        }

        .expiring-text {
          color: var(--warning);
          font-weight: 500;
          font-size: 0.75rem;
        }

        .qty-container {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .qty-controls {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .qty-btn {
          width: 28px;
          height: 28px;
          display: flex;
          align-items: center;
          justify-content: center;
          border: 1px solid var(--border);
          border-radius: 6px;
          background: var(--bg-primary);
          color: var(--text-primary);
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .qty-btn:hover {
          background: var(--accent);
          color: white;
          border-color: var(--accent);
        }

        .qty-value {
          min-width: 40px;
          text-align: center;
          font-weight: 600;
          font-size: 1rem;
        }

        .reorder-level {
          font-weight: 600;
          color: var(--text-secondary);
        }

        .total-value {
          font-weight: 600;
          color: var(--success);
        }

        .action-buttons {
          display: flex;
          gap: 8px;
        }

        /* ===== BADGES ===== */
        .badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.03em;
        }

        .badge.ok {
          background: rgba(16, 185, 129, 0.1);
          color: var(--success);
          border: 1px solid rgba(16, 185, 129, 0.3);
        }

        .badge.low {
          background: rgba(245, 158, 11, 0.1);
          color: var(--warning);
          border: 1px solid rgba(245, 158, 11, 0.3);
        }

        .badge.critical {
          background: rgba(239, 68, 68, 0.1);
          color: var(--danger);
          border: 1px solid rgba(239, 68, 68, 0.3);
          animation: pulse 2s infinite;
        }

        .badge.empty {
          background: rgba(148, 163, 184, 0.1);
          color: var(--text-muted);
          border: 1px solid rgba(148, 163, 184, 0.3);
        }

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        /* ===== EMPTY STATE ===== */
        .empty-state {
          text-align: center;
          padding: 60px 20px;
          color: var(--text-secondary);
        }

        .empty-state svg {
          opacity: 0.3;
          margin-bottom: 16px;
        }

        .empty-state p {
          font-size: 1.1rem;
          font-weight: 600;
          margin-bottom: 8px;
        }

        .empty-state small {
          font-size: 0.9rem;
        }

        /* ===== FOOTER ===== */
        .footer {
          margin-top: 40px;
          padding-top: 24px;
          border-top: 1px solid var(--border);
          text-align: center;
          color: var(--text-muted);
          font-size: 0.85rem;
        }

        .footer p {
          margin-bottom: 4px;
        }

        .footer-note {
          font-size: 0.8rem;
          opacity: 0.8;
        }

        /* ===== RESPONSIVE ===== */
        @media (max-width: 1024px) {
          .main-grid {
            grid-template-columns: 1fr;
          }

          .product-form {
            position: static;
          }

          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .app-header {
            flex-direction: column;
            align-items: flex-start;
          }

          .header-actions {
            width: 100%;
          }

          .stats-grid {
            grid-template-columns: 1fr;
          }

          .controls {
            flex-direction: column;
          }

          .search-box,
          .filter-group,
          .sort-select {
            width: 100%;
          }

          .inventory-table {
            font-size: 0.85rem;
          }

          .inventory-table th,
          .inventory-table td {
            padding: 8px;
          }
        }
      `}</style>
    </ThemeProvider>
  );
}