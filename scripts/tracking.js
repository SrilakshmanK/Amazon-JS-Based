import { orders } from "../data/ordersData.js";
import { getProduct, loadProductsFetch } from "../data/products.js";
import dayjs from "https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { statusFinder } from "./utils/statusFinder.js";


async function renderTrackingHTML() {
  await loadProductsFetch();
  const trackerContainer = document.querySelector('.js-order-tracking');

  const url = new URL(window.location.href);
  const orderId = url.searchParams.get("orderId");
  const productId = url.searchParams.get("productId");

  let matchOrder = null;
  orders.forEach((order) => {

    if (orderId === order.id) {
      matchOrder = order
    }
    console.log(matchOrder);

  });
 

  let trackerHTML = '';
  let matchedProductItem = '';

  matchOrder.products.forEach((product) => {
    if (product.productId === productId) {
      matchedProductItem = product;
    }
    //console.log(matchedProductItem)



  })


 
 


  const productDetails = getProduct(matchedProductItem.productId)

  const deliveryDate = dayjs(matchedProductItem.estimatedDeliveryTime).format("MMMM D, YYYY");
  trackerHTML += `
<a class="back-to-orders-link link-primary" href="orders.html">
          View all orders 
        </a>

        <div class="delivery-date">
          Arriving on ${deliveryDate}
        </div>

        <div class="product-info">
         ${productDetails.name}
        </div>

        <div class="product-info">
          Quantity: ${matchedProductItem.quantity}
        </div>

        <img class="product-image" src="${productDetails.image}">

        <div class="progress-labels-container">
          <div class="progress-label">
            Preparing
          </div>
          <div class="progress-label ">
            Shipped
          </div>
          <div class="progress-label current-status">
            Delivered
          </div>
        </div>

        <div class="progress-bar-container">
          <div class="progress-bar"></div>
        </div>
`

  trackerContainer.innerHTML = trackerHTML;
/* old method  
 const result = statusFinder(matchOrder.orderTime,matchedProductItem.estimatedDeliveryTime)
 const status = result.status;
 const progressPercent = result.progressPercent; */
 
// new method 
 const { status, progressPercent } = statusFinder(
  matchOrder.orderTime,
  matchedProductItem.estimatedDeliveryTime
);


  const labels = trackerContainer.querySelectorAll(".progress-label");

labels.forEach(label => label.classList.remove("current-status"));

if (status === "preparing") labels[0].classList.add("current-status");
if (status === "shipped")   labels[1].classList.add("current-status");
if (status === "delivered") labels[2].classList.add("current-status");

const bar = trackerContainer.querySelector(".progress-bar");
bar.style.width = progressPercent + "%";





}




renderTrackingHTML();




























//  const isOpen = tracker.classList.toggle('is-toggle')

//   tracker.innerHTML=renderTrackingHTML();


// <a class="back-to-orders-link link-primary" href="orders.html">
//           View all orders
//         </a>

//         <div class="delivery-date">
//           Arriving on Monday, June 13
//         </div>

//         <div class="product-info">
//           Black and Gray Athletic Cotton Socks - 6 Pairs
//         </div>

//         <div class="product-info">
//           Quantity: 1
//         </div>

//         <img class="product-image" src="images/products/athletic-cotton-socks-6-pairs.jpg">

//         <div class="progress-labels-container">
//           <div class="progress-label">
//             Preparing
//           </div>
//           <div class="progress-label current-status">
//             Shipped
//           </div>
//           <div class="progress-label">
//             Delivered
//           </div>
//         </div>

//         <div class="progress-bar-container">
//           <div class="progress-bar"></div>
//         </div>