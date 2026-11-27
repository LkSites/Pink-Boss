// Catálogo de Roupas da PINKBOSS STORE
const products = [
    {
        id: 1,
        category: 'vestidos',
        tag: 'Vestidos',
        name: 'Vestido Midi Fluido Rose Quartz',
        price: 229.90,
        image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Modelagem evasê com movimento suave, decote delicado e cintura marcada.',
        fullDesc: 'Confeccionado em tecido leve com forro confortável, perfeito para eventos diurnos, jantares e produções femininas cheias de elegância.'
    },
    {
        id: 2,
        category: 'alfaiataria',
        tag: 'Alfaiataria',
        name: 'Blazer Alongado Estruturado PinkBoss',
        price: 289.00,
        image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Corte de alfaiataria impecável com ombreiras suaves e caimento alinhado.',
        fullDesc: 'Peça-chave para elevar qualquer look em segundos, combinando com calça de alfaiataria, jeans reto ou sobre vestidos.'
    },
    {
        id: 3,
        category: 'alfaiataria',
        tag: 'Conjuntos',
        name: 'Conjunto Alfaiataria Colete & Calça Reta',
        price: 319.90,
        image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Conjunto versátil e sofisticado com caimento fluido e presença marcante.',
        fullDesc: 'Pode ser usado junto para um visual monocromático elegante ou separado para multiplicar as combinações do guarda-roupa.'
    },
    {
        id: 4,
        category: 'blusas',
        tag: 'Blusas & Camisas',
        name: 'Camisa Clássica em Viscose Acetinada',
        price: 159.90,
        image: 'https://images.unsplash.com/photo-1564257631407-4deb25f9c8e7?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Toque sedoso, botões discretos e caimento solto que valoriza todos os estilos.',
        fullDesc: 'Essencial no closet feminino, ideal para composições sofisticadas no trabalho ou produções despojadas com nozinho na barra.'
    },
    {
        id: 5,
        category: 'malhas',
        tag: 'Tricôs & Casacos',
        name: 'Cardigan em Tricô Macio Rosa Suave',
        price: 179.90,
        image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Trama aconchegante de toque macio para dias amenos ou ambientes climatizados.',
        fullDesc: 'Mantém a estrutura da peça após o uso e adiciona uma camada acolhedora e feminina a vestidos, regatas e camisetas.'
    },
    {
        id: 6,
        category: 'vestidos',
        tag: 'Vestidos',
        name: 'Vestido Curto Estampado Editorial',
        price: 199.90,
        image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85',
        shortDesc: 'Fresco, feminino e cheio de personalidade para passeios e fins de semana.',
        fullDesc: 'Tecido respirável com caimento leve e confortável, pensado para destacar a sua naturalidade em cada momento.'
    }
];

const WHATSAPP_NUMBER = '5511998765432';
let cart = [];

