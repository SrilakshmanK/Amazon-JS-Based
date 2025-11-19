import { renderOrderSummary } from "./checkout/orderSummary.js";
import { renderPaymentSummary } from "./checkout/paymentSummary.js";
import { renderCheckoutHeader } from "./checkout/checkoutHeader.js";
import { loadProducts,loadProductsFetch } from "../data/products.js";
import { loadCart } from "../data/cart.js";
// import '../data/cart-oop.js';

//import '../data/cart-class.js';

//import '../data/backend-practice.js'

// Async Await Method 
async function loadPage(){

  try {
     // throw 'error1'

      await loadProductsFetch();

  await  new Promise((resolve,reject)=>{
    //throw 'error2'
     loadCart(()=>{
      //reject('error3')
      resolve();
     });
   });
    
  } catch (error) {
    console.log("Unexpected Error , Try again Later check");
  }




    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader(); 

  
}

loadPage();

/*  New Promise Method
Promise.all([
  loadProductsFetch(),
  new Promise((resolve)=>{
     loadCart(()=>{
      resolve();
     });
   });
]).then((results)=>{
    console.log(results)
    renderOrderSummary();
    renderPaymentSummary();
    renderCheckoutHeader();  
});*/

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






/*  better understnading for the async 
async function loadPage(){
  console.log('load page')
  return 'value1'; // like in promise resolve(value1);
}

loadPage().then((value)=>{
  console.log('next step')
  console.log(value)
})
*/