document.addEventListener('DOMContentLoaded', () => {
    let cartCount = 0;
    
    const cartLink = document.getElementById('cart-link') || document.querySelector('a[href="/cart/"]');
    const addButtons = document.querySelectorAll('.add-btn');
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');

    let container = document.getElementById('notification-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'notification-container';
        container.style.cssText = 'position: fixed; bottom: 20px; right: 20px; z-index: 1000;';
        document.body.appendChild(container);
    }

    addButtons.forEach((button) => {
        button.addEventListener('click', (e) => {
            e.preventDefault(); 
            e.stopPropagation(); 

            cartCount++;
            if (cartLink) {
                cartLink.innerText = `Cart (${cartCount})`;
                cartLink.style.color = "#5cb85c"; 
            }
            
           
            const productCard = button.closest('.product-card');
            const productName = productCard.querySelector('h3').innerText;
            
            showNotification(`تم إضافة "${productName}" إلى السلة بنجاح!`);
        });
    });

   
    if (searchBtn && searchInput) {
        searchBtn.addEventListener('click', () => {
            const query = searchInput.value.trim();
            if (query) {
                alert(`جاري البحث عن: ${query}`);
                
            } else {
                alert("يرجى إدخال كلمة للبحث");
            }
        });
    }

  
    function showNotification(message) {
        const notification = document.createElement('div');
        
        notification.style.cssText = `
            background: #333;
            color: #fff;
            padding: 10px 20px;
            margin-top: 10px;
            border-radius: 5px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.2);
            opacity: 0;
            transition: opacity 0.5s ease;
        `;
        
        notification.innerText = message;
        container.appendChild(notification);

        setTimeout(() => notification.style.opacity = '1', 10);

        setTimeout(() => {
            notification.style.opacity = '0';
            setTimeout(() => notification.remove(), 500);
        }, 3000);
    }
});