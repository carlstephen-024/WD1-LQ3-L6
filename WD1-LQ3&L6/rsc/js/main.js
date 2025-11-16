// ====== CART ALERT JS ======
function showCartAlert(productName) {
    let cartAlert = document.getElementById('cartAlert');
    if (!cartAlert) {
        cartAlert = document.createElement('div');
        cartAlert.id = 'cartAlert';
        cartAlert.style.display = 'none';
        document.body.appendChild(cartAlert);
    }

    cartAlert.textContent = `${productName} has been added to your cart!`;
    cartAlert.style.display = 'block';
    cartAlert.style.opacity = 1;

    setTimeout(() => {
        cartAlert.style.transition = 'opacity 0.5s ease';
        cartAlert.style.opacity = 0;
        setTimeout(() => {
            cartAlert.style.display = 'none';
        }, 500);
    }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
    const addCartBtn = document.querySelector('#addCartBtn');
    if (addCartBtn) {
        addCartBtn.addEventListener('click', () => {
            showCartAlert('Xiaomi Poco F7 PRO');
        });
    }
});
