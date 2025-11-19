import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProducts } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-oop.js';

//import '../data/cart-class.js';

//import '../data/backend-practice.js'

Promise.all([
  new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });
  }),
  new Promise((resolve)=>{
     loadCart(()=>{
      resolve();
     });
   })
]).then((results)=>{
    console.log(results)
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();  
});
/* OLd Promise Method
new Promise((resolve) => {
  loadProducts(() => {
    resolve('value1');
  });
}).then((value) => {
   console.log(value)
   return new Promise((resolve)=>{
     loadCart(()=>{
      resolve();
     });
   })
}).then(()=>{
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();
})
*/












/*
loadProducts(() => {
  loadCart(() => {

    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();

  });

})  */





/*  this for better understanding how the promises works 

new Promise((resolve)=>{
  console.log('Start Promise')
  loadProducts(()=>{
    console.log('finised loading')
    resolve();
  });
}).then(()=>{
  console.log("next step")
})
*/
