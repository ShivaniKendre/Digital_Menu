const notifySound = document.getElementById('notify-sound');
let lastOrderCount = 0;

document.addEventListener('DOMContentLoaded', () => {
    updateTime();
    setInterval(updateTime, 1000);
    
    fetchData();
    setInterval(fetchData, 3000);
    
    initTables();
});

function updateTime() {
    const now = new Date();
    const options = { weekday: 'long', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true };
    document.getElementById('datetime-display').innerText = now.toLocaleString('en-US', options);
}

function switchTab(tab, event) {
    if(event) event.preventDefault();
    document.querySelectorAll('.tab-content').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.nav-item').forEach(el => el.classList.remove('active'));
    
    document.getElementById('tab-' + tab).classList.add('active');
    if(event) event.currentTarget.classList.add('active');
}

async function fetchData() {
    try {
        // Fetch Stats
        const statRes = await fetch('api/get_stats.php');
        const stats = await statRes.json();
        if (stats.status === 'success') {
            document.getElementById('stat-pending').innerText = stats.data.pending_orders;
            document.getElementById('stat-revenue').innerText = '₹' + parseFloat(stats.data.today_revenue).toFixed(2);
            document.getElementById('stat-total').innerText = stats.data.total_orders;
            document.getElementById('stat-dishes').innerText = stats.data.live_dishes;
        }

        // Fetch Orders
        const orderRes = await fetch('api/get_orders.php');
        const orderData = await orderRes.json();
        
        if (orderData.status === 'success') {
            const orders = orderData.data;
            
            const currentNewOrders = orders.filter(o => o.status === 'New').length;
            if (currentNewOrders > lastOrderCount) {
                notifySound.play().catch(e => console.log(e));
            }
            lastOrderCount = currentNewOrders;
            
            renderPipeline(orders);
            renderTable(orders);
        }
    } catch (e) {
        console.error("Error fetching data:", e);
    }
}

function renderPipeline(orders) {
    const cols = {
        'New': document.getElementById('col-pending'),
        'Confirmed': document.getElementById('col-confirmed'),
        'Preparing': document.getElementById('col-preparing'),
        'Served': document.getElementById('col-served')
    };
    
    Object.values(cols).forEach(col => col.innerHTML = '');
    let counts = { 'New': 0, 'Confirmed': 0, 'Preparing': 0, 'Served': 0 };

    orders.forEach(order => {
        const status = order.status;
        counts[status] = (counts[status] || 0) + 1;
        
        const nextAction = status === 'New' ? `<button class="pipeline-action" onclick="updateOrderStatus(${order.id}, 'Confirmed')">Confirm Order</button>` :
                           status === 'Confirmed' ? `<button class="pipeline-action" onclick="updateOrderStatus(${order.id}, 'Preparing')">Send to Kitchen</button>` :
                           status === 'Preparing' ? `<button class="pipeline-action" onclick="updateOrderStatus(${order.id}, 'Served')">Mark Served</button>` : '';

        const targetCol = cols[status] || cols['New'];
        
        targetCol.innerHTML += `
            <div class="pipeline-item status-${status}">
                <h4>TK-${order.id.toString().padStart(4, '0')}</h4>
                <p>Table ${order.table_number}</p>
                <div style="font-size: 0.75rem; margin-top: 5px; color: #8b92a5;">${order.items.substring(0, 30)}...</div>
                ${nextAction}
            </div>
        `;
    });

    document.getElementById('count-pending').innerText = counts['New'] || 0;
    document.getElementById('count-confirmed').innerText = counts['Confirmed'] || 0;
    document.getElementById('count-preparing').innerText = counts['Preparing'] || 0;
    document.getElementById('count-served').innerText = counts['Served'] || 0;
    
    if(!counts['New']) cols['New'].innerHTML = '<div class="empty-col">No pending orders</div>';
    if(!counts['Confirmed']) cols['Confirmed'].innerHTML = '<div class="empty-col">No confirmed orders</div>';
    if(!counts['Preparing']) cols['Preparing'].innerHTML = '<div class="empty-col">No preparing orders</div>';
    if(!counts['Served']) cols['Served'].innerHTML = '<div class="empty-col">No served orders</div>';
}

