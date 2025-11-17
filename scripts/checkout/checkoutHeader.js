import { getCartQuantity } from "../utils/quantity.js";


export function renderCheckoutHeader(){


const checkoutItemsHTML = ` Checkout (<a class="return-to-home-link"
            href="amazon.html">${getCartQuantity()} items</a>)`;

document.querySelector('.js-checkout-quantity')
  .innerHTML = checkoutItemsHTML;
}