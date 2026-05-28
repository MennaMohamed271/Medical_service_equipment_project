let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    let activeCategory = 'all';
    let checkedEquipment = false;
    let maxPrice = 1000;

    function addToCart(name) {
        cart.push(name);
        localStorage.setItem('cart', JSON.stringify(cart));
        showToast(`✅ ${name} added to cart!`);
    }

    function showToast(msg) {
        const t = document.getElementById('toast');
        t.textContent = msg;
        t.classList.add('show');
        setTimeout(() => t.classList.remove('show'), 2500);
    }

    function filterCategory(cat, btn) {
        activeCategory = cat;
        document.querySelectorAll('.cat-tab').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        applyFilters();
    }

    function filterCheck(el, type) {
        if (type === 'equipment') checkedEquipment = el.checked;
        applyFilters();
    }

    function updatePrice(val) {
        maxPrice = parseInt(val);
        document.getElementById('priceVal').textContent = (maxPrice * 18.57).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    function applyFilters() {
        const cards = document.querySelectorAll('.product-card');
        const search = document.getElementById('searchInput').value.toLowerCase();

        cards.forEach(card => {
            const price = parseFloat(card.dataset.price);
            const name = card.querySelector('h3').textContent.toLowerCase();
            const cat = card.dataset.category;

            let show = true;

            if (activeCategory === 'medications' && cat !== 'medications') show = false;
            if (checkedEquipment && cat !== 'equipment') show = false;
            if (price > maxPrice) show = false;
            if (search && !name.includes(search)) show = false;

            card.style.display = show ? '' : 'none';
        });
    }

    document.getElementById('searchInput').addEventListener('input', applyFilters);