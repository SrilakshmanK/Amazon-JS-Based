import { cart } from "../../data/cart.js";

export function getCartQuantity(){
   let cartQuantity = 0;
      cart.forEach((cartItem)=>{
        cartQuantity += cartItem.quantity;
      })

      return cartQuantity;
}