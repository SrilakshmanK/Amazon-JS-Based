import { addOrder } from "../../data/ordersData.js";
export async function placeOrder(cart){
  try {
     const response = await fetch('https://supersimplebackend.dev/orders',{
    method : 'POST',
    headers :{
      'Content-Type' : 'application/json'
    },
    body :JSON.stringify({
      cart : cart
    })
   });
   const order = await response.json();
   console.log(order);
   addOrder(order);

   } catch (error) {
    console.log('Unexpected Error , Try again later')
   }
   
   window.location.href = 'orders.html'
}