function formatBRL(value) {
    return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
        lucide.createIcons();
    }

    // 1. Menu Mobile
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('open');
    });

    document.querySelectorAll('.mobile-menu a').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
        });
    });

    // 2. Renderização, Busca e Filtros da Loja
    const productsGrid = document.getElementById('products-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('product-search');
    let currentCategory = 'todos';
    let currentSearch = '';

    function renderProducts() {
        const filtered = products.filter(p => {
            const matchCat = currentCategory === 'todos' || p.category === currentCategory;
            const matchText = p.name.toLowerCase().includes(currentSearch) ||
                              p.shortDesc.toLowerCase().includes(currentSearch) ||
                              p.tag.toLowerCase().includes(currentSearch);
            return matchCat && matchText;
        });

        if (filtered.length === 0) {
            productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted); padding: 30px 0;">Nenhuma peça encontrada para a sua busca.</p>`;
            return;
        }

        productsGrid.innerHTML = filtered.map(prod => `
            <article class="product-card">
                <div class="product-img-wrap" data-id="${prod.id}">
                    <img src="${prod.image}" alt="${prod.name}" loading="lazy">
                    <span class="product-tag">${prod.tag}</span>
                </div>
                <div class="product-body">
                    <h3 class="product-title" data-id="${prod.id}">${prod.name}</h3>
                    <p class="product-desc">${prod.shortDesc}</p>
                    <div class="product-footer">
                        <span class="product-price">${formatBRL(prod.price)}</span>
                        <button class="add-cart-btn" data-add="${prod.id}">
                            <i data-lucide="plus"></i> Sacola (M)
                        </button>
                    </div>
                </div>
            </article>
        `).join('');

        if (window.lucide) {
            lucide.createIcons();
        }

        document.querySelectorAll('.product-img-wrap, .product-title').forEach(el => {
            el.addEventListener('click', () => openProductModal(Number(el.dataset.id)));
        });

        document.querySelectorAll('.add-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                addToCart(Number(btn.dataset.add), 'M');
                openCart();
            });
        });
    }

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.filter;
            renderProducts();
        });
    });

    searchInput.addEventListener('input', (e) => {
        currentSearch = e.target.value.trim().toLowerCase();
        renderProducts();
    });

    renderProducts();

    // 3. Sacola Lateral + Checkout via WhatsApp
    const cartDrawer = document.getElementById('cart-drawer');
    const cartToggleBtn = document.getElementById('cart-toggle-btn');
    const cartCloseBtn = document.getElementById('cart-close-btn');
    const cartBackdrop = document.getElementById('cart-backdrop');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const cartCountEl = document.getElementById('cart-count');
    const cartTotalEl = document.getElementById('cart-total');
    const checkoutBtn = document.getElementById('checkout-btn');
    const checkoutFeedback = document.getElementById('checkout-feedback');

    function openCart() {
        cartDrawer.classList.add('open');
        cartDrawer.setAttribute('aria-hidden', 'false');
    }

    function closeCart() {
        cartDrawer.classList.remove('open');
        cartDrawer.setAttribute('aria-hidden', 'true');
    }

    cartToggleBtn.addEventListener('click', openCart);
    cartCloseBtn.addEventListener('click', closeCart);
    cartBackdrop.addEventListener('click', closeCart);

    function addToCart(productId, size = 'M') {
        const existing = cart.find(item => item.id === productId && item.size === size);
        if (existing) {
            existing.qty += 1;
        } else {
            const prod = products.find(p => p.id === productId);
            if (prod) cart.push({ ...prod, size, qty: 1 });
        }
        checkoutFeedback.classList.add('hidden');
        updateCartUI();
    }

    function updateCartUI() {
        const totalQty = cart.reduce((acc, item) => acc + item.qty, 0);
        const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

        cartCountEl.textContent = totalQty;
        cartTotalEl.textContent = formatBRL(totalPrice);

        if (cart.length === 0) {
            cartItemsContainer.innerHTML = `<p class="cart-empty">A sua sacola está vazia. Escolha as peças da coleção PINKBOSS STORE!</p>`;
            return;
        }

        cartItemsContainer.innerHTML = cart.map((item, idx) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <small>Tamanho: ${item.size}</small>
                    <span>${formatBRL(item.price * item.qty)}</span>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" data-dec="${idx}" aria-label="Diminuir">-</button>
                    <strong>${item.qty}</strong>
                    <button class="qty-btn" data-inc="${idx}" aria-label="Aumentar">+</button>
                </div>
            </div>
        `).join('');

        document.querySelectorAll('[data-inc]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.inc);
                if (cart[idx]) cart[idx].qty += 1;
                updateCartUI();
            });
        });

        document.querySelectorAll('[data-dec]').forEach(btn => {
            btn.addEventListener('click', () => {
                const idx = Number(btn.dataset.dec);
                if (cart[idx]) {
                    if (cart[idx].qty > 1) {
                        cart[idx].qty -= 1;
                    } else {
                        cart.splice(idx, 1);
                    }
                }
                updateCartUI();
            });
        });
    }

    updateCartUI();

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) return;

        const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
        const itemsList = cart.map(i => `• ${i.qty}x ${i.name} (Tam. ${i.size}) - ${formatBRL(i.price * i.qty)}`).join('\n');
        const message = encodeURIComponent(
            `Olá, PINKBOSS STORE! Gostaria de finalizar o pedido:\n\n${itemsList}\n\nTotal: ${formatBRL(totalPrice)}`
        );

        checkoutFeedback.textContent = 'A abrir o WhatsApp com os itens da sua sacola...';
        checkoutFeedback.classList.remove('hidden');

        window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${message}`, '_blank');
    });

    // 4. Modal de Detalhes e Escolha de Tamanho
    const productModal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    const closeModalBtn = document.getElementById('close-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');

    function openProductModal(id) {
        const prod = products.find(p => p.id === id);
        if (!prod) return;

        let selectedSize = 'M';
        const sizes = ['PP', 'P', 'M', 'G', 'GG'];

        modalBody.innerHTML = `
            <img src="${prod.image}" alt="${prod.name}" class="modal-prod-img">
            <div class="modal-prod-info">
                <span class="section-tag">${prod.tag}</span>
                <h2 class="section-title" style="font-size: 1.95rem; margin-bottom: 8px;">${prod.name}</h2>
                <p style="color: var(--text-muted); margin-bottom: 14px;">${prod.fullDesc}</p>
                <label style="font-size: 0.84rem; font-weight: 700;">Selecione o tamanho:</label>
                <div class="size-selector">
                    ${sizes.map(s => `<button type="button" class="size-option ${s === 'M' ? 'selected' : ''}" data-size="${s}">${s}</button>`).join('')}
                </div>
                <div style="display: flex; align-items: center; justify-content: space-between; gap: 16px;">
                    <strong style="font-size: 1.45rem; color: var(--rose-primary);">${formatBRL(prod.price)}</strong>
                    <button class="btn btn-rose" id="modal-add-btn">Adicionar à Sacola</button>
                </div>
            </div>
        `;

        productModal.classList.add('open');
        productModal.setAttribute('aria-hidden', 'false');

        document.querySelectorAll('.size-option').forEach(opt => {
            opt.addEventListener('click', () => {
                document.querySelectorAll('.size-option').forEach(o => o.classList.remove('selected'));
                opt.classList.add('selected');
                selectedSize = opt.dataset.size;
            });
        });

        document.getElementById('modal-add-btn').addEventListener('click', () => {
            addToCart(prod.id, selectedSize);
            closeProductModal();
            openCart();
        });
    }

    function closeProductModal() {
        productModal.classList.remove('open');
        productModal.setAttribute('aria-hidden', 'true');
    }

    closeModalBtn.addEventListener('click', closeProductModal);
    modalBackdrop.addEventListener('click', closeProductModal);

    // 5. Formulário de Atendimento VIP
    const vipForm = document.getElementById('vip-form');
    const vipSuccess = document.getElementById('vip-success');
    const vipSuccessText = document.getElementById('vip-success-text');
    const newVipBtn = document.getElementById('new-vip-btn');
    const phoneInput = document.getElementById('customer-phone');

    phoneInput.addEventListener('input', (e) => {
        let v = e.target.value.replace(/\D/g, '').slice(0, 11);
        if (v.length > 6) {
            v = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`;
        } else if (v.length > 2) {
            v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
        }
        e.target.value = v;
    });

    vipForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const customerName = document.getElementById('customer-name');
        const interest = document.getElementById('customer-interest');
        const size = document.getElementById('customer-size').value;

        let valid = true;
        [customerName, phoneInput, interest].forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('error');
                valid = false;
            } else {
                field.classList.remove('error');
            }
        });

        if (!valid) return;

        vipSuccessText.textContent = `Obrigada, ${customerName.value.trim()}! Recebemos a sua mensagem sobre "${interest.value.trim()}" (tamanho ${size}) e a nossa equipa entrará em contacto em breve.`;
        vipForm.style.display = 'none';
        vipSuccess.classList.remove('hidden');
    });

    newVipBtn.addEventListener('click', () => {
        vipForm.reset();
        vipForm.style.display = 'block';
        vipSuccess.classList.add('hidden');
    });

    // 6. Animação Reveal
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});