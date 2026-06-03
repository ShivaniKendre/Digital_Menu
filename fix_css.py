import os

with open("css/dashboard.css", "r", encoding="utf-8") as f:
    lines = f.readlines()

new_lines = lines[:383]
with open("css/dashboard.css", "w", encoding="utf-8") as f:
    f.writelines(new_lines)

correct_css = """
/* QR Tab Specifics */
.qr-layout { display: flex; gap: 30px; align-items: flex-start; margin-top: 20px; }
.qr-grid-section { flex: 2; }
.qr-add-section { flex: 1; position: sticky; top: 20px;}
.tables-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }
.table-card { background: var(--panel-bg); border-radius: 12px; padding: 20px; border: 1px solid var(--border-color); }
.card-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
.card-top h3 { font-size: 1.2rem; font-weight: 600; }
.card-top span { font-size: 0.8rem; color: var(--text-secondary); }
.qr-container { background: #fff; padding: 15px; border-radius: 10px; display: flex; justify-content: center; margin-bottom: 15px; }
.qr-container img { max-width: 100%; height: auto; }
.card-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-size: 0.8rem; color: var(--text-secondary); }
.status-badge { color: var(--accent-teal); font-weight: 600; }
.token-text { font-family: monospace; font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 15px; }
.card-actions { display: flex; flex-wrap: wrap; gap: 10px; }
.btn-outline { background: transparent; border: 1px solid var(--border-color); color: var(--text-secondary); padding: 8px 12px; border-radius: 6px; font-size: 0.8rem; cursor: pointer; transition: 0.3s; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; }
.btn-outline:hover { background: rgba(255,255,255,0.05); }

.add-table-form { background: var(--panel-bg); padding: 30px; border-radius: 12px; border: 1px solid var(--border-color); }
.add-table-form select, .add-table-form input { width: 100%; padding: 12px; border: 1px solid var(--border-color); background: var(--bg-dark); color: white; border-radius: 6px; outline: none; margin-bottom: 15px; }
.info-block { background: rgba(255,255,255,0.02); border: 1px solid var(--border-color); padding: 15px; border-radius: 6px; font-size: 0.85rem; color: var(--text-secondary); line-height: 1.5; margin-bottom: 15px; }
.qr-works { margin-top: 30px; }
.qr-works h4 { margin-bottom: 15px; font-size: 0.95rem; }
.qr-works ul { list-style: none; }
.qr-works ul li { font-size: 0.85rem; color: var(--text-secondary); margin-bottom: 10px; display: flex; align-items: center; gap: 10px; }
.qr-works ul li span { width: 18px; height: 18px; border-radius: 50%; border: 1px solid var(--text-secondary); display: flex; align-items: center; justify-content: center; font-size: 0.6rem; flex-shrink: 0; }
"""

with open("css/dashboard.css", "a", encoding="utf-8") as f:
    f.write(correct_css)
