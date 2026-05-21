const addCartButtons = document.querySelectorAll('.add-cart');
const cartCount = document.getElementById('cart-count');
const toast = document.getElementById('toast');
const subscribeForm = document.getElementById('subscribe-form');
const cartButton = document.querySelector('.cart-btn');

// LOAD CART FROM STORAGE
let cartItems =
  JSON.parse(localStorage.getItem('cartItems')) || [];

// UPDATE CART COUNT
updateCartCount();

// CREATE CART MODAL
const cartModal = document.createElement('div');

cartModal.classList.add('cart-modal');

cartModal.innerHTML = `
  <div class="cart-content">

    <div class="cart-header">
      <h2>Your Cart</h2>

      <button id="close-cart">
        ✖
      </button>
    </div>

    <div id="cart-items"></div>

    <div class="cart-footer">

    <h3>
        Total Items:
        <span id="total-items">0</span>
    </h3>

    <h2 class="total-price">
        Total Amount:
        <span id="total-price">₹0</span>
    </h2>

    </div>

  </div>
`;

document.body.appendChild(cartModal);

// ADD TO CART
addCartButtons.forEach(button => {

  button.addEventListener('click', () => {

    const productCard =
      button.closest('.product-card');

    const productName =
      productCard.querySelector('h3').textContent;

    const productPrice =
      productCard.querySelector('.price').textContent;

    const productImage =
      productCard.querySelector('img').src;

    cartItems.push({
      name: productName,
      price: productPrice,
      image: productImage
    });

    // SAVE TO LOCAL STORAGE
    localStorage.setItem(
      'cartItems',
      JSON.stringify(cartItems)
    );

    updateCartCount();
    updateCart();

    // TOAST
    if (toast) {

      toast.classList.add('show');

      setTimeout(() => {
        toast.classList.remove('show');
      }, 2000);

    }

  });

});

// UPDATE CART COUNT
function updateCartCount() {

  if (cartCount) {

    cartCount.textContent =
      cartItems.length;

  }

}

function updateCart() {

  const cartItemsContainer =
    document.getElementById('cart-items');

  const totalItems =
    document.getElementById('total-items');

  const totalPrice =
    document.getElementById('total-price');

  if (!cartItemsContainer) return;

  cartItemsContainer.innerHTML = '';

  let total = 0;

  cartItems.forEach((item, index) => {

    // CONVERT PRICE STRING TO NUMBER
    const numericPrice =
      parseInt(
        item.price.replace(/[₹,]/g, '')
      );

    total += numericPrice;

    const cartItem =
      document.createElement('div');

    cartItem.classList.add('cart-item');

    cartItem.innerHTML = `
      <img src="${item.image}" alt="${item.name}">

      <div class="cart-item-info">
        <h4>${item.name}</h4>
        <p>${item.price}</p>
      </div>

      <button class="remove-btn"
        data-index="${index}">
        Remove
      </button>
    `;

    cartItemsContainer.appendChild(cartItem);

  });

  // UPDATE TOTAL ITEMS
  totalItems.textContent =
    cartItems.length;

  // UPDATE TOTAL PRICE
  totalPrice.textContent =
    '₹' + total.toLocaleString();

  // REMOVE ITEM
  const removeButtons =
    document.querySelectorAll('.remove-btn');

  removeButtons.forEach(button => {

    button.addEventListener('click', () => {

      const index =
        button.getAttribute('data-index');

      cartItems.splice(index, 1);

      localStorage.setItem(
        'cartItems',
        JSON.stringify(cartItems)
      );

      updateCartCount();
      updateCart();

    });

  });

}

// OPEN CART
if (cartButton) {

  cartButton.addEventListener('click', () => {

    updateCart();

    cartModal.classList.add('show-cart');

  });

}

// CLOSE CART
document.addEventListener('click', (e) => {

  if (e.target.id === 'close-cart') {

    cartModal.classList.remove('show-cart');

  }

});

// NEWSLETTER FORM
if (subscribeForm) {

  subscribeForm.addEventListener('submit', (e) => {

    e.preventDefault();

    alert('Thank you for subscribing!');

    subscribeForm.reset();

  });

}