function renderTable(orders) {
    const tbody = document.getElementById('recent-orders-body');
    tbody.innerHTML = orders.slice(0, 10).map(order => `
        <tr>
            <td style="font-weight: 600;">TK-${order.id.toString().padStart(4, '0')}</td>
            <td>Table ${order.table_number}</td>
            <td>₹${parseFloat(order.total_amount).toFixed(2)}</td>
            <td><span class="kanban-badge" style="background: transparent; border: 1px solid var(--accent-teal)">${order.status === 'New' ? 'Pending' : order.status}</span></td>
            <td style="color: var(--text-secondary)">${new Date(order.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</td>
        </tr>
    `).join('');
}

async function updateOrderStatus(orderId, newStatus) {
    try {
        await fetch('api/update_order.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ order_id: orderId, status: newStatus })
        });
        fetchData();
    } catch (e) {
        console.error(e);
    }
}

// QR Code logic and Tables Management
let restaurantTables = [
    { id: 'T1', guests: 4, active: true },
    { id: 'T2', guests: 2, active: true },
    { id: 'T3', guests: 6, active: true },
    { id: 'T4', guests: 4, active: true }
];

function initTables() {
    const saved = localStorage.getItem('luxe_tables');
    if(saved) restaurantTables = JSON.parse(saved);
    renderTables();
}

function saveTables() {
    localStorage.setItem('luxe_tables', JSON.stringify(restaurantTables));
}

function renderTables() {
    const grid = document.getElementById('tables-grid');
    grid.innerHTML = '';
    
    document.getElementById('table-count-header').innerText = `${restaurantTables.length} tables configured`;
    
    const currentDomain = window.location.host; 
    const baseUrl = window.location.protocol + '//' + currentDomain + '/Digital_Menu/index.html?table=';
    
    restaurantTables.forEach(t => {
        const url = baseUrl + encodeURIComponent(t.id);
        const token = `table_token_${t.id.toLowerCase()}`;
        
        const card = document.createElement('div');
        card.className = 'table-card';
        card.innerHTML = `
            <div class="card-top">
                <h3>Table ${t.id}</h3>
                <span><i class="fa-regular fa-user"></i> ${t.guests} guests</span>
            </div>
            <div class="qr-container" id="qr-${t.id}"></div>
            <div class="card-meta">
                <span>0 active · 0 total</span>
                <span class="status-badge" style="color: ${t.active ? 'var(--accent-teal)' : 'red'}">${t.active ? 'Active' : 'Offline'}</span>
            </div>
            <div class="token-text">${token}</div>
            <div class="card-actions">
                <button class="btn-outline"><i class="fa-solid fa-download"></i> Download QR</button>
                <a href="${url}" target="_blank" class="btn-outline" style="text-decoration:none"><i class="fa-solid fa-arrow-up-right-from-square"></i> Open Menu</a>
                <button class="btn-outline" onclick="toggleTable('${t.id}')">${t.active ? 'Deactivate' : 'Activate'}</button>
            </div>
        `;
        grid.appendChild(card);
        
        new QRCode(document.getElementById(`qr-${t.id}`), {
            text: url,
            width: 128,
            height: 128,
            colorDark : "#000000",
            colorLight : "#ffffff",
            correctLevel : QRCode.CorrectLevel.M
        });
    });
}

function createNewTable() {
    const name = document.getElementById('new-table-name').value.trim();
    const guests = document.getElementById('new-table-capacity').value;
    
    if(!name) { alert("Please enter a table name"); return; }
    if(restaurantTables.find(t => t.id === name)) { alert("Table already exists"); return; }
    
    restaurantTables.push({ id: name, guests: parseInt(guests), active: true });
    saveTables();
    renderTables();
    
    document.getElementById('new-table-name').value = '';
}

function toggleTable(id) {
    const table = restaurantTables.find(t => t.id === id);
    if(table) {
        table.active = !table.active;
        saveTables();
        renderTables();
    }
}
