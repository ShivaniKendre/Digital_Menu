const urlParams = new URLSearchParams(window.location.search);
const TABLE_NUMBER = urlParams.get('table') || 1;

let menuData = [];
let cart = [];
let activeCategory = 'All';
let currentSearch = '';

// Modal logic state
let currentModalItem = null;
let currentModalQty = 1;

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('table-display').innerText = `| Table ${TABLE_NUMBER}`;
    
    // Resume memory cart from AR.html
    const lsCart = localStorage.getItem('saveur_cart');
    if(lsCart) cart = JSON.parse(lsCart);
    
    fetchMenu();
    setupCart();
    
    // Auto update cart UI if elements resumed
    if(cart.length > 0) updateCartUI();
});

async function fetchMenu() {
    try {
        const res = await fetch('api/get_menu.php');
        const json = await res.json();
        if(json.status === 'success') {
            menuData = json.data;
            renderMenu();
        }
    } catch(e) { console.error(e); }
}

function filterMenu(category) {
    activeCategory = category;
    document.querySelectorAll('.filter-btn').forEach(b => {
        b.classList.toggle('active', b.innerText.includes(category) || (category==='All' && b.innerText==='All'));
    });
    renderMenu();
}

function searchMenu() {
    currentSearch = document.getElementById('search-input').value.toLowerCase();
    renderMenu();
}

function renderMenu() {
    const grid = document.getElementById('menu-grid');
    
    let filtered = menuData;
    if(activeCategory !== 'All') {
        filtered = filtered.filter(i => i.category === activeCategory);
    }
    if(currentSearch) {
        filtered = filtered.filter(i => i.name.toLowerCase().includes(currentSearch));
    }
    
    if(filtered.length === 0) {
        grid.innerHTML = '<p style="color:var(--text-secondary); text-align:center; width: 100%;">No dishes found.</p>';
        return;
    }
    
    grid.innerHTML = filtered.map(item => {
        const vegClass = parseInt(item.is_veg) === 1 ? 'diet-veg' : 'diet-nonveg';
        return `
            <div class="menu-card" onclick="openItemModal(${item.id})">
                <div class="card-image-box" style="background-image: url('${item.image_url}')">
                    <div class="diet-icon ${vegClass}"><div></div></div>
                    ${item.model_url ? '<div class="ar-badge">AR</div>' : ''}
                </div>
                <div class="card-content">
                    <div class="card-category">${item.category}</div>
                    <h3 class="serif">${item.name}</h3>
                    <p>${item.description.substring(0, 60)}...</p>
                    <div class="card-footer">
                        <span class="price">₹${item.price}</span>
                        <button class="btn-add" onclick="event.stopPropagation(); fastAdd(${item.id})">+ Add</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Modal Logic
function openItemModal(id) {
    currentModalItem = menuData.find(i => i.id == id);
    if(!currentModalItem) return;
    
    currentModalQty = 1;
    document.getElementById('modal-qty').innerText = currentModalQty;
    document.getElementById('modal-title').innerText = currentModalItem.name;
    document.getElementById('modal-desc').innerText = currentModalItem.description;
    document.getElementById('modal-price').innerText = `₹${currentModalItem.price}`;
    
    // Spice
    let spiceHtml = '';
    const level = parseInt(currentModalItem.spice_level) || 1;
    for(let i=0; i<3; i++) {
        spiceHtml += `<div class="dot ${i < level ? '' : 'inactive'}"></div>`;
    }
    document.getElementById('modal-spice').innerHTML = spiceHtml;
    document.getElementById('modal-spice-text').innerText = level === 1 ? 'Mild' : level === 2 ? 'Medium' : 'Hot';
    
    // AR
    const arWrapper = document.getElementById('ar-embed-wrapper');
    arWrapper.style.display = 'none';
    arWrapper.innerHTML = '';
    
    const arBtn = document.getElementById('btn-ar');
    if(currentModalItem.model_url) {
        arBtn.style.display = 'flex';
        arBtn.onclick = () => {
            window.location.href = `ar.html?id=${currentModalItem.id}&table=${TABLE_NUMBER}`;
        };
    } else {
        arBtn.style.display = 'none';
    }
    
    document.getElementById('modal-add-btn').onclick = () => {
        addToCart(currentModalItem.id, currentModalQty);
        closeItemModal();
    };
    
    document.getElementById('item-modal').classList.add('show');
}

function closeItemModal() {
    document.getElementById('item-modal').classList.remove('show');
    document.getElementById('ar-embed-wrapper').innerHTML = ''; // halt rendering
}

function modifyModalQty(delta) {
    if(currentModalQty + delta > 0) {
        currentModalQty += delta;
        document.getElementById('modal-qty').innerText = currentModalQty;
    }
}

// Cart Logic
function setupCart() {
    document.getElementById('cart-toggle').addEventListener('click', () => {
        document.getElementById('cart-panel').classList.add('open');
    });
    document.getElementById('close-cart').addEventListener('click', () => {
        document.getElementById('cart-panel').classList.remove('open');
    });
    document.getElementById('checkout-btn').addEventListener('click', processPayment);
}

function fastAdd(id) {
    addToCart(id, 1);
}

function addToCart(id, qty) {
    const item = menuData.find(i => i.id == id);
    const existing = cart.find(i => i.id == id);
    
    if(existing) {
        existing.quantity += qty;
    } else {
        cart.push({...item, quantity: qty});
    }
    
    // Sync to local storage
    localStorage.setItem('saveur_cart', JSON.stringify(cart));
    
    updateCartUI();
}

function updateCartUI() {
    const count = cart.reduce((sum, i) => sum + i.quantity, 0);
    document.getElementById('cart-badge').innerText = count;
    
    const itemsContainer = document.getElementById('cart-items');
    if(cart.length === 0) {
        itemsContainer.innerHTML = '<p style="color:var(--text-secondary)">Cart is empty</p>';
        document.getElementById('cart-total').innerText = '₹0';
        return;
    }
    
    let total = 0;
    itemsContainer.innerHTML = cart.map(item => {
        total += item.price * item.quantity;
        return `
            <div class="cart-item">
                <div>
                    <h4 class="serif">${item.name}</h4>
                    <span style="color:var(--text-secondary); font-size:0.85rem">₹${item.price} x ${item.quantity}</span>
                </div>
                <div style="font-weight:600; color:var(--accent-gold)">₹${item.price * item.quantity}</div>
            </div>
        `;
    }).join('');
    
    document.getElementById('cart-total').innerText = `₹${total}`;
}

async function processPayment() {
    if(cart.length === 0) return;
    
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    const payload = {
        table_number: TABLE_NUMBER,
        total_amount: totalAmount,
        items: cart.map(i => ({ id: i.id, quantity: i.quantity }))
    };

    try {
        const res = await fetch('api/place_order.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        
        const result = await res.json();
        if(result.status === 'success') {
            alert('Order Placed Successfully! Sent to kitchen.');
            cart = [];
            localStorage.removeItem('saveur_cart');
            updateCartUI();
            document.getElementById('cart-panel').classList.remove('open');
        } else {
            alert('Error: ' + result.message);
        }
    } catch(e) {
        alert('Network Error');
    }
}
