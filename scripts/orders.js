import { orders } from "../data/ordersData.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { formatCurrency } from "./utils/money.js";
import { addToCart,cart } from "../data/cart.js";
import { updateCartQuantity } from "./utils/updateCartQuantity.js";


// Load products FIRST before rendering orders

async function loadPage() {
  await loadProductsFetch();   // <= VERY IMPORTANT FIX
  renderOrders();
}

function renderOrders() {

  const container = document.querySelector(".js-orders-grid");

  if (orders.length === 0) {
    container.innerHTML = "<div>No orders yet.</div>";
    return;
  }

  let ordersHTML = "";

  orders.forEach((order) => {
    const orderDate = dayjs(order.orderTime).format("MMMM D, YYYY");
    const orderId = order.id;

    let productsHTML = "";

    order.products.forEach((productItem) => {
      const product = getProduct(productItem.productId);

      // Safety fallback (avoids crashes)
      if (!product) {
        productsHTML += `<div>Product not found: ${productItem.productId}</div>`;
        return;
      }

      const deliveryDate = dayjs(productItem.estimatedDeliveryTime).format(
        "MMMM D"
      );

      productsHTML += `
        <div class="product-image-container">
          <img src="${product.image}">
        </div>

        <div class="product-details">
          <div class="product-name">${product.name}</div>
          <div class="product-delivery-date">Arriving on: ${deliveryDate}</div>
          <div class="product-quantity">Quantity: ${productItem.quantity}</div>
          <button class="buy-again-button button-primary js-buyitAgain-btn" data-product-id="${product.id}">
            <img class="buy-again-icon" src="images/icons/buy-again.png">
            <span class="buy-again-message">Buy it again</span>
          </button>
        </div>

        <div class="product-actions">
          <a href="tracking.html?orderId=${orderId}&productId=${
        productItem.productId
      }">
            <button class="track-package-button button-secondary">
              Track package
            </button>
          </a>
        </div>
      `;
    });

    ordersHTML += `
      <div class="order-container">
        <div class="order-header">
          <div class="order-header-left-section">
            <div class="order-date">
              <div class="order-header-label">Order Placed:</div>
              <div>${orderDate}</div>
            </div>
            <div class="order-total">
              <div class="order-header-label">Total:</div>
              <div>$${formatCurrency(order.totalCostCents)}</div>
            </div>
          </div>

          <div class="order-header-right-section">
            <div class="order-header-label">Order ID:</div>
            <div>${orderId}</div>
          </div>
        </div>

        <div class="order-details-grid">
          ${productsHTML}
        </div>
      </div>
    `;
  });

  container.innerHTML = ordersHTML;

  const buyBtn = document.querySelectorAll('.js-buyitAgain-btn')

  buyBtn.forEach((btn)=>{
  btn.addEventListener('click',()=>{
    const productId = btn.dataset.productId;
   
    addToCart(productId); 
     updateCartQuantity();
  })
  })

   updateCartQuantity();

}

// Start page
loadPage();



